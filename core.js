/* Expense amounts are stored as integer minor units. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SplitCore = api;
})(globalThis, function () {
  function parseAmount(value, digits = 2) {
    const s = String(value).trim();
    if (![2, 3].includes(digits) || !new RegExp('^\\d+(\\.\\d{1,' + digits + '})?$').test(s)) return null;
    const [whole, fraction = ''] = s.split('.');
    const cents = Number(whole) * 10 ** digits + Number(fraction.padEnd(digits, '0'));
    return Number.isSafeInteger(cents) && cents > 0 && cents <= 10000000000 ? cents : null;
  }
  function shares(amount, ids) {
    if (!Number.isSafeInteger(amount) || amount <= 0 || !ids.length || new Set(ids).size !== ids.length) throw new Error('Invalid split');
    const base = Math.floor(amount / ids.length);
    const extra = amount % ids.length;
    return ids.map((id, i) => ({ id, amount: base + (i < extra ? 1 : 0) }));
  }
  function balances(group) {
    const result = Object.fromEntries(group.members.map(m => [m.id, 0]));
    for (const e of group.expenses) {
      result[e.payer] += e.amount;
      for (const share of shares(e.amount, e.participants)) result[share.id] -= share.amount;
    }
    for (const s of group.settlements) {
      result[s.from] += s.amount;
      result[s.to] -= s.amount;
    }
    return result;
  }
  function transfers(group) {
    const b = balances(group);
    const debtors = Object.entries(b).filter(([, v]) => v < 0).map(([id, v]) => ({ id, amount: -v }));
    const creditors = Object.entries(b).filter(([, v]) => v > 0).map(([id, v]) => ({ id, amount: v }));
    const result = [];
    let i = 0, j = 0;
    while (i < debtors.length && j < creditors.length) {
      const amount = Math.min(debtors[i].amount, creditors[j].amount);
      result.push({ from: debtors[i].id, to: creditors[j].id, amount });
      debtors[i].amount -= amount;
      creditors[j].amount -= amount;
      if (!debtors[i].amount) i++;
      if (!creditors[j].amount) j++;
    }
    return result;
  }
  return { parseAmount, shares, balances, transfers };
});
