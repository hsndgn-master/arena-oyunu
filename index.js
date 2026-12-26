import sayfa from "./index.html";

const IKON = { "/icon-192.png": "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", "/icon-512.png": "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" };
const UYGULAMA = {"name": "BigArena", "short_name": "BigArena", "start_url": "/", "display": "fullscreen", "background_color": "#0b1420", "theme_color": "#0b1420", "icons": [{"src": "/icon-192.png", "sizes": "192x192", "type": "image/png"}, {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png"}]};

export default {
  fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === "/manifest.json")
      return new Response(JSON.stringify(UYGULAMA), { headers: { "content-type": "application/manifest+json" } });
    if (IKON[u.pathname])
      return new Response(Uint8Array.from(atob(IKON[u.pathname]), c => c.charCodeAt(0)), { headers: { "content-type": "image/png" } });
    if (u.pathname === "/" || u.pathname === "/index.html")
      return new Response(sayfa, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
    if (u.pathname !== "/ws" || req.headers.get("Upgrade") !== "websocket")
      return new Response("Bulunamadı", { status: 404 });
    return env.ODA.get(env.ODA.idFromName("merkez")).fetch(req);
  }
};

const SILAH = [[34,150],[14,50],[9,30],[90,700],[55,300],[110,0],[10,500]].map(([hasar, ara]) => ({ hasar, ara }));
const DOGUS = [[-25,-25],[25,25],[-25,25],[25,-25],[0,22],[0,-22],[-25,0],[25,0]];
const DOGUS_ADA = [[0,30],[0,-30],[28,0],[-26,4],[9,9],[-9,9],[11,-16],[-8,-34]];
const dogus = (oda, i) => (oda.ayar.harita === "ada" ? DOGUS_ADA : DOGUS)[i % 8];
const BOTLAR = ["Jack","Roxanne","Jane","Clever","Oliver","Emma","Liam","Mia"];
const yolla = (o, m) => { try { o.ws?.send(JSON.stringify(m)); } catch {} };
const yay = (oda, m, haric) => oda.p.forEach(o => { if (o.id !== haric) yolla(o, m); });
const insanlar = oda => [...oda.p.values()].filter(o => o.ws);
const bilgi = ({ id, ad, x, y, z, r, can, k, d, koz }) => ({ id, ad, x, y, z, r, can, k, d, koz });
const oyuncu = (ad, ws) => ({ ws, ad, id: crypto.randomUUID().slice(0, 8), x: 0, y: 0, z: 0, r: 0, can: 100, k: 0, d: 0, son: 0, olu: 0 });
const yeniOda = (kod, ayar) => ({ kod, ayar, p: new Map(), sahip: null, basladi: false });
const lobiYay = oda => insanlar(oda).forEach(o => yolla(o, { t: "lobi", kod: oda.kod, ayar: oda.ayar, liste: insanlar(oda).map(q => q.ad), sahip: o.id === oda.sahip }));

export class Oda {
  constructor() { this.odalar = new Map(); this.kuyruk = null; }

  baslat(oda, bot) {
    clearTimeout(oda.saat);
    if (this.kuyruk === oda) this.kuyruk = null;
    oda.basladi = true;
    for (let i = 0; bot && oda.p.size < oda.ayar.kisi; i++) { const b = oyuncu(BOTLAR[i], null); oda.p.set(b.id, b); }
    [...oda.p.values()].forEach((o, i) => [o.x, o.z] = dogus(oda, i));
    const koru = Date.now() + 5000; oda.p.forEach(o => o.olu = koru);
    const liste = [...oda.p.values()].map(bilgi), botlar = [...oda.p.values()].filter(o => !o.ws).map(bilgi);
    insanlar(oda).forEach(o => yolla(o, { t: "merhaba", harita: oda.ayar.harita, id: o.id, liste, sure: oda.ayar.sure, botlar: o.id === oda.sahip ? botlar : null }));
  }

  hasar(oda, h, v, miktar, bas) {
    if (Date.now() < h.olu) return;
    h.can -= miktar;
    if (h.can > 0) return yay(oda, { t: "can", id: h.id, can: h.can, kim: v.id });
    if (v !== h) v.k++;
    h.d++; h.can = 100; h.olu = Date.now() + 4000;
    [h.x, h.z] = dogus(oda, Math.floor(Math.random() * 8)); h.y = 0;
    yay(oda, { t: "oldu", h: bilgi(h), v: bilgi(v), bas });
  }

  // Süre bitince botlar tek tek katılır; 6/6 olunca maç başlar
  doldur(oda) {
    const b = oyuncu(BOTLAR[[...oda.p.values()].filter(q => !q.ws).length], null);
    oda.p.set(b.id, b);
    yay(oda, { t: "kuyrukta", n: oda.p.size });
    if (oda.p.size >= 6) this.dolu(oda);
    else oda.saat = setTimeout(() => this.doldur(oda), 500 + Math.random() * 900);
  }
  dolu(oda) {
    clearTimeout(oda.saat);
    if (this.kuyruk === oda) this.kuyruk = null;
    oda.saat = setTimeout(() => this.baslat(oda, false), 900);
  }

  katil(ws, m) {
    const o = oyuncu(String(m.ad || "Oyuncu").slice(0, 14), ws);
    o.koz = [0, 1, 2].map(i => Math.min(10, Math.max(0, m.koz?.[i] | 0)));
    let oda;
    if (m.t === "kuyruk") {
      oda = this.kuyruk ||= yeniOda(null, { kisi: 6, sure: 180, harita: Math.random() < .75 ? "ada" : "klasik" });
    } else if (m.t === "kur") {
      let kod;
      do kod = String(1000 + Math.floor(Math.random() * 9000)); while (this.odalar.has(kod));
      oda = yeniOda(kod, { kisi: Math.min(8, Math.max(2, m.kisi | 0)), sure: m.sure === 300 ? 300 : 180, harita: m.harita === "ada" ? "ada" : "klasik" });
      this.odalar.set(kod, oda);
    } else if (m.t === "katil") {
      oda = this.odalar.get(String(m.kod));
      const hata = !oda ? "Bu kodla bir oda yok." : oda.basladi ? "Bu odada maç başlamış." : oda.p.size >= oda.ayar.kisi ? "Oda dolu." : null;
      if (hata) { yolla({ ws }, { t: "hata", m: hata }); return []; }
    } else return [];
    oda.p.set(o.id, o); oda.sahip ||= o.id;
    if (oda.kod) lobiYay(oda);
    else {
      if (oda.p.size === 1) { oda.son = Date.now() + 10000; oda.saat = setTimeout(() => this.doldur(oda), 10000); }
      yay(oda, { t: "kuyrukta", n: oda.p.size, kalan: oda.son - Date.now() });
      if (oda.p.size >= 6) this.dolu(oda);
    }
    return [oda, o];
  }

  oyun(oda, o, m) {
    const simdi = Date.now(), sahip = o.id === oda.sahip;
    if (!oda.basladi) { if (m.t === "basla" && sahip && oda.kod) this.baslat(oda, !!m.bot); return; }
    // Oda sahibi botlar adına da mesaj gönderebilir
    const k = m.bot ? (sahip && !oda.p.get(m.bot)?.ws ? oda.p.get(m.bot) : null) : o;
    if (!k) return;
    if (m.t === "m" && !(simdi < k.olu) && [m.x, m.y, m.z, m.r].every(Number.isFinite)) {
      Object.assign(k, { x: m.x, y: m.y, z: m.z, r: m.r });
      yay(oda, { t: "m", id: k.id, x: k.x, y: k.y, z: k.z, r: k.r }, o.id);
    }
    if (m.t === "vur") {
      const h = oda.p.get(m.h), sl = SILAH[m.w];
      if (!h || !sl || h === k || simdi < k.olu || simdi - k.son < sl.ara || (m.w === 6 && !m.bot)) return;
      k.son = simdi;
      const bas = !!m.bas && m.w < 4;
      this.hasar(oda, h, k, sl.hasar * (bas ? 2 : 1), bas);
    }
    if (m.t === "iz" && Array.isArray(m.a) && Array.isArray(m.b)) yay(oda, { t: "iz", a: m.a, b: m.b }, o.id);
    if (m.t === "bomba" && Array.isArray(m.p) && Array.isArray(m.v) && simdi - (o.bombaSon || 0) > 900) {
      o.bombaSon = simdi; o.bomba = true;
      yay(oda, { t: "bomba", id: o.id, p: m.p, v: m.v }, o.id);
    }
    if (m.t === "patla" && o.bomba && [m.x, m.y, m.z].every(Number.isFinite)) {
      o.bomba = false;
      yay(oda, { t: "patla", id: o.id, x: m.x, y: m.y, z: m.z });
      for (const h of [...oda.p.values()]) {
        const u = Math.hypot(h.x - m.x, h.y + 1 - m.y, h.z - m.z);
        if (u < 6) this.hasar(oda, h, o, Math.round(110 - u * 16));
      }
    }
  }

  cik(oda, o) {
    if (!oda.p.delete(o.id)) return;
    const kalan = insanlar(oda);
    if (!kalan.length || (oda.kod && !oda.basladi && oda.sahip === o.id)) {
      clearTimeout(oda.saat);
      if (this.kuyruk === oda) this.kuyruk = null;
      if (this.odalar.get(oda.kod) === oda) this.odalar.delete(oda.kod);
      kalan.forEach(q => { yolla(q, { t: "hata", m: "Oda sahibi odayı kapattı." }); q.ws.close(); });
      return;
    }
    const devret = oda.sahip === o.id;
    if (devret) oda.sahip = kalan[0].id;
    if (oda.basladi) {
      yay(oda, { t: "gitti", id: o.id });
      if (devret) yolla(kalan[0], { t: "sahip", botlar: [...oda.p.values()].filter(q => !q.ws).map(bilgi) });
    } else if (oda.kod) lobiYay(oda);
    else yay(oda, { t: "kuyrukta", n: oda.p.size, kalan: oda.son - Date.now() });
  }

  fetch() {
    const [istemci, ws] = Object.values(new WebSocketPair());
    ws.accept();
    let oda, o;
    ws.addEventListener("message", e => {
      let m;
      try { m = JSON.parse(e.data); } catch { return; }
      if (!m) return;
      if (oda) this.oyun(oda, o, m);
      else [oda, o] = this.katil(ws, m);
    });
    const cik = () => { if (oda) this.cik(oda, o); };
    ws.addEventListener("close", cik);
    ws.addEventListener("error", cik);
    return new Response(null, { status: 101, webSocket: istemci });
  }
}
