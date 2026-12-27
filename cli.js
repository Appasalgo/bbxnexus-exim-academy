#!/usr/bin/env node
"use strict";
const fs=require("node:fs");
const lab=require("./src/engine.js");
function load(path) {
  if (path!==0 && fs.statSync(path).size>65536) throw Error("Input is too large");
  const raw=fs.readFileSync(path,"utf8");
  if (raw.length>65536) throw Error("Input is too large");
  return JSON.parse(raw);
}
try {
  const source=load(process.argv[2]||0);
  const expected=process.argv[3]?load(process.argv[3]):undefined;
  const report=lab.run(source,expected);
  console.log(JSON.stringify(report,null,2));
  process.exitCode=report.status==="verified"?0:report.status==="disputed"?2:1;
} catch {
  console.error("Provide a JSON case and, optionally, a proposed result. See examples/shipment.json.");
  process.exitCode=1;
}
