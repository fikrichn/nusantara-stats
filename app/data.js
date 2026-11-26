// NusantaraStats — all figures are real, published statistics.
// Every figure carries its source and year; the Sources page lists them in full.
// Main sources: Badan Pusat Statistik (BPS) — SUPAS 2025, IPM 2024–2026 releases,
// Pendapatan Nasional Indonesia 2021–2025, Berita Resmi Statistik; UN Population Division.

export const SOURCES = {
  population: 'BPS, SUPAS 2025',
  populationTrend: 'BPS, SP2010 / SUPAS 2015 / SP2020 / SUPAS 2025',
  provinces: 'BPS, 2024',
  economy: 'BPS, Pendapatan Nasional Indonesia 2021–2025',
  sectors: 'BPS, Berita Resmi Statistik, triwulan IV 2025',
  poverty: 'BPS, September 2025',
  labour: 'BPS, November 2025',
  hdi: 'BPS, IPM 2026 (rilis 5 Nov 2026)',
  inflation: 'BPS, November 2025',
};

// Population (millions), census and survey years.
export const POPULATION_TREND = [
  { year: 2010, value: 237.64, label: 'SP2010' },
  { year: 2015, value: 255.18, label: 'SUPAS 2015' },
  { year: 2020, value: 270.2, label: 'SP2020' },
  { year: 2024, value: 281.6, label: 'BPS 2024' },
  { year: 2025, value: 284.67, label: 'SUPAS 2025' },
];

export const POPULATION = {
  totalMillions: 284.67,
  year: 2025,
  growthPerYear: 1.08,
  growthNote: 'laju 2020–2025, melambat dari 1,10% (SP2020)',
  dependencyRatio: 45.05,
  dependencyNote: '100 penduduk usia produktif menanggung 45 penduduk nonproduktif',
  islands: [
    { name: 'Jawa', millions: 158.41, share: 55.65 },
    { name: 'Sumatera', millions: 62.32, share: 21.89 },
    { name: 'Pulau lain', millions: 63.94, share: 22.46 },
  ],
};

// Ten largest provinces, BPS 2024 (mid-year). Shares are of the 2024 national
// total of 281,6 juta jiwa.
export const PROVINCES = [
  { rank: 1, name: 'Jawa Barat', population: 50345200, share: 17.9 },
  { rank: 2, name: 'Jawa Timur', population: 41814500, share: 14.8 },
  { rank: 3, name: 'Jawa Tengah', population: 37892300, share: 13.5 },
  { rank: 4, name: 'Sumatera Utara', population: 15588500, share: 5.5 },
  { rank: 5, name: 'Banten', population: 11834087, share: 4.2 },
  { rank: 6, name: 'DKI Jakarta', population: 11135191, share: 4.0 },
  { rank: 7, name: 'Sulawesi Selatan', population: 9463400, share: 3.4 },
  { rank: 8, name: 'Lampung', population: 9419600, share: 3.3 },
  { rank: 9, name: 'Sumatera Selatan', population: 8837300, share: 3.1 },
  { rank: 10, name: 'Riau', population: 6728100, share: 2.4 },
];

// Economy: nominal GDP in Rp trillion, growth in percent.
export const GDP = [
  { year: 2021, nominal: 16977, growth: 3.7 },
  { year: 2022, nominal: 18587, growth: 5.31 },
  { year: 2023, nominal: 20168, growth: 5.05 },
  { year: 2024, nominal: 22074, growth: 5.03 },
  { year: 2025, nominal: 23821, growth: 5.11 },
];

export const ECONOMY = {
  gdpNominal2025: 23821,
  gdpPerCapita2025: 83.7,
  gdpPerCapitaUsd2025: 5083,
  gdpPerCapita2024: 78.62,
  gdpUsd2024: 1396.3,
  gdpPpp2024: 4.1,
  pppRank: 8,
  inflationNov2025: 2.72,
  sectorsQ42025: [
    { name: 'Industri pengolahan', share: 19.2 },
    { name: 'Perdagangan', share: 13.24 },
    { name: 'Pertanian, kehutanan, perikanan', share: 11.56 },
    { name: 'Konstruksi', share: 10.16 },
    { name: 'Pertambangan dan penggalian', share: 8.93 },
    { name: 'Lapangan usaha lain', share: 36.91 },
  ],
};

// Human development: BPS IPM releases.
export const HDI_TREND = [
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.9 },
  { year: 2026, value: 76.59 },
];

export const HDI = {
  value2026: 76.59,
  lifeExpectancy: 74.68,
  expectedSchooling: 13.34,
  meanSchooling: 9.16,
  realExpenditure: 13.37,
  category: 'Tinggi',
};

export const POVERTY = {
  sep2025: 8.25,
  mar2025: 8.47,
  extremeMar2025: 0.85,
  giniSep2025: 0.363,
  giniMar2025: 0.375,
  povertyLineSep2025: 641443,
  povertyLineHouseholdSep2025: 3053269,
};

export const LABOUR = {
  openUnemploymentNov2025: 4.74,
  openUnemploymentAug2025: 4.85,
  participationAug2025: 70.59,
  employedNov2025: 147.91,
  unemployedNov2025: 7.35,
};

export const FACTS = {
  provincesCount: 38,
  islandsCount: 17508,
  areaKm2: 1916906,
  capital: 'Jakarta',
};
