/* Offline, deterministic workflow. Money enters as rupees and is calculated in paise.
   Each stage consumes one immutable snapshot. No network calls or trade actions. */
const TradeLab = (() => {
  "use strict";
  const fields = Object.freeze(["quantity", "loss", "buy", "packing", "freight", "offer"]);
  const defaults = Object.freeze({quantity:"5000", loss:"250", buy:"18", packing:"9000", freight:"25000", offer:"30"});
  const integer = /^(0|[1-9][0-9]{0,6})$/;
  const money = /^(0|[1-9][0-9]{0,7})(\.\d{1,2})?$/;
  function paise(raw) {
    const [major, fraction = ""] = raw.split(".");
    return Number(major) * 100 + Number(fraction.padEnd(2, "0"));
  }
  function plan(record) {
    if (!record || typeof record !== "object" || Array.isArray(record)) return {errors:{record:"schema"}};
    const errors = {}, input = {}, parsed = {};
    for (const field of fields) {
      const val = Object.hasOwn(record, field) ? record[field] : undefined;
      if (typeof val !== "string" || !val.trim()) {errors[field]="missing"; continue;}
      const raw = val.trim(), weight = field==="quantity" || field==="loss";
      if (!(weight ? integer : money).test(raw)) {errors[field]=weight?"kg":"money"; continue;}
      const n = weight ? Number(raw) : paise(raw);
      if (n > (weight ? 1000000 : (field === "buy" || field === "offer" ? 100000000 : 9999999999))) {
        errors[field]="limit"; continue;
      }
      if (n===0 && ["quantity","buy","offer"].includes(field)) {errors[field]="positive"; continue;}
      input[field]=raw;
      parsed[field]=n;
    }
    if (!errors.loss && !errors.quantity && parsed.loss>=parsed.quantity) errors.loss="loss";
    if (Object.keys(errors).length) return {errors};
    return {input:Object.freeze(input), values:Object.freeze(parsed)};
  }
  function calculate(v) {
    const sold=v.quantity-v.loss, costGoods=v.quantity*v.buy, logistics=v.packing+v.freight;
    const cost=costGoods+logistics, revenue=sold*v.offer;
    return Object.freeze({sold,costGoods,logistics,cost,revenue,profit:revenue-cost,
      floor:Math.ceil(cost/sold)});
  }
  function review(r) {
    return Object.freeze({outcome:r.profit>0?"surplus":r.profit<0?"shortfall":"even",
      gapPerKg:Math.max(0,r.floor-Math.floor(r.revenue/r.sold))});
  }
  // Independent exact-integer path, recomputed from the original decimal strings.
  function verify(input, proposal) {
    try {
      if (!proposal || !input || plan(input).errors) return false;
      const cents = s => BigInt((s.trim()+ (s.includes(".") ? "" : ".")).padEnd(
        (s.trim()+".").indexOf(".")+3,"0").replace(".",""));
      const kg=BigInt(input.quantity), waste=BigInt(input.loss), shipped=kg-waste;
      const totalBuy=cents(input.buy)*kg, shipping=cents(input.freight)+cents(input.packing);
      const paid=totalBuy+shipping, sales=cents(input.offer)*shipped;
      const checks={sold:shipped,costGoods:totalBuy,logistics:shipping,cost:paid,revenue:sales,
        profit:kg*(cents(input.offer)-cents(input.buy))-waste*cents(input.offer)-shipping,
        floor:(paid+shipped-1n)/shipped};
      return Object.entries(checks).every(([key,value])=>Number.isSafeInteger(proposal[key])&&
        BigInt(proposal[key])===value);
    } catch {return false;}
  }
  function run(record, proposal) {
    const parsed=plan(record);
    if (parsed.errors) return Object.freeze({status:"incomplete",errors:Object.freeze(parsed.errors)});
    const result=calculate(parsed.values);
    if (!verify(parsed.input, proposal===undefined?result:proposal))
      return Object.freeze({status:"disputed",reason:"independent_check_failed"});
    return Object.freeze({status:"verified",input:parsed.input,result,review:review(result)});
  }
  function receipt(report,decision) {
    if (!["keep","revise"].includes(decision) || report?.status!=="verified" ||
        !verify(report.input,report.result)) throw Error("Review a verified case first");
    const checked=run(report.input);
    return Object.freeze({schema:"bbxnexus.academy/1",purpose:"practice",input:checked.input,
      units:{inputMoney:"INR",resultMoney:"paise",weight:"kg",floor:"paise/kg"},
      result:checked.result, review:checked.review,decision,
      exclusions:["taxes","duty","exchange rate","insurance","financing","all unlisted charges"],
      action:"none"});
  }
  return Object.freeze({fields,defaults,plan,calculate,review,verify,run,receipt});
})();
if (typeof module !== "undefined" && module.exports) module.exports=TradeLab;
