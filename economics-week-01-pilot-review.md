# Forma Academy Economics Week 01 pilot review

**Scarcity and survival · 2026-12-19 · Draft for human review**

**Recommendation:** Use the English or Korean lesson for a supervised pilot after educator review. Close the Spanish and Simplified Chinese parity gaps before treating the four versions as equivalent. Student learning remains unmeasured. Defer the whole-site review until the owner has reviewed this report.

## Scope and evidence

Codex reviewed the current local Forma Academy working copy and the previous vNext review. The deployed website and other lessons were outside this pilot. Source fingerprints for the reviewed lesson are `3f7636bc4461b50c0154dc7bf5da1358be132688` (economy-data.js), `d74202ebd94478835efee58babcb3ddcb2e7b4fa` (economy-locales.js), and `6a22d0522141232554fa34a6fcbde3f89a8b281e` (economy.js). These differ from the fingerprints in the [earlier vNext review](/Users/junsoo/Documents/vNext/projects/forma-academy/run-20261219T140631Z-economy-week-01-review/reports/economics-week-01-review.md).

## Website and accessibility

| Check | Result | Evidence and disposition |
| --- | --- | --- |
| Student route and usability | Pass with improvement | Home exposes **Economics**. Week 01 has shareable fragment routes and a visible Lesson → Reader → Practice → Assessment path. English quizzes respond to keyboard submission with a missing-answer prompt and correct-answer feedback. Teacher answers are alongside student sections in the public navigation. For independent practice, label student and teacher workflows clearly and state that self-checks are formative. |
| Mobile layout | Pass in local Chrome sample | Four languages × five views × widths of 320, 390, and 1,280 CSS px gave 60 rendered cases with no page-level horizontal overflow or uncaught JavaScript exceptions. The 320 px visual sample showed the lesson title around mid-screen, after the header and horizontally scrolling week outline. Make the current lesson quicker to reach on phone screens. Physical devices and Safari remain untested. |
| Accessibility | Partial pass | Sampled keyboard interaction opened Materials and source dialogs with Enter, closed them with Escape, and restored focus to their triggers. Section changes focus the lesson heading. The page has a skip link, localized document language, focus styling, tagged English fallback text, labeled controls, and text values accompanying the chart. The source workshop asks students to visually describe a tablet feature. Add an equivalent descriptive observation prompt so students can demonstrate the same skill without relying on vision. Screen-reader behavior, contrast, and zoom beyond the viewport checks remain unverified. Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/) as the follow-up checklist. |
| Links | Local links pass; external reachability partly verified | Eleven distinct local paths returned HTTP 200, including the Week 01 printable packet, student and teacher books, EPUB, source review, and CSV. The Met and USDA sources opened. A direct browse of the exact Smithsonian URL was inconclusive, although the object was verified in its [Smithsonian collection record](https://collections.si.edu/search/detail/edanmdm%3Anmah_1848668?print=yes). The exact Good Mind Society credit path remained unresolved, while the [organization homepage](https://goodmindsociety.org/) was reachable. Recheck both exact paths in the deployed site before calling them broken or cleared. The feedback mail link was outside the HTTP checks. |

Source evidence: [page and skip link](economy.html#L18), [lesson rendering](economy.js#L119), [chart and tabular values](economy.js#L133), [reader and source workshop](economy.js#L245), [assessment](economy.js#L281), [route focus](economy.js#L323), [language and section controls](economy.js#L354), [materials](economy.js#L409), [focus CSS](styles.css#L25), and [mobile CSS](study.css#L122).

## Instructional quality

| Criterion | Finding | Priority |
| --- | --- | --- |
| Accuracy | The Met supports the date, grain identification, and uncertainty of the administrative interpretation. The lesson correctly distinguishes what the record shows from what it cannot establish about household experience or fairness. The economics definitions and constrained examples are sound. The loss leaves 15 of 30 reserve sacks. Adding one reserve sack reduces household food from 65 to 64. The fixed counter activity leaves four in reserve. | Pass |
| Data accuracy | January 2025 USDA U.S. figures imply 2023–24 harvested area −4.17%, yield +1.13%, and output −3.09%. The rates use 2023 denominators and match the rounded English and Korean answer. The comparison uses modern U.S. data and explicitly limits inference about ancient harvests. | Pass |
| Clarity and sequence | Two 60-minute sessions move from inquiry and example to practice and evidence-based explanation. The reader's data exercise appears before the practice page even though the second session lists group work before data. Add a clear session-by-session route and scaffold percentages with one worked example and a brief explanation of bushels and acres. | Medium |
| Alignment | The quiz checks recognition of opportunity cost. The English/Korean marginal-cost item checks a familiar application. The written prompt checks interpretation and evidence, and the teacher view explains what a good response includes. Add a fresh scarcity application, require a short justification, and explicitly assess marginal benefit as well as cost for the narrower California Grade 12 benchmark. The lesson provides partial alignment to 12.1, including 12.1.2. | High |
| Language parity | Spanish and Simplified Chinese render in all five views, but their local core reading and assessments lack the English/Korean localized marginal-cost explanation and check. Their Reader shows a yield chart and two-change prompt, while English/Korean give learners the area, yield, and output table and ask for three changes. The lesson view does not display equivalent explicit objectives in Spanish or Simplified Chinese. Translate these items and have an educator fluent in each language compare prompt, answer, and rubric. | High |
| Offline materials | Updated Week 01 pages in the student PDF, teacher PDF, packet, and EPUB include the revised harvested-area exercise or its answer. The packet also includes the marginal-cost prompt and source workshop. The packet's first and data-workshop pages were rendered and visually sampled. These downloads are English editions. | Pass for sampled content |

Evidence: [Week 01 dataset and lesson](economy-data.js#L1), [translations](economy-locales.js#L1), [renderer's language gates](economy.js#L67), [Met object record](https://www.metmuseum.org/art/collection/search/327384), [USDA January 2025 report, pp. 9–10](https://esmis.nal.usda.gov/sites/default/release-files/k3569432s/nk324887m/qn59s0097/cropan25.pdf#page=9), and [California HSS-PoE.12.1.2](https://www2.cde.ca.gov/cacs/id/web/4687).

## Student learning pilot

The site demonstrates learner activities and feedback. The reviewed implementation keeps drafts on the device and checks a quiz in the browser. There are no student outcome observations in this review. Keep the initial classroom pilot teacher-led and record only the de-identified scores needed for the decision.

Give students a short baseline before instruction and an equivalent exit task with different numbers and a familiar scenario. Use the same scoring rubric at both points. For example, use a limited school-garden water supply on the baseline and a limited emergency food supply on the exit task. In each, give a fixed total and competing needs, change one allocation by one unit, and provide a short distribution record.

| Skill | What earns two points |
| --- | --- |
| Scarcity | Identifies the fixed constraint and explains which competing needs cannot all be met. |
| Opportunity cost | Identifies the best forgone alternative and explains its value in context. |
| Marginal reasoning | Identifies what is gained and lost from one extra unit, using the quantities in the scenario. |
| Evidence interpretation | Identifies one warranted inference and one missing piece of evidence needed to judge fairness. |

Score each item 0 for incorrect or missing, 1 for partial reasoning, and 2 for a correct answer with explanation. Record the participating and scored counts, matched pre/post changes, item-level success, skipped items, and navigation problems. A proposed pilot threshold is at least 75% of scored learners reaching 6/8 on the exit task and a positive median matched gain. Have the educator approve or adjust the threshold before seeing results. Use a fresh scenario a week later if you want evidence of retention. A small classroom pilot can guide revision but does not establish that the lesson alone caused any gains.

## Review and decision record

| Role | Reviewer | Decision |
| --- | --- | --- |
| Technical and content review | Codex | Draft complete. Findings and pilot recommendation recorded. |
| Human education review | Pending assignment | Confirm grade level, alignment, translations, and assessment rubric. |
| Forma Academy owner | Pending | Accept the report, request revisions, or authorize an educator-led pilot. |
| vNext workflow or release approval | No approval recorded | No approval state was written and no deployment was performed. |

Before expanding to the whole website, decide whether to accept this rubric, whether language parity is required before the first pilot, and who will review the learning evidence.
