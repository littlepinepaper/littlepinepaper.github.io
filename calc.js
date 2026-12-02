// Plot & Tally free calculators: pure functions (tested by test_calc.py via node)
const PT = {
  r2: x => Math.round((x + Number.EPSILON) * 100) / 100,
  foodCost(plate, price, target, commission) {
    const pct = price > 0 ? plate / price * 100 : NaN;
    const suggested = target > 0 ? plate / (target / 100) : NaN;
    const profit = price - plate;
    const delivery = commission < 100 ? price / (1 - commission / 100) : NaN;
    return { pct, suggested, profit, delivery };
  },
  yieldCost(packPrice, packQty, yieldPct) {
    return packQty > 0 && yieldPct > 0 ? packPrice / packQty / (yieldPct / 100) : NaN;
  },
  lawn(sqft, rate, minimum, minutes, target) {
    const raw = sqft / 1000 * rate;
    const visit = Math.max(raw, minimum);
    const hourly = minutes > 0 ? visit / (minutes / 60) : NaN;
    return { raw, visit, hourly, ok: hourly >= target,
             weekly: visit * 4.33, biweekly: visit * 2.17,
             minForTarget: target * minutes / 60 };
  }
};
if (typeof module !== "undefined") module.exports = PT;
