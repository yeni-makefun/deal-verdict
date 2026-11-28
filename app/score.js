// score.js — one job: turn a deal's two checked prices into a Deal Score
// (0-100) and a verdict badge. The formula is deliberately plain so the
// "Kenapa ini deal?" panel can explain it from the same numbers:
//   score = discount% + up to 25 bonus points for absolute savings
//           ($4 saved = 1 point), capped at 100.
// Verdicts:
//   DISKON PALSU — discount under 10%: barely a sale at all.
//   REAL DEAL    — score 70 or more: deep cut and real money saved.
//   BIASA SAJA   — everything in between: a genuine cut, nothing special.

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return ((deal.usual - deal.sale) / deal.usual) * 100;
}

export function savings(deal) {
  return Math.max(0, deal.usual - deal.sale);
}

export function dealScore(deal) {
  const pct = discountPct(deal);
  const bonus = Math.min(25, savings(deal) / 4);
  return Math.max(0, Math.min(100, Math.round(pct + bonus)));
}

export function verdict(deal) {
  const pct = discountPct(deal);
  if (pct < 10) return 'DISKON PALSU';
  if (dealScore(deal) >= 70) return 'REAL DEAL';
  return 'BIASA SAJA';
}

// One-line, human-readable reasons for the "Kenapa ini deal?" panel.
export function scoreReasons(deal) {
  const pct = discountPct(deal);
  const save = savings(deal);
  const reasons = [];
  if (pct >= 50) reasons.push(`Diskon ${pct.toFixed(0)}% — potongan lebih dari setengah harga biasa.`);
  else if (pct >= 30) reasons.push(`Diskon ${pct.toFixed(0)}% — potongan besar dari harga biasa.`);
  else if (pct >= 10) reasons.push(`Diskon ${pct.toFixed(0)}% — potongan nyata, bukan sekadar label.`);
  else reasons.push(`Diskon hanya ${pct.toFixed(0)}% — hampir sama dengan harga biasa.`);
  if (save >= 100) reasons.push(`Hemat $${save.toFixed(0)} — uang yang terasa di dompet.`);
  else if (save >= 25) reasons.push(`Hemat $${save.toFixed(0)} dari harga biasa.`);
  else if (save > 0) reasons.push(`Hemat $${save.toFixed(2)} — kecil, tapi tetap lebih murah.`);
  return reasons;
}
