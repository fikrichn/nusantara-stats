// NusantaraStats — one render function per page. Every figure is printed with
// its source and year, and every link on a page goes to a real route.

import {
  SOURCES,
  POPULATION_TREND,
  POPULATION,
  PROVINCES,
  GDP,
  ECONOMY,
  HDI_TREND,
  HDI,
  POVERTY,
  LABOUR,
  FACTS,
} from './data.js';
import { lineChart, barChart, hbarChart, donut } from './charts.js';

function fmtMillions(value) {
  return value.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtInt(value) {
  return value.toLocaleString('id-ID');
}

function sourceLine(text) {
  return `<p class="source">Sumber: ${text}</p>`;
}

function kpi(value, label, sub) {
  return `<div class="kpi"><div class="kpi-value">${value}</div><div class="kpi-label">${label}</div><div class="kpi-sub">${sub}</div></div>`;
}

function provinceRows(list) {
  return list
    .map(
      (p) =>
        `<tr><td>${p.rank}</td><td>${p.name}</td><td class="num">${fmtInt(p.population)}</td><td class="num">${p.share.toLocaleString('id-ID')}%</td></tr>`,
    )
    .join('');
}

function homePage() {
  const popChart = lineChart(
    POPULATION_TREND.map((p) => ({ x: String(p.year), y: p.value })),
    { yLabel: 'Penduduk Indonesia, juta jiwa', yMin: 200, formatY: (v) => fmtMillions(v) },
  );
  const islandChart = barChart(
    POPULATION.islands.map((i) => ({ label: i.name, value: i.millions })),
    { format: (v) => fmtMillions(v) },
  );
  return `
  <section class="hero">
    <p class="eyebrow">Statistik Indonesia · Data resmi BPS</p>
    <h1>Indonesia dalam angka, <span>tanpa jargon.</span></h1>
    <p class="lede">Penduduk, ekonomi, dan kesejahteraan Indonesia — angka terbaru dari Badan Pusat Statistik, disusun agar mudah dibaca di layar besar maupun di ponsel.</p>
    <div class="hero-actions">
      <a class="btn primary" href="#/penduduk">Lihat penduduk</a>
      <a class="btn" href="#/ekonomi">Lihat ekonomi</a>
      <a class="btn" href="#/provinsi">Provinsi</a>
    </div>
  </section>

  <section class="kpis">
    ${kpi('284,67 jt', 'Penduduk', 'SUPAS 2025, BPS')}
    ${kpi('Rp23.821 T', 'PDB nominal', '2025, BPS')}
    ${kpi('76,59', 'IPM', '2026, BPS — kategori Tinggi')}
    ${kpi('8,25%', 'Penduduk miskin', 'September 2025, BPS')}
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Penduduk terus tumbuh, lajunya melambat</h2>
      <p>Dari 237,64 juta jiwa pada Sensus 2010 menjadi 284,67 juta jiwa pada SUPAS 2025. Laju tumbuh 1,08% per tahun (2020–2025), lebih lambat dari 1,10% pada periode sebelumnya.</p>
      ${popChart}
      ${sourceLine(SOURCES.populationTrend)}
    </article>
    <article class="card">
      <h2>Lebih dari separuh tinggal di Jawa</h2>
      <p>Jawa menampung 158,41 juta jiwa (55,65%), Sumatera 62,32 juta jiwa (21,89%), dan pulau-pulau lain 63,94 juta jiwa (22,46%).</p>
      ${islandChart}
      ${sourceLine(SOURCES.population)}
    </article>
  </section>

  <section class="card">
    <h2>Lima provinsi terpadat</h2>
    <table class="data-table">
      <thead><tr><th>#</th><th>Provinsi</th><th class="num">Penduduk</th><th class="num">Pangsa</th></tr></thead>
      <tbody>${provinceRows(PROVINCES.slice(0, 5))}</tbody>
    </table>
    ${sourceLine('BPS, 2024')}
    <p><a href="#/provinsi">Lihat 10 provinsi teratas &rarr;</a></p>
  </section>

  <section class="card">
    <h2>Rilis terbaru yang kami kutip</h2>
    <ul class="releases">
      <li><strong>5 Nov 2026</strong> — IPM Indonesia 2026 mencapai 76,59 (BPS)</li>
      <li><strong>September 2025</strong> — Tingkat kemiskinan 8,25%, gini 0,363 (BPS)</li>
      <li><strong>2025</strong> — PDB tumbuh 5,11%; PDB per kapita Rp83,7 juta (BPS)</li>
      <li><strong>Mei 2026</strong> — SUPAS 2025: penduduk 284,67 juta jiwa (BPS)</li>
    </ul>
    <p class="source">Semua angka di situs ini memakai rilis di atas; halaman <a href="#/tentang">Sumber Data</a> merinci setiap angka.</p>
  </section>`;
}

function populationPage() {
  const trend = lineChart(
    POPULATION_TREND.map((p) => ({ x: String(p.year), y: p.value })),
    { yLabel: 'Penduduk Indonesia, juta jiwa', yMin: 200, formatY: (v) => fmtMillions(v) },
  );
  const islands = barChart(
    POPULATION.islands.map((i) => ({ label: i.name, value: i.millions })),
    { format: (v) => fmtMillions(v) },
  );
  return `
  <section class="page-head">
    <p class="eyebrow">Penduduk</p>
    <h1>284,67 juta jiwa</h1>
    <p class="lede">Hasil Survei Penduduk Antar Sensus (SUPAS) 2025. Indonesia tetap negara berpenduduk terbesar keempat di dunia, dengan pertumbuhan yang terus melambat.</p>
  </section>
  <section class="kpis">
    ${kpi('284,67 jt', 'Penduduk 2025', 'SUPAS 2025, BPS')}
    ${kpi('1,08%', 'Laju tumbuh / tahun', '2020–2025, dari 1,10%')}
    ${kpi('45,05', 'Rasio ketergantungan', '100 usia produktif : 45 nonproduktif')}
    ${kpi('55,65%', 'Tinggal di Jawa', '158,41 juta jiwa')}
  </section>
  <section class="grid-2">
    <article class="card"><h2>Pertumbuhan 2010–2025</h2>${trend}${sourceLine(SOURCES.populationTrend)}</article>
    <article class="card"><h2>Menurut pulau, 2025</h2>${islands}${sourceLine(SOURCES.population)}</article>
  </section>
  <section class="card">
    <h2>Yang berubah dalam lima tahun terakhir</h2>
    <ul class="bullets">
      <li><strong>Pertumbuhan melambat.</strong> Laju tahunan turun dari 1,43% (2010) menjadi 1,08% (2020–2025) — keluarga Indonesia makin kecil.</li>
      <li><strong>Struktur usia muda.</strong> Milenial, Gen Z, dan Post-Gen Z mencakup 68,92% penduduk (SUPAS 2025).</li>
      <li><strong>Jawa tetap dominan.</strong> 55,65% penduduk tinggal di pulau seluas ±6,6% daratan Indonesia.</li>
      <li><strong>Beban tanggungan naik tipis.</strong> Rasio ketergantungan 45,05 — setiap 100 penduduk produktif menanggung 45 penduduk nonproduktif.</li>
    </ul>
    ${sourceLine('BPS, SUPAS 2025')}
    <p><a href="#/provinsi">Bandingkan antarprovinsi &rarr;</a></p>
  </section>`;
}

function economyPage() {
  const gdpChart = lineChart(
    GDP.map((g) => ({ x: String(g.year), y: g.nominal })),
    { yLabel: 'PDB nominal, Rp triliun', yMin: 15000, formatY: (v) => `Rp${fmtInt(v)} T` },
  );
  const growthChart = barChart(
    GDP.map((g) => ({ label: String(g.year), value: g.growth })),
    { format: (v) => `${v.toLocaleString('id-ID')}%` },
  );
  const sectors = donut(
    ECONOMY.sectorsQ42025.map((s, i) => ({
      label: s.name,
      value: s.share,
      color: ['#0f2a43', '#b42318', '#0e7490', '#b7791f', '#4d7c0f', '#94a3b8'][i],
    })),
  );
  return `
  <section class="page-head">
    <p class="eyebrow">Ekonomi</p>
    <h1>PDB Rp23.821 triliun</h1>
    <p class="lede">Ekonomi Indonesia tumbuh 5,11% pada 2025 — akselerasi dari 5,03% pada 2024. PDB per kapita mencapai Rp83,7 juta (USD 5.083).</p>
  </section>
  <section class="kpis">
    ${kpi('5,11%', 'Pertumbuhan 2025', 'dari 5,03% pada 2024')}
    ${kpi('Rp83,7 jt', 'PDB per kapita 2025', 'USD 5.083')}
    ${kpi('USD 4,10 T', 'PDB paritas daya beli', '2024 — ekonomi terbesar ke-8 dunia')}
    ${kpi('2,72%', 'Inflasi (yoy)', 'November 2025, BPS')}
  </section>
  <section class="grid-2">
    <article class="card"><h2>PDB nominal 2021–2025</h2>${gdpChart}${sourceLine(SOURCES.economy)}</article>
    <article class="card"><h2>Pertumbuhan ekonomi, % per tahun</h2>${growthChart}${sourceLine(SOURCES.economy)}</article>
  </section>
  <section class="grid-2">
    <article class="card"><h2>Lima sektor terbesar, triwulan IV 2025</h2>${sectors}${sourceLine(SOURCES.sectors)}</article>
    <article class="card">
      <h2>Cara membaca angka ini</h2>
      <ul class="bullets">
        <li><strong>Konsumsi rumah tangga</strong> menopang 53,88% PDB 2025 (Rp12.835 triliun) — belanja sehari-hari adalah mesin ekonomi terbesar.</li>
        <li><strong>Industri pengolahan</strong> 19,20% adalah lapangan usaha penyumbang terbesar, diikuti perdagangan 13,24%.</li>
        <li><strong>Seluruh lapangan usaha tumbuh positif</strong> sepanjang 2025 kecuali pertambangan.</li>
        <li><strong>Inflasi 2,72% (yoy, Nov 2025)</strong> berada dalam rentang sasaran 2,5±1%.</li>
      </ul>
      ${sourceLine('BPS, Pendapatan Nasional Indonesia 2021–2025; Berita Resmi Statistik')}
    </article>
  </section>`;
}

function welfarePage() {
  const hdiChart = barChart(
    HDI_TREND.map((h) => ({ label: String(h.year), value: h.value })),
    { format: (v) => v.toLocaleString('id-ID') },
  );
  return `
  <section class="page-head">
    <p class="eyebrow">Kesejahteraan</p>
    <h1>IPM 76,59 — kategori Tinggi</h1>
    <p class="lede">Indeks Pembangunan Manusia naik 0,69 poin dari 75,90 (2025). Semua dimensi pembentuknya naik: umur panjang, pendidikan, dan standar hidup.</p>
  </section>
  <section class="kpis">
    ${kpi('76,59', 'IPM 2026', 'naik dari 75,90 (2025)')}
    ${kpi('74,68 thn', 'Umur harapan hidup', '2026, BPS')}
    ${kpi('13,34 thn', 'Harapan lama sekolah', '2026, BPS')}
    ${kpi('Rp13,37 jt', 'Pengeluaran riil / kapita / thn', '2026, BPS')}
  </section>
  <section class="grid-2">
    <article class="card"><h2>IPM 2022–2026</h2>${hdiChart}${sourceLine(SOURCES.hdi)}</article>
    <article class="card">
      <h2>Kemiskinan terus turun</h2>
      <dl class="facts">
        <div><dt>Tingkat kemiskinan</dt><dd>8,25% (Sep 2025), dari 8,47% (Mar 2025)</dd></div>
        <div><dt>Kemiskinan ekstrem</dt><dd>0,85% (Mar 2025), mendekati nol</dd></div>
        <div><dt>Garis kemiskinan</dt><dd>Rp641.443 per kapita per bulan (Sep 2025)</dd></div>
        <div><dt>Gini ratio</dt><dd>0,363 (Sep 2025), dari 0,375 (Mar 2025)</dd></div>
      </dl>
      ${sourceLine(SOURCES.poverty)}
    </article>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Ketenagakerjaan</h2>
      <dl class="facts">
        <div><dt>Tingkat pengangguran terbuka</dt><dd>4,74% (Nov 2025), dari 4,85% (Agt 2025)</dd></div>
        <div><dt>Penduduk bekerja</dt><dd>147,91 juta orang (Nov 2025)</dd></div>
        <div><dt>Penganggur</dt><dd>7,35 juta orang (Nov 2025)</dd></div>
        <div><dt>Partisipasi angkatan kerja</dt><dd>70,59% (Agt 2025)</dd></div>
      </dl>
      ${sourceLine(SOURCES.labour)}
    </article>
    <article class="card">
      <h2>Apa artinya buat warga?</h2>
      <ul class="bullets">
        <li>Bayi yang lahir pada 2026 diperkirakan hidup hingga <strong>74,68 tahun</strong>.</li>
        <li>Anak usia 7 tahun ke atas berpeluang sekolah <strong>13,34 tahun</strong> — setara tahun kedua kuliah.</li>
        <li>Rata-rata lama sekolah penduduk dewasa <strong>9,16 tahun</strong> — setara kelas 3 SMP.</li>
        <li>Ketimpangan menyempit: gini turun 0,012 poin dalam enam bulan.</li>
      </ul>
      ${sourceLine('BPS, IPM 2026; Berita Resmi Statistik 2025')}
    </article>
  </section>`;
}

function provincesPage() {
  const bars = hbarChart(
    PROVINCES.map((p) => ({ label: p.name, value: p.population })),
    { format: (v) => `${(v / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} jt` },
  );
  return `
  <section class="page-head">
    <p class="eyebrow">Provinsi</p>
    <h1>10 provinsi terpadat</h1>
    <p class="lede">Tiga provinsi di Jawa — Jawa Barat, Jawa Timur, Jawa Tengah — menampung 46,2% penduduk Indonesia. Cari atau urutkan tabel di bawah ini.</p>
  </section>
  <section class="card">
    <div class="table-tools">
      <label>Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa Barat" autocomplete="off"></label>
      <label>Urutkan
        <select id="prov-sort">
          <option value="rank">Peringkat</option>
          <option value="pop-desc">Penduduk terbanyak</option>
          <option value="pop-asc">Penduduk tersedikit</option>
          <option value="name">Nama A–Z</option>
        </select>
      </label>
    </div>
    <table class="data-table" id="prov-table">
      <thead><tr><th>#</th><th>Provinsi</th><th class="num">Penduduk (jiwa)</th><th class="num">Pangsa</th></tr></thead>
      <tbody>${provinceRows(PROVINCES)}</tbody>
    </table>
    <p id="prov-empty" class="empty-note" hidden>Tidak ada provinsi yang cocok — coba kata kunci lain.</p>
    ${sourceLine('BPS, 2024 — angka pertengahan tahun; pangsa terhadap total nasional 281,6 juta jiwa.')}
  </section>
  <section class="card"><h2>Sepuluh besar, sekilas</h2>${bars}${sourceLine('BPS, 2024')}</section>
  <section class="card">
    <h2>Konsentrasi penduduk</h2>
    <p>Indonesia punya ${FACTS.provincesCount} provinsi di ${fmtInt(FACTS.islandsCount)} pulau, tapi penduduknya tidak merata: 10 provinsi teratas menampung sekitar 62% penduduk, dan tiga provinsi di Jawa saja sudah 46,2%. Itu sebabnya layanan publik, lapangan kerja, dan infrastruktur paling padat di Jawa — dan pemerataan ke luar Jawa tetap jadi agenda utama.</p>
    ${sourceLine('BPS, 2024')}
  </section>`;
}

function aboutPage() {
  return `
  <section class="page-head">
    <p class="eyebrow">Sumber Data</p>
    <h1>Dari mana angka-angka ini?</h1>
    <p class="lede">Setiap angka di NusantaraStats berasal dari publikasi resmi — terutama Badan Pusat Statistik (BPS) — dan dicantumkan sumber beserta tahunnya di samping angka itu.</p>
  </section>
  <section class="card">
    <h2>Daftar sumber</h2>
    <dl class="facts">
      <div><dt>Penduduk &amp; pulau</dt><dd>BPS, Survei Penduduk Antar Sensus (SUPAS) 2025; SP2010, SUPAS 2015, SP2020</dd></div>
      <div><dt>Provinsi</dt><dd>BPS, Jumlah Penduduk menurut Provinsi, 2024</dd></div>
      <div><dt>PDB &amp; pertumbuhan</dt><dd>BPS, Pendapatan Nasional Indonesia 2021–2025</dd></div>
      <div><dt>Sektor ekonomi</dt><dd>BPS, Berita Resmi Statistik, triwulan IV 2025</dd></div>
      <div><dt>Kemiskinan &amp; gini</dt><dd>BPS, September 2025 &amp; Maret 2025</dd></div>
      <div><dt>Ketenagakerjaan</dt><dd>BPS, November 2025 &amp; Agustus 2025</dd></div>
      <div><dt>IPM &amp; komponennya</dt><dd>BPS, Indeks Pembangunan Manusia 2026 (rilis 5 November 2026)</dd></div>
      <div><dt>Inflasi</dt><dd>BPS, November 2025</dd></div>
    </dl>
  </section>
  <section class="card">
    <h2>Metodologi situs ini</h2>
    <ul class="bullets">
      <li>Angka ditampilkan apa adanya dari sumbernya; pangsa dihitung terhadap total nasional tahun yang sama.</li>
      <li>Grafik digambar langsung dari angka di atas (SVG buatan tangan, tanpa pustaka grafik) sehingga tangkapan layar selalu cocok dengan datanya.</li>
      <li>Situs ini statis dan luring: tidak ada permintaan jaringan, tidak ada pelacak, tidak ada cookie.</li>
      <li>Angka diperbarui saat BPS merilis data baru; tahun dan sumber selalu dicantumkan.</li>
    </ul>
  </section>
  <section class="card">
    <h2>Tentang NusantaraStats</h2>
    <p>NusantaraStats adalah situs statistik independen berbahasa Indonesia, dibuat untuk bounty “Make the best national statistics site” di make.fun. Situs ini bukan situs resmi BPS dan tidak berafiliasi dengan pemerintah; seluruh angka dikutip dari publikasi BPS dan dicantumkan sumbernya.</p>
    <p><a href="#/">Kembali ke Beranda &rarr;</a></p>
  </section>`;
}

export const PAGES = {
  '/': homePage,
  '/penduduk': populationPage,
  '/ekonomi': economyPage,
  '/kesejahteraan': welfarePage,
  '/provinsi': provincesPage,
  '/tentang': aboutPage,
};

export const NAV = [
  ['/', 'Beranda'],
  ['/penduduk', 'Penduduk'],
  ['/ekonomi', 'Ekonomi'],
  ['/kesejahteraan', 'Kesejahteraan'],
  ['/provinsi', 'Provinsi'],
  ['/tentang', 'Sumber Data'],
];
