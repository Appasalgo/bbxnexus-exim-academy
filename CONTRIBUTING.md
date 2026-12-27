# Contributing to BBXNEXUS Academy

Samadhan Dargode ([@Appasalgo](https://github.com/Appasalgo)) is the primary maintainer. Use GitHub issues for reproducible, non-sensitive examples. To suggest an improvement, open a pull request against `main`.

- For a calculation issue, include a minimal fictional input and the expected result in paise. Include the formula you used to work it out.
- For a translation change, include the exercise number, current wording and a clearer replacement. Keep numerical values and units consistent across both languages.
- For a layout issue, include the language, browser, screen width and steps to reproduce. Remove any personal information from screenshots.
- Never include credentials, real invoices or customer records in a submission.

Edit the files in `src/`, run `node build.js` and commit the rebuilt `index.html` alongside the source change. Run `node --test tests/*.test.js` and `node eval.js examples/reference-answers.json` before submitting. A change to a fixture should include the arithmetic that justifies its expected result.
