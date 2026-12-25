export default {
  fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname !== "/ws" || req.headers.get("Upgrade") !== "websocket")
      return new Response("Bulunamadı", { status: 404 });
    const oda = u.searchParams.get("oda") || "genel";
    return env.ODA.get(env.ODA.idFromName(oda)).fetch(req);
  }
};

const SILAH = [{ hasar: 34, ara: 150 }, { hasar: 14, ara: 50 }];
const DOGUS = [[-25, -25], [25, 25], [-25, 25], [25, -25], [0, 22], [0, -22]];
const dogus = () => DOGUS[Math.floor(Math.random() * DOGUS.length)];

export class Oda {
  constructor() { this.p = new Map(); }

  yay(msg, haric) {
    const s = JSON.stringify(msg);
    for (const o of this.p.values())
      if (o.id !== haric) try { o.ws.send(s); } catch {}
  }

  bilgi(o) {
    const { id, ad, x, y, z, r, can, k, d } = o;
    return { id, ad, x, y, z, r, can, k, d };
  }

  fetch(req) {
    const [istemci, ws] = Object.values(new WebSocketPair());
    ws.accept();
    if (this.p.size >= 8) {
      ws.send(JSON.stringify({ t: "dolu" }));
      ws.close();
      return new Response(null, { status: 101, webSocket: istemci });
    }
    const [x, z] = dogus();
    const o = {
      ws, id: crypto.randomUUID().slice(0, 8),
      ad: (new URL(req.url).searchParams.get("ad") || "Oyuncu").slice(0, 14),
      x, y: 0, z, r: 0, can: 100, k: 0, d: 0, son: 0
    };
    this.p.set(o.id, o);
    ws.send(JSON.stringify({ t: "merhaba", id: o.id, liste: [...this.p.values()].map(q => this.bilgi(q)) }));
    this.yay({ t: "geldi", o: this.bilgi(o) }, o.id);

    ws.addEventListener("message", e => {
      let m;
      try { m = JSON.parse(e.data); } catch { return; }
      if (m.t === "m" && [m.x, m.y, m.z, m.r].every(Number.isFinite)) {
        Object.assign(o, { x: m.x, y: m.y, z: m.z, r: m.r });
        this.yay({ t: "m", id: o.id, x: o.x, y: o.y, z: o.z, r: o.r }, o.id);
      }
      if (m.t === "vur") {
        const h = this.p.get(m.h), s = SILAH[m.w], simdi = Date.now();
        if (!h || !s || h === o || simdi - o.son < s.ara) return;
        o.son = simdi;
        h.can -= s.hasar;
        if (h.can > 0) return this.yay({ t: "can", id: h.id, can: h.can });
        o.k++; h.d++; h.can = 100;
        [h.x, h.z] = dogus(); h.y = 0;
        this.yay({ t: "oldu", h: this.bilgi(h), v: this.bilgi(o) });
      }
    });

    const cik = () => { if (this.p.delete(o.id)) this.yay({ t: "gitti", id: o.id }); };
    ws.addEventListener("close", cik);
    ws.addEventListener("error", cik);
    return new Response(null, { status: 101, webSocket: istemci });
  }
}
