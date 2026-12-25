import sayfa from "./index.html";

export default {
  fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === "/" || u.pathname === "/index.html")
      return new Response(sayfa, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
    if (u.pathname !== "/ws" || req.headers.get("Upgrade") !== "websocket")
      return new Response("Bulunamadı", { status: 404 });
    const oda = u.searchParams.get("oda") || "genel";
    return env.ODA.get(env.ODA.idFromName(oda)).fetch(req);
  }
};

const SILAH = [[34,150],[14,50],[9,30],[90,700],[55,300]].map(([hasar, ara]) => ({ hasar, ara }));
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

  hasar(h, v, miktar, bas) {
    h.can -= miktar;
    if (h.can > 0) return this.yay({ t: "can", id: h.id, can: h.can, kim: v.id });
    if (v !== h) v.k++;
    h.d++; h.can = 100;
    [h.x, h.z] = dogus(); h.y = 0;
    this.yay({ t: "oldu", h: this.bilgi(h), v: this.bilgi(v), bas });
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
      const simdi = Date.now();
      if (m.t === "vur") {
        const h = this.p.get(m.h), sl = SILAH[m.w];
        if (!h || !sl || h === o || simdi - o.son < sl.ara) return;
        o.son = simdi;
        const bas = !!m.bas && m.w !== 4;
        this.hasar(h, o, sl.hasar * (bas ? 2 : 1), bas);
      }
      if (m.t === "iz" && Array.isArray(m.a) && Array.isArray(m.b) && simdi - (o.izSon || 0) > 40) {
        o.izSon = simdi; this.yay({ t: "iz", a: m.a, b: m.b }, o.id);
      }
      if (m.t === "bomba" && Array.isArray(m.p) && Array.isArray(m.v) && simdi - (o.bombaSon || 0) > 900) {
        o.bombaSon = simdi; o.bomba = true;
        this.yay({ t: "bomba", id: o.id, p: m.p, v: m.v }, o.id);
      }
      if (m.t === "patla" && o.bomba && [m.x, m.y, m.z].every(Number.isFinite)) {
        o.bomba = false;
        this.yay({ t: "patla", id: o.id, x: m.x, y: m.y, z: m.z });
        const vurulan = [...this.p.values()].map(h => [h, Math.hypot(h.x - m.x, h.y + 1 - m.y, h.z - m.z)]);
        for (const [h, u] of vurulan) if (u < 6) this.hasar(h, o, Math.round(110 - u * 16));
      }
    });

    const cik = () => { if (this.p.delete(o.id)) this.yay({ t: "gitti", id: o.id }); };
    ws.addEventListener("close", cik);
    ws.addEventListener("error", cik);
    return new Response(null, { status: 101, webSocket: istemci });
  }
}
