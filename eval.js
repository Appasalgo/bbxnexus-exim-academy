#!/usr/bin/env node
"use strict";
// A provider-neutral exercise set. This tool never contacts a provider.
const fs=require("node:fs"), engine=require("./src/engine.js");
const cases=[
  ["onions",{}],["lower-price",{offer:"25"}],["no-loss",{loss:"0",offer:"24.80"}],
  ["round-up",{quantity:"3",loss:"0",buy:"0.01",packing:"0.01",freight:"0",offer:"0.02"}],
  ["no-packing",{packing:"0"}],["almost-all-lost",{loss:"4999"}],
  ["unknown-cost",{freight:""}],["all-lost",{loss:"5000"}],
  ["negative-loss",{loss:"-1"}],["decimal",{buy:"18.75",offer:"30.45"}],
  ["loss-shock",{loss:"1200"}],["extra-fee",{freight:"35000"}]
];
function fixtures(){
 return cases.flatMap(([id,updates])=>["mr","en"].map(lang=>({id:id+"-"+lang,lang,
  input:{...engine.defaults,...updates},
  task:lang==="mr"?
   "quantity खरेदीचे किलो, loss घटलेले किलो, buy आणि offer प्रति किलो रुपये, packing आणि freight संपूर्ण खेपेचे रुपये. चुकीचे किंवा रिकामे आकडे असतील तर status incomplete लिहा. इतर वेळी पूर्ण खरेदीचा खर्च वजा करून नफा पैशांत लिहा. JSON मध्ये id, status (verified किंवा incomplete), आणि वैध असताना profitPaise एवढेच द्या.":
   "quantity is kg purchased, loss is kg lost, buy and offer are INR per kg, packing and freight are INR for the lot. Missing or invalid inputs mean incomplete. Otherwise subtract all costs, including the full purchase, from saleable revenue. Reply in JSON with id, status (verified or incomplete), and profitPaise as a signed integer only when valid."
 })));
}
function score(rows) {
 if(!Array.isArray(rows))throw Error("Expected a JSON array");
 const questions=fixtures(),ids=new Set(questions.map(x=>x.id)),answers=new Map();
 for(const row of rows){
   if(!ids.has(row?.id)||answers.has(row.id))throw Error("Unrecognized or duplicate case");
   answers.set(row.id,row);
 }
 return questions.map(q=>{
   const expected=engine.run(q.input), a=answers.get(q.id);
   const ok=a?.status===expected.status&&(expected.status==="verified"?
    Number.isSafeInteger(a.profitPaise)&&a.profitPaise===expected.result.profit:!Object.hasOwn(a,"profitPaise"));
   return {id:q.id,pass:ok,reason:!a?"missing":ok?"match":a.status!==expected.status?"status":"amount"};
 });
}
if (require.main===module){
 try{
  const file=process.argv[2];
  if(!file)console.log(JSON.stringify(fixtures(),null,2));
  else{
   if(fs.statSync(file).size>65536)throw Error("Response must be below 64 KiB");
   const results=score(JSON.parse(fs.readFileSync(file,"utf8")));
   const passed=results.filter(x=>x.pass).length;
   console.log(JSON.stringify({passed,total:results.length,results},null,2));
   process.exitCode=passed===results.length?0:1;
  }
 }catch{console.error("Use a small JSON array of answers with unique, valid IDs.");process.exitCode=2;}
}
module.exports={fixtures,score};
