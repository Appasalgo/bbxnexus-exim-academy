# Release checks

Run `node --test tests/*.test.js` from the project root. The 24 checks include 2,000 deterministic price-boundary examples, corrupt proposals, absent charges, stale inputs, offline packaging, and reference answers to the bilingual exercise set. The seed is fixed to make failures reproducible. The reference answers are hand-specified and checked against both implementations.

A separate simulated DOM test passed 67 assertions for language toggling, scoring, correction, changes to freight and price, Marathi numerals, review invalidation and the JSON payloads for both decisions. It captured generated blobs in memory. It did not measure physical touch targets or the browser download dialog.

## Checks still needed before calling the layout device-tested

- Load index.html in a browser with its network off. Check Marathi and English at 320, 390, 768 and 1360 CSS pixels. Inspect text clipping, contrast, keyboard focus and horizontal overflow.
- Enter the seven answers in the README. Confirm a score of 70, then switch languages. Change a shipment field and confirm the score and any approval reset.
- Enter a blank freight charge, an explicit zero and a loss equal to the purchased quantity. Only the explicit zero can produce a calculation.
- Check a loss using the minus sign on an actual phone. Download both decisions, then inspect the two local JSON files. No live purchase or shipment can occur.
