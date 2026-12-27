# An offline workflow for reviewing proposed answers

A learner should be able to check an AI response without sending a second prompt. The active implementation is deterministic. An optional external model can supply proposed answers. It has no execution rights. The workflow can also run entirely without a model.

| Stage | Component | Enforced behavior |
| --- | --- | --- |
| Prepare | `plan` in `src/engine.js` | Select six fields, normalize units, reject missing costs or invalid quantities, freeze the case. |
| Calculate | `calculate` | Use integer paise for purchase, lot charges, sale, profit and the minimum whole-paisa price. |
| Propose | `cli.js`, the answer field or the bilingual prompt set | Accept a proposed numerical result from a person or an optional model. Never evaluate code supplied with an answer. |
| Verify | `verify` | Recompute with BigInt from the decimal source strings. Check profit by distributing the purchase and loss terms, and independently compute the ceiling price. |
| Review | `review` and `eval.js` | Show the outcome and price gap. For a batch, compare each response to the verified expected result. Missing or invented values fail. |
| Human decision | `receipt` + `save` | Recheck the input revision and chosen answer. Only an explicit keep or revise action requests a local JSON download. |

The user can change the offer or freight and rerun the exercise. On any change the app discards the previous score, verification and pending decision. Rechecking arithmetic does not validate real-world rates or authorize a shipment. Both arithmetic paths share the same business assumptions.

## Local data boundary

The HTML is built from the four local files in `src/`. No remote resource, account, API, telemetry, model, database or order API is used. Refreshing the document clears in-memory answers. Downloaded receipts include numerical inputs, outputs, exclusions and the human decision. Anyone with the local file can read it. The receipt is an editable teaching aid and carries no proof of identity.

## Next development step

Compare the same 12 exercises in both languages using externally supplied answers. Record the model and date outside the prompt data. Count correct amounts, missing-input failures and disagreement between languages separately. Add a failing regression test before changing an explanation. A human editor reviews the Marathi wording and worked solutions before publishing a lesson.
