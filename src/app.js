"use strict";
(() => {
const $=id=>document.getElementById(id);
const words={
 practice:["सराव","Practice"],
 heading:["या मालाच्या विक्रीत नफा होईल का?","Will this shipment turn a profit?"],
 intro:["नाशिक ते जेबेल अली. कांद्याच्या काल्पनिक खेपेत घट, खर्च आणि विक्रीदर बदलून बघा.","Nashik to Jebel Ali. Explore how losses, costs and price affect a fictional shipment of onions."],
 case:["खेपेचा हिशेब","Shipment inputs"],reset:["मूळ उदाहरण","Reset case"],
 sub:["सर्व दर भारतीय रुपयांत. खर्च नसेल तर 0 लिहा.","Enter amounts in Indian rupees. Use 0 for an absent charge."],
 quantity:["खरेदीचे वजन","Purchased weight"],loss:["वजनात घट","Weight lost"],buy:["खरेदीदर","Purchase price"],packing:["पॅकिंग खर्च","Packing cost"],freight:["वाहतूक खर्च","Freight cost"],offer:["विक्रीदर","Selling price"],
 more:["वाहतूक +₹१०,०००","Freight +₹10,000"],cut:["विक्रीदर −₹५/किलो","Offer −₹5/kg"],
 limits:["शिकण्यासाठी सोपं उदाहरण. कर, सीमा शुल्क, विमा, कर्ज, चलनबदल आणि इतर खर्च वगळले आहेत. प्रत्यक्ष कोटेशनसाठी वापरू नका.","Simplified practice case. Excludes taxes, duty, insurance, financing, currency exchange and other unlisted charges. Keep this separate from real quotes."],
 challenge:["सात पायऱ्यांचा सराव","Seven quick challenges"],
 review:["उत्तराची स्वतंत्र पडताळणी","Check a proposed answer"],
 reviewtext:["स्वतःचा किंवा AI ने सुचवलेला नफा तपासा. तोटा असल्यास उणे चिन्ह वापरा. मग तुमचा निर्णय नोंदवा.","Test your own answer or one suggested by an AI. Use a minus sign for a loss. Then record your decision."],
 sign:["रकमेचे अधिक किंवा उणे चिन्ह बदला","Toggle profit or loss sign"],submitted:["प्रस्तावित नफा (₹)","Proposed profit (₹)"],compare:["तपासा","Check"],
 keep:["मान्य · JSON जतन करा","Keep · Save JSON"],revise:["फेरविचार · JSON जतन करा","Revise · Save JSON"],
 privacy:["ऑफलाइन सराव. खाते, API किंवा ऑर्डरची गरज नाही.","Offline practice. No account, API or orders."],
 profit:["सरावातील अंदाजित नफा","Estimated practice profit"],shortfall:["तोटा","Loss"],surplus:["नफा","Profit"],even:["ना नफा ना तोटा","Break-even"],
 sold:["विक्रीचे वजन","Saleable weight"],costGoods:["मालाची खरेदी","Cost of goods"],logistics:["पॅकिंग आणि वाहतूक","Packing and freight"],cost:["एकूण खर्च","Total cost"],revenue:["विक्रीची रक्कम","Sales revenue"],floor:["तोटा टाळण्यासाठी किमान दर","Break-even price"],
 kg:["पूर्ण किलो लिहा.","Enter whole kilograms."],money:["रक्कम दोन दशांशांपर्यंत लिहा.","Use up to two decimal places."],positive:["शून्यापेक्षा जास्त हवे.","Enter more than zero."],missing:["आकडा लिहा.","Enter a number."],limit:["सरावाची मर्यादा ओलांडली.","Exceeds the practice limit."],lossError:["घट खरेदीपेक्षा कमी हवी.","Loss must be below purchased weight."],
 incomplete:["वरचे आकडे तपासा.","Check the highlighted inputs."],disputed:["आकडे जुळत नाहीत.","The two calculations disagree."],
 fix:["आधी खेपेचे आकडे दुरुस्त करा. मग सराव सुरू होईल.","Correct the shipment inputs to start the challenges."],
 step:["पायरी","Step"],next:["पुढचा प्रश्न →","Next question →"],again:["पुन्हा सराव करा","Practise again"],
 correct:["बरोबर!","Correct!"],finished:["सातही उत्तरे बरोबर! आता तुमचा हिशेब पडताळा.","All seven solved! Check your estimate below."],wrong:["पुन्हा प्रयत्न करा. सूत्र वापरून पहा.","Try again with the formula above."],
 valid:["दोन्ही गणितं जुळली. अंतिम निर्णय तुमचा.","Both calculations agree. You decide whether to keep this case."],invalid:["उत्तर जुळले नाही. संपूर्ण खरेदीचा खर्च आणि विकलेल्या वजनाची रक्कम तपासा.","Mismatch. Check what you paid for all the goods and what you sold after losses."],
 claimError:["नफा रुपयांत लिहा. उदा. 18500 किंवा -500.","Enter rupees, for example 18500 or -500."], saved:["सरावाची JSON पावती डाउनलोडसाठी तयार झाली. कोणताही व्यवहार झालेला नाही.","Practice receipt prepared for download. No trade was placed."],
 changed:["आकडे बदलले. नवीन सराव सुरू केला.","Inputs changed. Exercises restarted."],unit:["किलो","kg"]
};
const questions=[
 ["घट वजा केल्यावर किती माल विकता येईल?","How much can you sell after weight loss?","खरेदीचे वजन − घट","Purchased weight − weight lost","sold"],
 ["संपूर्ण मालासाठी किती रुपये मोजले?","What did the entire purchase cost?","खरेदीचे वजन × खरेदीदर. घट झाली तरी मूळ खरेदीचा खर्च कमी होत नाही.","Purchased weight × purchase price. The lost goods were paid for too.","costGoods"],
 ["पॅकिंग आणि वाहतुकीचा एकूण खर्च किती?","What is the combined packing and freight cost?","पॅकिंग + वाहतूक","Packing + freight","logistics"],
 ["या उदाहरणात एकूण खर्च किती?","What is the total cost in this exercise?","मालाची खरेदी + पॅकिंग + वाहतूक","Cost of goods + packing + freight","cost"],
 ["विक्रीतून किती रक्कम येईल?","How much revenue will the sale bring in?","विक्रीचे वजन × विक्रीदर","Saleable weight × selling price","revenue"],
 ["कोणता दर प्रति किलो घेतल्यास तोटा टळेल?","What is the lowest price per kg that avoids a loss?","एकूण खर्च ÷ विक्रीचे वजन. गरज पडल्यास पुढच्या पूर्ण पैशापर्यंत वाढवा.","Total cost ÷ saleable weight. Round up to the next whole paisa if needed.","floor"],
 ["सगळे दिलेले खर्च वजा केल्यावर किती उरेल?","What remains after all the listed costs?","विक्रीची रक्कम − एकूण खर्च. उणे उत्तर म्हणजे तोटा.","Revenue − total cost. A negative result means a loss.","profit"]
];
let lang=0, step=0, completed=new Set(), wrongChoice=null, report, checkState="", exported=false;
const tr=k=>words[k][lang], fmt=n=>new Intl.NumberFormat("en-IN").format(n);
function amount(n) {
 const v=Math.abs(n), f=v%100;
 return (n<0?"−":"")+"₹"+fmt(Math.floor(v/100))+(f?"."+String(f).padStart(2,"0"):"");
}
const format=(key,n)=>key==="sold"?fmt(n)+" "+tr("unit"):amount(n)+(key==="floor"?"/"+tr("unit"):"");
const node=(tag,value="",className="")=>{const el=document.createElement(tag);el.textContent=value;if(className)el.className=className;return el;};
const normal=s=>s.trim().replace(/[०-९]/g,c=>String(c.charCodeAt(0)-2406)).replace(/−/g,"-");
const read=()=>Object.fromEntries(TradeLab.fields.map(id=>[id,normal($(id).value)]));
function setup(){
 for (const key of TradeLab.fields) {
   const label=node("label"),title=node("span"),unit=node("span","","unit"),input=node("input"),err=node("small","","error");
   title.dataset.i=key;input.id=key;label.htmlFor=key;input.autocomplete="off";input.inputMode=["quantity","loss"].includes(key)?"numeric":"decimal";
   input.value=TradeLab.defaults[key];err.id="error-"+key;
   input.setAttribute("aria-describedby",err.id);input.addEventListener("input",resetProgress);
   unit.append(input,node("small","","unitname"));label.append(title,unit,err);$("fields").append(label);
 }
}
function drawCase(){
 report=TradeLab.run(read());const ready=report.status==="verified";
 for (const k of TradeLab.fields) {
   const error=report.errors?.[k];$("error-"+k).textContent=error?tr(error==="loss"?"lossError":error):"";
   $(k).setAttribute("aria-invalid",String(Boolean(error)));
   $(k).nextElementSibling.textContent=["loss","quantity"].includes(k)?tr("unit"):["buy","offer"].includes(k)?"₹/"+tr("unit"):"₹";
 }
 $("compare").disabled=$("sign").disabled=$("claim").disabled=!ready;
 $("scenario").disabled=!ready||TradeLab.plan(read()).values.freight>9998999999;
 $("shock").disabled=!ready||TradeLab.plan(read()).values.offer<=500;
 $("totalLabel").textContent=tr("profit");$("metrics").replaceChildren();
 $("badge").className=!ready||report.review.outcome==="shortfall"?"warn":"";
 $("badge").textContent=ready?tr(report.review.outcome):"—";
 $("profit").textContent=ready?amount(report.result.profit):tr(report.status);
 if(ready)for(const k of ["sold","floor","cost","revenue"]){
   const box=node("span",tr(k));box.append(node("b",format(k,report.result[k])));$("metrics").append(box);
 }
}
function drawLesson(focus=false) {
 const el=$("lesson");el.replaceChildren();$("steps").replaceChildren();$("score").textContent=completed.size*10+" / 70 XP";
 if(report.status!=="verified"){el.append(node("p",tr("fix"),"tip"));return;}
 questions.forEach((q,i)=>{
   const b=node("button",(completed.has(i)?"✓ ":"")+(i+1),completed.has(i)?"done":"");
   b.setAttribute("aria-label",tr("step")+" "+(i+1)+" "+tr(q[4]));if(i===step)b.setAttribute("aria-current","step");
   b.onclick=()=>{step=i;wrongChoice=null;drawLesson(true);};$("steps").append(b);
 });
 const q=questions[step], key=q[4], solution=report.result[key], done=completed.has(step);
 const title=node("h3",q[lang]);title.tabIndex=-1;
 el.append(node("p",tr("step")+" "+(step+1)+" / 7   ·   "+tr(key),"topic"),title,node("p",q[2+lang],"tip"));
 const delta=key==="floor"?1:Math.max(key==="sold"?1:100,Math.floor(Math.abs(solution)/10));
 const fake1=solution+delta, fake2=solution<delta&&key!=="profit"?solution+2*delta:solution-delta;
 const choices=[fake1,fake2];choices.splice((Math.abs(report.result.sold)+step*2)%3,0,solution);
 const options=node("div","","choices");
 choices.forEach((v,i)=>{
   const b=node("button");b.append(node("i","ABC"[i]),node("span",format(key,v)));
   if(done){b.disabled=true;if(v===solution)b.className="right";}
   else if(wrongChoice===v)b.className="wrong";
   b.onclick=()=>{if(v===solution){completed.add(step);wrongChoice=null;}else wrongChoice=v;
     drawLesson();if(v===solution)$("next").focus({preventScroll:true});else $("lesson").querySelector("button.wrong")?.focus({preventScroll:true});};
   options.append(b);
 });
 el.append(options);
 if(done){
   el.append(node("p",completed.size===7?tr("finished"):tr("correct")+"  "+format(key,solution),"response good"));
   const next=node("button",completed.size===7?tr("again"):tr("next"),"darkbtn");next.id="next";
   next.onclick=()=>{if(completed.size===7){step=0;completed.clear();}else do{step=(step+1)%7;}while(completed.has(step));wrongChoice=null;drawLesson(true);};el.append(next);
 }else if(wrongChoice!==null)el.append(node("p",tr("wrong"),"response bad"));
 if(focus)title.focus({preventScroll:true});
}
function drawReview(){
 $("verified").textContent=checkState?tr(checkState):"";
 $("verified").className="response "+(checkState==="valid"?"good":"bad");
 $("human").hidden=checkState!=="valid";$("downloadStatus").textContent=exported?tr("saved"):"";
}
function render(){
 document.documentElement.lang=lang?"en":"mr";
 $("sign").title=tr("sign");$("sign").setAttribute("aria-label",tr("sign"));
 document.querySelectorAll("[data-i]").forEach(el=>el.textContent=tr(el.dataset.i));
 $("mr").setAttribute("aria-pressed",String(!lang));$("en").setAttribute("aria-pressed",String(Boolean(lang)));
 drawCase();drawLesson();drawReview();
}
function resetProgress(){
 completed.clear();step=0;wrongChoice=null;checkState="";exported=false;$("claim").value="";
 drawCase();drawLesson();drawReview();
}
function compare(){
 const value=normal($("claim").value);exported=false;
 if (!/^-?\d{1,14}(\.\d{1,2})?$/.test(value))checkState="claimError";
 else{
   const [whole,fraction=""]=value.replace("-","").split(".");
   const proposal=(Number(whole)*100+Number(fraction.padEnd(2,"0")))*(value.startsWith("-")?-1:1);
   const checked=TradeLab.run(read(),{...report.result,profit:proposal});
   checkState=checked.status==="verified"?"valid":"invalid";
 }
 drawReview();
}
function save(decision){
 const current=TradeLab.run(read());
 if(current.status!=="verified"||JSON.stringify(current.input)!==JSON.stringify(report.input)){resetProgress();return;}
 compare();if(checkState!=="valid")return;
 const result=TradeLab.receipt(current,decision), a=node("a");
 const url=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)+"\n"],{type:"application/json"}));
 a.href=url;a.download="EXIM-practice-"+decision+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);exported=true;drawReview();
}
$("mr").onclick=()=>{lang=0;render();};$("en").onclick=()=>{lang=1;render();};
$("reset").onclick=()=>{for(const id of TradeLab.fields)$(id).value=TradeLab.defaults[id];resetProgress();};
$("scenario").onclick=()=>{$("freight").value=((TradeLab.plan(read()).values.freight+1000000)/100).toFixed(2);resetProgress();};
$("shock").onclick=()=>{$("offer").value=((TradeLab.plan(read()).values.offer-500)/100).toFixed(2);resetProgress();};
$("claim").oninput=()=>{checkState="";exported=false;drawReview();};
$("sign").onclick=()=>{
 const control=$("claim"),raw=control.value.trim();
 control.value=/^[-−]/.test(raw)?raw.slice(1):"-"+raw;
 control.oninput();control.focus();
};
$("claim").onkeydown=e=>{if(e.key==="Enter")compare();};
$("compare").onclick=compare;$("keep").onclick=()=>save("keep");$("revise").onclick=()=>save("revise");
setup();render();
})();
