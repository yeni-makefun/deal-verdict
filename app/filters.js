// filters.js — one job: take the full deal list plus the user's choices
// (search text, category, store, minimum discount, real-deals-only) and
// return the deals to show, in the chosen order. Pure functions only:
// no DOM access here, so the rules are easy to test and to read.

import { dealScore, discountPct, savings, verdict } from './score.js';

export function allCategories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function allStores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function applyFilters(deals, opts) {
  const q = (opts.search || '').trim().toLowerCase();
  let out = deals.filter((d) => {
    if (opts.category && d.category !== opts.category) return false;
    if (opts.store && d.store !== opts.store) return false;
    if (opts.minDiscount && discountPct(d) < opts.minDiscount) return false;
    if (opts.realOnly && verdict(d) !== 'REAL DEAL') return false;
    if (q) {
      const hay = `${d.name} ${d.store} ${d.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  return sortDeals(out, opts.sort || 'score');
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  switch (sort) {
    case 'discount':
      return list.sort((a, b) => discountPct(b) - discountPct(a));
    case 'savings':
      return list.sort((a, b) => savings(b) - savings(a));
    case 'price-asc':
      return list.sort((a, b) => a.sale - b.sale);
    case 'price-desc':
      return list.sort((a, b) => b.sale - a.sale);
    case 'score':
    default:
      return list.sort((a, b) => dealScore(b) - dealScore(a));
  }
}
