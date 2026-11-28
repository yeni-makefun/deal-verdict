// render.js — one job: turn deals (already scored and filtered) into DOM.
// Nothing here fetches data or decides what a deal is worth; it only
// lays the verdict out: the big score ring, the verdict badge, the two
// prices, the check time and the store link.

import { dealScore, discountPct, savings, scoreReasons, verdict } from './score.js';

function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

function verdictClass(v) {
  if (v === 'REAL DEAL') return 'badge-real';
  if (v === 'DISKON PALSU') return 'badge-fake';
  return 'badge-ok';
}

function scoreRing(score) {
  const r = 26;
  const circ = 2 * Math.PI * r;
  const off = circ * (1 - score / 100);
  return `<svg class="ring" viewBox="0 0 64 64" aria-label="Deal Score ${score}">
    <circle cx="32" cy="32" r="${r}" class="ring-bg" />
    <circle cx="32" cy="32" r="${r}" class="ring-fg" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" />
    <text x="32" y="36" class="ring-num">${score}</text>
  </svg>`;
}

export function dealCard(deal) {
  const v = verdict(deal);
  const pct = discountPct(deal);
  const reasons = scoreReasons(deal)
    .map((r) => `<li>${r}</li>`)
    .join('');
  const note = deal.note ? `<p class="note">Syarat: ${deal.note}</p>` : '';
  const el = document.createElement('article');
  el.className = 'card';
  el.innerHTML = `
    <div class="card-top">
      ${scoreRing(dealScore(deal))}
      <div class="card-head">
        <span class="badge ${verdictClass(v)}">${v}</span>
        <span class="score-label">DEAL SCORE</span>
      </div>
    </div>
    <h3>${deal.name}</h3>
    <p class="meta">${deal.store} · ${deal.category}</p>
    <p class="prices">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="pct">−${pct.toFixed(0)}%</span>
    </p>
    <p class="save">Hemat ${money(savings(deal))}</p>
    <details class="why">
      <summary>Kenapa ini deal?</summary>
      <ul>${reasons}</ul>
      ${note}
      <p class="source">Harga dibaca di: ${deal.source}. Dicek: ${deal.checked}.</p>
    </details>
    <a class="store-link" href="${deal.url}" target="_blank" rel="noopener">Lihat di ${deal.store} ↗</a>`;
  return el;
}

export function renderGrid(container, deals) {
  container.innerHTML = '';
  if (!deals.length) {
    container.innerHTML = '<p class="empty">Tidak ada deal yang cocok dengan filter ini. Coba longgarkan pencarian.</p>';
    return;
  }
  for (const d of deals) container.appendChild(dealCard(d));
}

export function renderHero(heroEl, deal) {
  if (!deal) return;
  const v = verdict(deal);
  heroEl.innerHTML = `
    <p class="hero-kicker">DEAL OF THE DAY · ${v}</p>
    <div class="hero-body">
      ${scoreRing(dealScore(deal))}
      <div>
        <h2>${deal.name}</h2>
        <p class="meta">${deal.store} · ${deal.category}</p>
        <p class="prices">
          <span class="sale">${money(deal.sale)}</span>
          <span class="usual">${money(deal.usual)}</span>
          <span class="pct">−${discountPct(deal).toFixed(0)}%</span>
        </p>
        <p class="save">Hemat ${money(savings(deal))} · Dicek: ${deal.checked}</p>
        <a class="store-link" href="${deal.url}" target="_blank" rel="noopener">Lihat di ${deal.store} ↗</a>
      </div>
    </div>`;
}
