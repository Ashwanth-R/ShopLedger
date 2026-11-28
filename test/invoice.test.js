const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

test('invoice matches checkout GST slabs and capped pre-tax coupon', () => {
  const items = [
    { name: 'Rice', hsn: '1006', price: 640, qty: 2 },
    { name: 'Butter', hsn: '0405', price: 260, qty: 1 },
    { name: 'Tea', hsn: '0902', price: 140, qty: 1 }
  ];
  const coupon = 'SAVE10';
  const billed = pricing.computeTotals(items, coupon);
  const order = {
    id: 1009,
    items,
    coupon,
    subtotal: billed.subtotal,
    discount: billed.discount,
    tax: billed.tax,
    total: billed.total
  };

  const { subtotal, discount, tax, cgst, sgst, total, rows } = invoice.computeInvoiceFigures(order);
  assert.deepEqual({ subtotal, discount, tax, cgst, sgst, total }, {
    subtotal: 1680,
    discount: 150,
    tax: 109.65,
    cgst: 54.83,
    sgst: 54.82,
    total: 1639.65
  });
  assert.deepEqual({ subtotal, discount, tax, total }, {
    subtotal: order.subtotal,
    discount: order.discount,
    tax: order.tax,
    total: order.total
  });
  assert.deepEqual(rows.map(({ hsn, gstPercent, lineTax }) => ({ hsn, gstPercent, lineTax })), [
    { hsn: '1006', gstPercent: 5, lineTax: 58.29 },
    { hsn: '0405', gstPercent: 12, lineTax: 28.41 },
    { hsn: '0902', gstPercent: 18, lineTax: 22.95 }
  ]);

  const html = invoice.render(order);
  assert.match(html, /Invoice Total<\/td><td class="r">₹1639\.65/);
  assert.doesNotMatch(html, /Accountant Reconciliation Notice/);
});
