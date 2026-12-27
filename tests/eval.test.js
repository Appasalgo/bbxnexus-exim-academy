const test=require('node:test'),assert=require('node:assert/strict');
const {fixtures,score}=require('../eval.js');
const reference={onions:1850000,"lower-price":-525000,"no-loss":0,"round-up":2,"no-packing":2750000,"almost-all-lost":-12397000,decimal:1688750,"loss-shock":-1000000,"extra-fee":850000};
const answers=fixtures().map(({id})=>{
 const amt=reference[id.slice(0,-3)];
 return amt===undefined?{id,status:"incomplete"}:{id,status:"verified",profitPaise:amt};
});
test("bilingual examples have 24 unique IDs",()=>{
 assert.equal(new Set(fixtures().map(x=>x.id)).size,24);
});
test("hand-specified reference answers agree in both languages",()=>{
 assert.deepEqual(score(answers).filter(x=>!x.pass),[]);
});
test("a one-paisa error, invented price and missing answers all fail",()=>{
 const responses=[{...answers[0],profitPaise:1849999},{...answers.find(x=>x.status==="incomplete"),profitPaise:0}];
 assert.equal(score(responses).filter(x=>!x.pass).length,24);
});
test("duplicates and unrelated case IDs are rejected",()=>{
 assert.throws(()=>score([answers[0],answers[0]]));assert.throws(()=>score([{id:"elsewhere"}]));
});
