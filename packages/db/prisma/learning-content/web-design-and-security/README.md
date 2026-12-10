# Web Design and Defensive Security

## Source map

Checked syllabus 38 in the synced Google Drive folder `UEL/Đề cương fintech`. It names UEL's Web Development textbook. The syllabus and an earlier copy were visible, but the UEL textbook and the replacement edition were not found in the searched Drive locations. Use Jennifer Niederst Robbins, [Learning Web Design, sixth edition](https://www.oreilly.com/library/view/learning-web-design/9781098137670/) (O'Reilly, 2025), as the primary text. Its [author site](https://learningwebdesign.com/) has companion exercises. The textbook remains optional and no pages are uploaded; [MDN's open curriculum](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core) supplies free reading and current reference material.

| UEL module | Textbook passage and local deliverable |
| --- | --- |
| Internet and Web | Chs. 1–3, especially Ch. 2. Explain URL, DNS, HTTP, distinct browser and server responsibilities, and what a local origin means. Trace a successful page and a missing asset on a local server. |
| Requirements and deployment | Chs. 1–3. Write observable acceptance criteria and a content inventory. Preview the local build; explain how DNS, HTTPS and hosting fit together before optional cloud publication. No account or spending is required. |
| Semantic HTML | Chs. 4–10. Build a local service-directory page with semantic sections, headings, labels, and correctly scoped table headers. Verify keyboard use and safe alternatives to embedding. |
| CSS and responsive layout | Chs. 11–20. Apply the cascade, box sizing and flexible layouts; test readability and overflow at narrow and wide widths. Introduce utility libraries only after the CSS they wrap. |
| JavaScript | Chs. 23–25. Build and test small functions before connecting them to controls; compare a legacy jQuery event handler with a native event listener on a self-owned page. |
| DOM and asynchronous requests | Ch. 24 and MDN's Fetch documentation; Ch. 28 for an XML-based example. Read local catalog data, render it as text, and handle loading, empty, and failed requests. Parse original small XML fixtures using browser APIs where relevant. |
| JSON and legacy AngularJS | Ch. 25 and browser structured-data guidance. Validate local fixtures and separate data from presentation. Read a small historical controller/template example to plan a migration; do not assign new AngularJS deployment. |
| Defensive security and administration | Supplement the textbook with defensive reference sections and local acceptance checks: role boundaries, safe output, dependency inventory, synthetic log interpretation, backup restore, and incident coordination. No exploit construction, reproduction, target discovery, or offensive automation. |

The common project is a bilingual, local campus-services directory with public service hours and fictional data. Learners will build HTML and CSS before adding JavaScript behavior, then load a provided dataset and verify defensive controls on the original application. The advanced admin exercises use synthetic reports and local files, not a deployed service. Each chapter should end with original bilingual self-checks and solutions followed by its own timed review. The release checklist must include real student code tested on changed input and at least one boundary case; this map is not a release.

## Authored so far

The [Internet and Web draft](draft.ts) contains 13 bilingual sessions: roles, URL and DNS, HTTP messages and methods, status codes, origins, connection protection, static versus dynamic responses, relative addresses, media types, request traces, and a local lab. The untimed chapter practice follows the lab. The separate [review bank](internet-review.ts) covers evidence and interpretation with ten non-repeating timed forms. The practical files are served as plain text downloads rather than active HTML on Learn; in the lab they are renamed and run on loopback. The [browser test](../../../../../scripts/web-design-local-workshop.test.ts) checks each locale, CSS and keyboard behavior, the missing-file boundary and the repaired HTML.

The [requirements and deployment section](draft.ts) has 12 bilingual lessons with source and role decisions, observable acceptance criteria, environment boundaries, release inventories, and verification. Its [workshop](design-workshop.ts) rehearses a failed candidate, a corrected candidate and a separate restored baseline. The accompanying CSV records three required route checks, and the [section bank](design-review.ts) supports ten non-repeating timed draws. Both languages use the same local setup and have their own untimed chapter practice.

The [semantic HTML draft](html-foundations.ts) starts with document structure and language, landmarks, headings and lists. Later lessons and the HTML review are not yet authored. The course is not registered in the public catalog.
