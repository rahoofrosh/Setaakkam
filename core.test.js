const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('./core.js');
test('amount validation', () => {
  assert.equal(C.parseAmount('240.50'),24050);
  assert.equal(C.parseAmount('1.234',3),1234);
  for (const v of ['','0','-1','1.234','abc']) assert.equal(C.parseAmount(v),null);
});
test('equal splits preserve the total', () => {
  assert.deepEqual(C.shares(100,['a','b','c']).map(x=>x.amount),[34,33,33]);
});
test('balances and recorded payments reconcile', () => {
  const g={members:[{id:'a'},{id:'b'}],expenses:[{payer:'a',amount:10000,participants:['a','b']}],settlements:[]};
  assert.deepEqual(C.balances(g),{a:5000,b:-5000});
  assert.deepEqual(C.transfers(g),[{from:'b',to:'a',amount:5000}]);
  g.settlements.push({from:'b',to:'a',amount:5000});
  assert.deepEqual(C.balances(g),{a:0,b:0});
  assert.deepEqual(C.transfers(g),[]);
});
