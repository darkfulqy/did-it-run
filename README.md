# Did it run?

[Start the lesson](https://darkfulqy.github.io/did-it-run/) · [中文版](https://darkfulqy.github.io/did-it-run/#zh) · [English worksheet](classroom/assessment.en.md) · [教师测评](classroom/assessment.zh-CN.md)

Five green jobs. One new test. Can you show a reviewer that it actually ran?

This 12-minute lesson is for students making their first pull requests. You play the reviewer. Choose the conclusion you can defend, cite the smallest set of records you need and decide how confident you are. The feedback explains what each record establishes.

## Try the first case

1. Open the lesson. Look at the target's file extension.
2. Compare the search result with the rule that produced all five file lists. Would you trust the search alone if part of the log had expired?
3. Make your claim and check the evidence. The next case asks you to connect a specific result to the correct run.

Two cases come from [a public change in tscircuit/cli](https://github.com/tscircuit/cli/pull/6113). Three fictional cases introduce a truncated archive, duplicate test titles and a retry. The workshop at the end lets you change a file filter. It shows the missing files and false inclusions for seven synthetic paths.

| What the report counts | Why it matters |
| --- | --- |
| Correct answers | Did you reach the right conclusion? |
| Supported claims | Did you also include every necessary record? |
| Exact evidence sets | Could you remove a citation without weakening your claim? |
| New cases supported | Can you apply this reasoning to the three unfamiliar cases? |

Only the first submitted answer per case is scored in a round. Confidence is a prompt for reflection. The workshop is unscored and repeatable.

## Use it offline

Download [index.html](https://raw.githubusercontent.com/darkfulqy/did-it-run/main/index.html) and open the saved file in a modern browser with JavaScript enabled. There is no build step, account or installation. The whole app is in this file. It uses system fonts, keeps answers in memory and clears them on reload. No answers are sent out. Source links open external sites only when clicked.

Use **Teacher guide & sources** to print a blank worksheet before completing the lesson, or to print the report afterwards. For a pilot, use the two separate paper forms linked above in opposite orders. They include an instructor key. This project has no measured student outcomes yet.

## Evidence behind the first two cases

| Stage | What to inspect |
| --- | --- |
| Before the rename | [Run 51914893381](https://github.com/tscircuit/cli/actions/runs/51914893381) and the [plan generator at 6ea7567](https://github.com/tscircuit/cli/blob/6ea7567c173c6000b02b4ab96761a00442b0e111/scripts/generate-test-plan.ts). The reconstructed lists contained 353 files and excluded the target. |
| After the rename | [Job 160518427361](https://github.com/tscircuit/cli/actions/runs/51918034781/job/160518427361) recorded the exact file and passing test title. The plan contained 354 files. |

The [public evidence index](https://github.com/darkfulqy/proof-of-run/blob/d495e0a60a42b0908ad978cb9fd7935b2ca8c920/examples/sources.json) preserves the job IDs, checkout and head tree identities, counts and relevant lines if the live logs expire. The records in this lesson are condensed. The workshop illustrates one selection rule, independent of the full upstream scheduler.

## For contributors

The page contains the rubric, bilingual case data and interface in three inline scripts. To check the data and rubric with Node.js 20 or later, run `node --test tests/lesson.test.mjs`. No package install is needed. The checks enumerate 900 answer combinations and cover invalid inputs, reporting and all four file filters. Browser layout and printing need separate review.

## 中文使用说明

在 [中文版](https://darkfulqy.github.io/did-it-run/#zh) 里扮演代码评审人，先选证据，再判断某条测试是否真的执行。前两题来自公开项目，后三题为虚构练习。最后切换四条筛选规则，观察漏选和误选。

下载单个 `index.html` 即可离线使用。切换语言保留当前作答，刷新页面清空进度。教师可以打印空白练习或完成后的报告。另附[两份独立测评和评分建议](classroom/assessment.zh-CN.md)，尚未开展真人教学评估。

## License

Original code and teaching materials are available under [Apache-2.0](LICENSE). The attribution and MIT notice for the public case excerpts are in [NOTICE](NOTICE) and the HTML source.
