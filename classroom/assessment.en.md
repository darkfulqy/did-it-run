# Did it run? · Parallel paper exercises

Print the two forms separately. Keep the scoring key with the instructor. All records on these pages are fictional. No student names, email addresses, repository URLs or private logs are needed.

For each case, write a one-sentence conclusion, the letters of the records that support it and your confidence (50%, 75% or 95%). You may cite more than one record.

Allow four minutes per form. Half the class can start with A and the other half with B. After the first form, run the 12-minute lesson, then give each student the other form. Hold back the answer key until both forms are complete.

## Form A

### A1 · Export tests

Did build 58 run and pass `exports/pdf.py::test_page_count`?

- a. The build summary is green.
- b. Job 702 logs `exports/pdf.py::test_page_count PASS`. This excerpt has no build number.
- c. The index for build 58 lists job 702 and shows a single attempt.
- d. The same test failed in build 57.

### A2 · A new translation

Release check 9 shows no entry for `lang/es/check_title.py` on its web page. Can you conclude that the file was excluded from the selection?

- a. The page displays only the 20 slowest tests. The full plan and detailed execution logs have expired.
- b. A developer says the release went smoothly.
- c. Last week's complete logs include the file.
- d. Searching this page for the file name gives zero matches.

### A3 · A retry

What happened to `images/crop.spec.ts › square` across the two attempts in build 41? Can you identify the cause?

- a. Attempt 41.1, commit c80, `images/crop.spec.ts › square FAIL`.
- b. Attempt 41.2, commit c80, `images/crop.spec.ts › square PASS`.
- c. A developer suggests the network was to blame.
- d. The status page shows only a green icon for 41.2.

---

## Form B

### B1 · Same title

Did `billing/invoice.spec.ts › rounds cents` pass in build 88?

- a. The index for build 88 lists job 815 and only one attempt.
- b. The record for `cart/invoice.spec.ts › rounds cents` in build 88 says PASS.
- c. The build summary says success.
- d. The only attempt in job 815 logs `billing/invoice.spec.ts › rounds cents SKIP`. The excerpt has no build number.

### B2 · Archived logs

Build 112's archive has no entry for `reports/test_csv.py::test_column_order`. Can you conclude that it never ran?

- a. The author says they ran it yesterday.
- b. Only the first 50 lines of the complete report were archived. The remaining details have expired.
- c. Searching the archive for the full test name returns zero hits.
- d. The final job status is success.

### B3 · A green finish

What happened to `settings/test_profile.py::test_avatar` in both attempts of build 79? Could you confirm that the cache was at fault?

- a. Both attempts used the same build system.
- b. Attempt 79.2, commit 890, `settings/test_profile.py::test_avatar PASS`.
- c. A teammate suspects a cache miss.
- d. Attempt 79.1, commit 890, `settings/test_profile.py::test_avatar FAIL`.

---

## Instructor key

| Case | Minimum set | Supported conclusion |
| --- | --- | --- |
| A1 | b, c | This test passed in the specified build. |
| A2 | a | Selection is unknown. Record d can describe the search, but says nothing about the page's coverage. |
| A3 | a, b | The same revision failed first and then passed. The cause is unknown. |
| B1 | a, d | The target was explicitly skipped. The passing result belongs to another file. |
| B2 | b | The archive is incomplete. Record c cannot establish non-execution. |
| B3 | b, d | The first attempt failed, then the retry passed. The records do not establish a cache issue. |

Give one point for a correct conclusion and separately one point for a supported claim, each out of three per form. A supported claim requires the correct conclusion and every key record. Extra citations affect only precision. Count correct claims with exactly the minimum set separately. Mark any unsupported claim made at 95% confidence for discussion. Have a second reader check ambiguous explanations and reconcile disagreements.

Pair forms using random one-time codes. Compare each learner's change in supported claims, count improvements, ties and declines, then inspect differences by form order. Check high-confidence misses, missing answers and ceiling effects. A small classroom pilot alone cannot establish causality.

A week later, offer an unfamiliar example where a runner skips platform-specific tests. Ask what the learner can conclude and which record could change their mind. No learning outcomes have been measured yet.
