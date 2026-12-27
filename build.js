"use strict";
const fs=require('node:fs');
const src=(file)=>fs.readFileSync(__dirname+'/src/'+file,'utf8');
function build(){
  return src("index.tpl").replace("/* CSS_HERE */",()=>src("lab.css"))
    .replace("/* ENGINE_HERE */",()=>src("engine.js"))
    .replace("/* APP_HERE */",()=>src("app.js"));
}
if(require.main===module) fs.writeFileSync(__dirname+"/index.html",build());
module.exports=build;
