const test=require('node:test'),assert=require('node:assert/strict'),B=require('../buying-flow');
test('profit deducts acquisition, fees, postage, packaging and preparation',()=>{const e=B.estimate(100,30,{feePercent:10,postage:5,packaging:2,preparation:3},45);assert.equal(e.profit,50);assert.equal(e.maxBuy,45);});
test('buy ceiling never exceeds break-even and losses remain visible',()=>{const e=B.estimate(100,30,{feePercent:10,postage:50,packaging:10,preparation:20},45);assert.equal(e.maxBuy,10);assert.equal(e.profit,-20);assert.equal(e.decision,'Over buying target');});
test('missing prices or costs do not become zero; explicit zero is valid',()=>{assert.equal(B.estimate(null,10,{feePercent:0,postage:0,packaging:0,preparation:0},45).ready,false);assert.equal(B.estimate(50,10,{feePercent:0,postage:'',packaging:0,preparation:0},45).ready,false);assert.equal(B.estimate(50,0,{feePercent:0,postage:0,packaging:0,preparation:0},45).profit,50);});
test('invalid costs and active image formats are rejected',()=>{assert.equal(B.estimate(10,5,{feePercent:101,postage:0,packaging:0,preparation:0},45).ready,false);assert.equal(B.validPhoto('data:image/svg+xml;base64,abcd'),false);assert.equal(B.validPhoto('data:image/jpeg;base64,abcd'),true);});

test('saved buying costs agree with inventory after reload and use current market value',()=>{
 const costs={feePercent:12.8,postage:3,packaging:.5,preparation:0};
 const snapshot=B.estimate(28,10,costs,45);
 const item=JSON.parse(JSON.stringify({buy:10,processingCosts:0,buyingEstimate:snapshot}));
 const current=B.currentEstimate(item,28);
 assert.equal(current.profit,snapshot.profit);assert.equal(current.margin,current.profit/28*100);
 assert.ok(Math.abs(current.margin-39)<.001);
 assert.equal(B.currentEstimate(item,40).fees,5.12);
 assert.equal(item.buyingEstimate.price,28);
});
test('preparation budget is counted once and higher recorded costs replace it',()=>{
 const item={buy:10,processingCosts:2,buyingEstimate:{costs:{feePercent:0,postage:0,packaging:0,preparation:3}}};
 assert.equal(B.currentEstimate(item,20).profit,7);
 item.processingCosts=5;assert.equal(B.currentEstimate(item,20).profit,5);
 item.sellingEstimate={costs:{feePercent:0,feeFixed:1,postage:0,packaging:0,preparation:6}};
 assert.equal(B.currentEstimate(item,20).profit,3);
});
test('unknown legacy costs stay unknown; zero cost store estimates and fixed fees work',()=>{
 assert.equal(B.currentEstimate({buy:10,processingCosts:0},20).profit,null);
 const item={buy:10,processingCosts:0,buyingEstimate:{costs:{feePercent:0,feeFixed:.3,postage:0,packaging:0,preparation:0}}};
 assert.equal(B.currentEstimate(item,20).profit,9.7);
 item.buy=null;assert.equal(B.currentEstimate(item,20).profit,null);
});
test('trade basket uses agreed per-item costs and validates mixed cash/credit in pence',()=>{
 const items=[{buy:10},{buy:5}];
 assert.deepEqual(B.tradeTotals(items,'Cash',15),{amounts:[1000,500],total:1500,cash:1500,credit:0});
 assert.deepEqual(B.tradeTotals(items,'Store Credit',15),{amounts:[1150,575],total:1725,cash:0,credit:1725});
 assert.equal(B.tradeTotals(items,'Mixed',15,'5','10').total,1500);
 assert.throws(()=>B.tradeTotals(items,'Mixed',15,'5','11'));
 assert.throws(()=>B.tradeTotals([{buy:-1}],'Cash',15));
 assert.throws(()=>B.tradeTotals([],'Cash',15));
 assert.throws(()=>B.tradeTotals(items,'Store Credit',-10));
});
test('price rechecks retain the original query and separate catalogue packaging from title',()=>{
 assert.equal(B.lookupTitle({title:'Starwing, w/ Manual, Boxed',cexProductId:'123'}),'Starwing');
 assert.equal(B.lookupTitle({title:'Boxed In',cexProductId:'456'}),'Boxed In');
 assert.equal(B.lookupTitle({title:'Starwing, Unboxed',searchDescription:'Starwing SNES boxed'}),'Starwing SNES boxed');
 assert.equal(B.lookupTitle({title:'Unknown, Boxed'}),'Unknown, Boxed');
});
