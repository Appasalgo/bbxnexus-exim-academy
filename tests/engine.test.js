"use strict";
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require("node:path");
const lab=require('../src/engine.js');
const input=require('../examples/shipment.json');
const run=(overrides={})=>lab.run({...input,...overrides});
const price=n=>Math.floor(n/100)+"."+String(n%100).padStart(2,"0");
test("example is reproducible and uses paise",()=>{
  assert.deepEqual(input,lab.defaults);
  assert.deepEqual(run().result,{sold:4750,costGoods:9000000,logistics:3400000,cost:12400000,revenue:14250000,profit:1850000,floor:2611});
});
test("extra freight changes only the costs",()=>assert.equal(run({freight:'35000'}).result.profit,850000));
test("a lower selling price can produce a loss",()=>assert.equal(run({offer:'25'}).result.profit,-525000));
test("exact break-even",()=>assert.equal(run({loss:'0',offer:'24.80'}).review.outcome,'even'));
test("handles fractional prices and upward rounding",()=>{
 const r=run({quantity:'3',loss:'0',buy:'0.01',packing:'0.01',freight:'0',offer:'0.02'}).result;
 assert.equal(r.floor,2);assert.equal(r.profit,2);
});
test("a missing cost is different from zero",()=>{
 assert.equal(run({packing:''}).status,"incomplete");assert.equal(run({packing:'0'}).status,"verified");
});
for (const key of lab.fields) test("no silent default for "+key,()=>{
 const incomplete={...input};delete incomplete[key];assert.equal(lab.run(incomplete).status,"incomplete");
});
test("malformed values cannot become a verified quote",()=>{
 for(const val of ['-2','1e3','NaN','Infinity','1.234','1,00','01','',null,0,false,{},'₹20','<script>','0x10','100000000000000'])assert.equal(run({offer:val}).status,'incomplete');
 for (const val of ['5000','5001','2.5','-1'])assert.equal(run({loss:val}).status,'incomplete');
 for(const bad of [null,42,[],{},'bad'])assert.equal(lab.run(bad).status,'incomplete');
});
test("unsafe bounds are blocked",()=>{
 assert.equal(run({quantity:"1000001"}).status,'incomplete');
 assert.equal(run({quantity:"1000000",loss:"999999",buy:"1000000",freight:"99999999.99",packing:"99999999.99"}).status,'verified');
});
test("any corrupted amount fails independent verification",()=>{
 for(const [k,v] of Object.entries(run().result))assert.equal(lab.run(input,{...run().result,[k]:v+1}).status,'disputed');
 assert.equal(lab.run(input,{}).status,"disputed");assert.equal(lab.run(input,null).status,"disputed");
});
test("copying a proposal from an earlier revision fails",()=>{
 const stale=run().result;assert.equal(lab.run({...input,quantity:"5001"},stale).status,"disputed");
});
test("human decision required and receipt only includes practice fields",()=>{
 assert.throws(()=>lab.receipt(run(),"auto"));assert.throws(()=>lab.receipt({status:"verified",input,result:{}},"keep"));
 const result=lab.receipt(run({privateNote:"discard"}),"revise");assert.equal(result.action,'none');assert.ok(!JSON.stringify(result).includes("discard"));assert.equal(result.result.profit,1850000);
});
test("frozen outputs cannot be changed",()=>{
 const r=run();assert.throws(()=>r.input.loss="1");assert.throws(()=>r.result.profit=3);
});
test("2,000 repeatable cases stay on the correct side of the price boundary",()=>{
 let seed=42;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
 for(let i=0;i<2000;i++){
  const q=rand(1000000)+1, r=run({quantity:String(q),loss:String(rand(q)),buy:price(1+rand(99999999)),offer:price(1+rand(99999999)),packing:price(rand(10000000)),freight:price(rand(9000000))});
  assert.equal(r.status,"verified");const {sold,cost,floor,profit,revenue}=r.result;
  assert.ok(floor*sold>=cost);assert.ok((floor-1)*sold<cost);assert.equal(profit,revenue-cost);
 }
});
test("offline build matches the source, with no remote embeds or network calls",()=>{
 const standalone=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
 assert.equal(standalone,require("../build.js")());assert.doesNotMatch(standalone,/https?:\/\/|\bfetch\s*\(|XMLHttpRequest|WebSocket|localStorage|eval\s*\(|innerHTML/);
 assert.match(standalone,/connect-src 'none'/);
});
