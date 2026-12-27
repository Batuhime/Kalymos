const $ = s => document.querySelector(s);
const sakin = matchMedia('(prefers-reduced-motion: reduce)');

/* Dalış sahnesi: uygulamadaki DiveView'un tuval hali. */
const tuval = $('#deniz'), g = tuval.getContext('2d'), cekirdek = $('#cekirdek');
const DIP = 70, HALKA = 20, NOKTA = 96;
const YUZEY = [18, 88, 106], ORTA = [7, 38, 49], ZEMIN = [4, 18, 26], KARA = [1, 6, 10], KOPUK = [169, 214, 211], FENER = [255, 181, 71];
const karis = (a, b, t, o = 1) => `rgba(${a.map((v, i) => Math.round(v + (b[i] - v) * t))},${Math.max(0, Math.min(1, o))})`;
const kabarciklar = Array.from({ length: 70 }, () => ({
  x: Math.random(), y: Math.random(), boy: 0.8 + Math.random() ** 3 * 5, hiz: 0.02 + Math.random() * 0.05, faz: Math.random() * 6.28,
}));

let en = 0, boy = 0, merkez = { x: 0, y: 0, r: 0 };
let zaman = 0, koyuluk = 0, enerji = 0.12, akis = 0;
let durum = 'bekle', hedef = 0;

function olc() {
  const kutu = tuval.getBoundingClientRect(), c = cekirdek.getBoundingClientRect();
  const oran = Math.min(2, devicePixelRatio || 1);
  en = kutu.width; boy = kutu.height;
  tuval.width = en * oran; tuval.height = boy * oran;
  g.setTransform(oran, 0, 0, oran, 0, 0);
  merkez = { x: c.left - kutu.left + c.width / 2, y: c.top - kutu.top + c.height / 2, r: c.width };
  ciz();
}

function ilerle(dt) {
  const guc = { dal: 1, cik: -0.8, hazir: 0.3, bekle: 0.12 }[durum];
  koyuluk += (Math.min(1, hedef / DIP) - koyuluk) * (1 - Math.exp(-dt * 2.2));
  enerji += (guc - enerji) * (1 - Math.exp(-dt * 3));
  zaman += dt * (0.5 + Math.abs(enerji));
  akis += dt * enerji;
}

function ciz() {
  const zemin = g.createLinearGradient(0, 0, 0, boy);
  zemin.addColorStop(0, karis(YUZEY, ZEMIN, koyuluk));
  zemin.addColorStop(0.55, karis(ORTA, KARA, koyuluk));
  zemin.addColorStop(1, karis(ZEMIN, ZEMIN, 0));
  g.fillStyle = zemin;
  g.fillRect(0, 0, en, boy);

  const isik = 1 - koyuluk;
  if (isik > 0.03) for (let i = 0; i < 7; i++) {
    const x = en * (0.05 + i * 0.15) + Math.sin(zaman * 0.35 + i * 1.7) * en * 0.03;
    const w = en * (0.025 + 0.02 * Math.sin(zaman * 0.5 + i * 2.3)), l = boy * (0.55 + 0.25 * Math.sin(i * 4.1)), e = en * 0.07;
    const f = g.createLinearGradient(0, 0, 0, l);
    f.addColorStop(0, karis(KOPUK, KOPUK, 0, 0.13 * isik));
    f.addColorStop(1, karis(KOPUK, KOPUK, 0, 0));
    g.fillStyle = f;
    g.beginPath();
    g.moveTo(x - w * 0.4, 0); g.lineTo(x + w * 0.6, 0); g.lineTo(x + e + w * 1.8, l); g.lineTo(x + e - w * 1.2, l);
    g.fill();
  }

  for (const b of kabarciklar) {
    let y = b.y - zaman * b.hiz * 0.35 - akis * b.hiz * 9;
    y -= Math.floor(y);
    const renk = karis(KOPUK, FENER, koyuluk * 0.4, (0.16 + 0.22 * Math.abs(enerji)) * Math.min(1, 4 * y) * Math.min(1, 5 * (1 - y)));
    g.beginPath();
    g.arc(b.x * en + Math.sin(zaman * 0.8 + b.faz) * 7, y * boy, b.boy < 2 ? b.boy * 0.7 : b.boy, 0, 6.29);
    if (b.boy < 2) { g.fillStyle = renk; g.fill(); } else { g.strokeStyle = renk; g.lineWidth = 1; g.stroke(); }
  }

  const { x, y, r } = merkez, parla = 0.10 + 0.32 * koyuluk + 0.05 * Math.sin(zaman * 1.4);
  const hale = g.createRadialGradient(x, y, 0, x, y, r * 1.15);
  hale.addColorStop(0, karis(FENER, FENER, 0, parla));
  hale.addColorStop(0.45, karis(FENER, FENER, 0, parla * 0.35));
  hale.addColorStop(1, karis(FENER, FENER, 0, 0));
  g.fillStyle = hale;
  g.fillRect(x - r * 1.15, y - r * 1.15, r * 2.3, r * 2.3);

  g.lineWidth = 1.3;
  for (let h = 0; h < HALKA; h++) {
    let k = (h - akis * 5) / HALKA;
    k -= Math.floor(k);
    const cap = r * (0.5 + 0.5 * k), dalga = (2 + 15 * k * k) * (1 + 0.8 * Math.abs(enerji)) * Math.min(1, r / 240);
    g.strokeStyle = karis(FENER, KOPUK, Math.max(0, Math.min(1, k * 1.5 - koyuluk * 0.7)), 0.85 * Math.min(1, k * 7) * (1 - k) ** 1.15);
    g.beginPath();
    for (let i = 0; i < NOKTA; i++) {
      const a = i * Math.PI * 2 / NOKTA;
      const d = cap + dalga * (Math.sin(a * 3 + zaman * 0.9 + k * 4) * 0.6 + Math.sin(a * 5 - zaman * 0.7 + k * 7) * 0.35 + Math.sin(a * 2 + zaman * 0.4 - k * 5) * 0.5);
      g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
    }
    g.closePath();
    g.stroke();
  }
}

let kare = 0, onceki = 0, gorunur = true;
function dongu(t) {
  ilerle(Math.min(0.1, (t - onceki) / 1000));
  onceki = t;
  ciz();
  kare = requestAnimationFrame(dongu);
}
function yurut() {
  cancelAnimationFrame(kare);
  if (sakin.matches) { koyuluk = Math.min(1, hedef / DIP); ciz(); return; }
  if (gorunur) { onceki = performance.now(); kare = requestAnimationFrame(dongu); }
}
new ResizeObserver(olc).observe(tuval);
new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; yurut(); }).observe(tuval);
sakin.addEventListener('change', yurut);
document.fonts.ready.then(olc);

/* Örnek dalış: adımlar uygulamadaki modlarla aynı. */
const ORTAK = ['Xbox arka plan kaydı kapandı', 'Arka plan uygulamaları geri çekildi'];
const PERF = ['Yüksek performans güç planına geçildi', ORTAK[0], 'Windows animasyonları kapandı', 'Seçilen uygulamalar kapandı', ORTAK[1]];
const MODLAR = {
  dengeli: { adim: ORTAK, bilgi: 'Dengeli hiçbir uygulamayı kapatmaz. İlk deneme için en güvenlisi.' },
  performans: { adim: PERF, bilgi: 'Performans animasyonları ve seçtiğin uygulamaları da kapatır.' },
  maksimum: { adim: [...PERF, 'Arama, telemetri ve harita hizmetleri durdu', 'Dolu RAM boşaltıldı'], bilgi: 'Maksimum her şeyi uygular. Deneyseldir, takılma yapabilir.' },
};
let mod = 'performans';
const modlar = document.querySelectorAll('[data-mod]');
const bekle = ms => new Promise(r => setTimeout(r, sakin.matches ? ms / 2 : ms));
const yaz = (derinlik, eylem, metin) => {
  $('#derinlik').textContent = `${derinlik} m`;
  $('#eylem').textContent = eylem;
  if (metin) $('#durum').textContent = metin;
};
const kilitle = k => modlar.forEach(d => { d.disabled = k; });

modlar.forEach(d => d.addEventListener('click', () => {
  mod = d.dataset.mod;
  modlar.forEach(x => x.setAttribute('aria-pressed', x === d));
  $('#durum').textContent = MODLAR[mod].bilgi;
}));

cekirdek.addEventListener('click', async () => {
  const { adim } = MODLAR[mod];
  if (durum === 'bekle') {
    durum = 'dal';
    kilitle(true);
    for (const [i, metin] of adim.entries()) {
      hedef = (i + 1) * 10;
      yurut();
      yaz(hedef, 'İniyor', metin);
      await bekle(900);
    }
    durum = 'hazir';
    yaz(hedef, 'Bitir ve geri al', 'Windows oyuna hazır. Gerçek uygulamada şimdi oyunun açılır.');
  } else if (durum === 'hazir') {
    durum = 'cik';
    for (let d = hedef - 10; d >= 0; d -= 10) {
      hedef = d;
      yurut();
      yaz(d, 'Geri alınıyor', 'Ayarlar eski haline dönüyor');
      await bekle(350);
    }
    durum = 'bekle';
    kilitle(false);
    yaz(0, 'Optimize et', 'Ayarların eski haline döndü. Kapanan uygulamaları sen açarsın.');
  }
});

/* Özellik sekmeleri */
const sekmeler = [...document.querySelectorAll('[role=tab]')];
function sec(yeni, odak) {
  for (const s of sekmeler) {
    const acik = s === yeni;
    s.setAttribute('aria-selected', acik);
    s.tabIndex = acik ? 0 : -1;
    document.getElementById(s.getAttribute('aria-controls')).hidden = !acik;
  }
  if (odak) yeni.focus();
  const kap = yeni.parentElement;
  if (kap.scrollWidth > kap.clientWidth) kap.scrollTo({ left: yeni.offsetLeft - kap.offsetLeft - (kap.clientWidth - yeni.offsetWidth) / 2, behavior: sakin.matches ? 'auto' : 'smooth' });
}
sekmeler.forEach((s, i) => {
  s.addEventListener('click', () => sec(s));
  s.addEventListener('keydown', e => {
    const yon = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: -1 }[e.key];
    if (yon === undefined) return;
    e.preventDefault();
    sec(sekmeler.at(yon % sekmeler.length), true);
  });
});

/* Yayındaki sürüm numarası; GitHub yanıt vermezse yazı görünmez. */
fetch('https://api.github.com/repos/Batuhime/Kalymos/releases/latest')
  .then(y => y.ok ? y.json() : null)
  .then(y => { if (/^v[\d.]+$/.test(y?.tag_name)) $('#surum').textContent = ` Son sürüm ${y.tag_name.slice(1)}.`; })
  .catch(() => {});
