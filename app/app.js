// app.js — one job: wire the page together. It reads the deals from
// data.js, fills the filter controls, renders the hero and the grid, and
// re-renders whenever a filter changes. Scoring and filtering live in
// score.js and filters.js; drawing lives in render.js.

import { DEALS } from './data.js';
import { dealScore } from './score.js';
import { allCategories, allStores, applyFilters } from './filters.js';
import { renderGrid, renderHero } from './render.js';

const grid = document.getElementById('grid');
const hero = document.getElementById('hero');
const count = document.getElementById('count');
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const storeSelect = document.getElementById('store');
const discountSelect = document.getElementById('discount');
const realOnlyBox = document.getElementById('real-only');
const sortSelect = document.getElementById('sort');

function fillOptions(select, values, label) {
  select.innerHTML = `<option value="">${label}</option>`;
  for (const v of values) {
    const opt = document.createElement('option');
    opt.value = v;
    opt.textContent = v;
    select.appendChild(opt);
  }
}

function currentOptions() {
  return {
    search: searchInput.value,
    category: categorySelect.value,
    store: storeSelect.value,
    minDiscount: discountSelect.value ? Number(discountSelect.value) : 0,
    realOnly: realOnlyBox.checked,
    sort: sortSelect.value,
  };
}

function refresh() {
  const shown = applyFilters(DEALS, currentOptions());
  renderGrid(grid, shown);
  const real = DEALS.filter((d) => dealScore(d) >= 70).length;
  count.textContent = `${shown.length} dari ${DEALS.length} deal · ${real} REAL DEAL`;
}

function init() {
  fillOptions(categorySelect, allCategories(DEALS), 'Semua kategori');
  fillOptions(storeSelect, allStores(DEALS), 'Semua toko');
  const best = [...DEALS].sort((a, b) => dealScore(b) - dealScore(a))[0];
  renderHero(hero, best);
  for (const el of [searchInput, categorySelect, storeSelect, discountSelect, realOnlyBox, sortSelect]) {
    el.addEventListener('input', refresh);
    el.addEventListener('change', refresh);
  }
  refresh();
}

init();
