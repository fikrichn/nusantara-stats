// NusantaraStats — hash router and the one interactive control that needs
// code: the province table's search box and sort menu.

import { PAGES, NAV } from './views.js';
import { PROVINCES as PROVINCE_DATA } from './data.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

function fmtInt(value) {
  return value.toLocaleString('id-ID');
}

function renderNav(route) {
  nav.innerHTML = NAV.map(
    ([path, label]) =>
      `<a href="#${path}" class="${path === route ? 'active' : ''}" ${path === route ? 'aria-current="page"' : ''}>${label}</a>`,
  ).join('');
}

function wireProvinceTable() {
  const search = document.getElementById('prov-search');
  const sort = document.getElementById('prov-sort');
  const tbody = document.querySelector('#prov-table tbody');
  const empty = document.getElementById('prov-empty');
  if (!search || !sort || !tbody) return;
  const apply = () => {
    const query = search.value.trim().toLowerCase();
    let list = PROVINCE_DATA.filter((p) => p.name.toLowerCase().includes(query));
    if (sort.value === 'pop-desc') list = [...list].sort((a, b) => b.population - a.population);
    if (sort.value === 'pop-asc') list = [...list].sort((a, b) => a.population - b.population);
    if (sort.value === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'id'));
    if (sort.value === 'rank') list = [...list].sort((a, b) => a.rank - b.rank);
    tbody.innerHTML = list
      .map(
        (p) =>
          `<tr><td>${p.rank}</td><td>${p.name}</td><td class="num">${fmtInt(p.population)}</td><td class="num">${p.share.toLocaleString('id-ID')}%</td></tr>`,
      )
      .join('');
    empty.hidden = list.length > 0;
  };
  search.addEventListener('input', apply);
  sort.addEventListener('change', apply);
}

function render() {
  const route = window.location.hash.replace(/^#/, '') || '/';
  const page = PAGES[route] ?? PAGES['/'];
  renderNav(PAGES[route] ? route : '/');
  app.innerHTML = page();
  wireProvinceTable();
  window.scrollTo(0, 0);
  document.title = `NusantaraStats — Statistik Indonesia`;
}

window.addEventListener('hashchange', render);
render();
