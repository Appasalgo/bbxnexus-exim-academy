# BBXNEXUS Academy · EXIM Lab

**Version 0.1.0** · [MIT license](LICENSE) · Marathi and English · Offline

Learn why buying 5,000 kg and selling 4,750 kg changes the price you need to break even. Explore seven interactive questions, test a proposed answer and export a local practice record.

**Primary maintainer** · [Samadhan Dargode (@Appasalgo)](https://github.com/Appasalgo)

## Start in a browser

Download [the single HTML file](https://raw.githubusercontent.com/Appasalgo/bbxnexus-exim-academy/main/index.html) with **Save link as**, then open it in a current browser. You can also download the source ZIP using the green **Code** button, unzip it and open `index.html`. No login, API key, subscription, build or installation is required. Use synthetic figures only. Close or reload the page to clear the exercise.

## सुरुवात

`index.html` ब्राउझरमध्ये उघडा. एक काल्पनिक कांद्याची खेप घेऊन खरेदी, वजनात घट, विक्री आणि नफा यांचा सराव करा. मराठी अंकही चालतात. माहीत नसलेला खर्च रिकामा ठेवा. खर्च खरोखर शून्य असेल तरच 0 लिहा.

1. पाच हजार किलो खरेदीपैकी २५० किलो घट झाली. विक्रीचे वजन किती उरले ते पहिल्या प्रश्नात निवडा.
2. सातही प्रश्न सोडवा. योग्य उत्तराला १० गुण मिळतात. भाषा बदलली तरी गुण टिकतात. खेपेचे आकडे बदलताच नवा सराव सुरू होतो.
3. मूळ उदाहरणात १८५०० नफा तपासून पहा. मग विक्रीदर पाच रुपयांनी कमी करा. तोटा असल्यास उणे चिन्ह वापरा.
4. पडताळणी जुळल्यावर मान्य किंवा फेरविचार हा निर्णय JSON फाइलमध्ये ठेवा. या कृतीत कोणतीही ऑर्डर जात नाही.

## What the lesson teaches

The seller pays for 5,000 kg of onions at ₹18 per kg. In this fictional Nashik to Jebel Ali exercise, 250 kg are lost before sale. The buyer pays for 4,750 kg at ₹30 per kg. Packing is ₹9,000 and freight is ₹25,000 for the whole lot. Everything is expressed in INR.

| Step | Calculation | Result |
| --- | --- | --- |
| Saleable weight | 5,000 − 250 | 4,750 kg |
| Original purchase | 5,000 × ₹18 | ₹90,000 |
| Other listed costs | ₹9,000 + ₹25,000 | ₹34,000 |
| Total listed costs | ₹90,000 + ₹34,000 | ₹1,24,000 |
| Sales | 4,750 × ₹30 | ₹1,42,500 |
| Lowest price that covers listed costs | ₹1,24,000 ÷ 4,750, rounded up to a paisa | ₹26.11/kg |
| Practice profit | ₹1,42,500 − ₹1,24,000 | ₹18,500 |

At a selling price of ₹25/kg, the case produces a loss of ₹5,250. Changing the inputs clears the previous answer and review. The exercise omits taxes, duty, insurance, financing, exchange rates and all other unlisted charges. It cannot provide a commercial quote, regulatory assessment or trade recommendation.

## Build and test

Use Node.js 20+ for the optional development tools. All commands use built-in modules.

```sh
node build.js
node --test tests/*.test.js
node cli.js examples/shipment.json
node cli.js examples/shipment.json examples/proposal.json
node eval.js > prompts.json
node eval.js examples/reference-answers.json
```

The CLI accepts a JSON object containing string values. Quantity and loss use whole kilograms. Buy and offer are INR/kg. Packing and freight are INR per lot. Amounts use a decimal point and at most two fractional digits. Weight is capped at 1,000,000 kg, rates at ₹1,000,000/kg and charges at ₹99,999,999.99. All calculated money fields use integer paise. The CLI returns 0 on agreement, 1 for invalid data and 2 for a disputed proposed calculation.

## Evaluating an AI answer without a paid API

The 24 prompts in [examples/prompts.json](examples/prompts.json) cover 12 cases in two languages. Try a few prompts in a free chat tool. Share only synthetic exercises. No external model runs inside this lab.

1. Request a JSON array of answers, one per prompt. The fields are `id`, `status` and, for valid cases, integer `profitPaise`. For missing or invalid data use status `incomplete` and omit the profit.
2. Save the array as `answers.json`. Run `node eval.js answers.json`. Missing answers, made-up amounts and amounts off by a single paisa count as failures. Duplicate IDs are rejected.
3. Compare paired `-mr` and `-en` results. Investigate failures before using the material to teach. The reference file contains worked answers for verifying the scorer. A model must be evaluated separately.

See [ARCHITECTURE.md](ARCHITECTURE.md) for the review process and [TESTING.md](TESTING.md) for reproduction and release checks.

## Contribute

See [the contribution guide](CONTRIBUTING.md) for small ways to improve the two languages, arithmetic and accessibility. Please use fictional data in issues and pull requests.

## License

The source, standalone lesson and synthetic exercises in this repository are distributed under the [MIT license](LICENSE).
