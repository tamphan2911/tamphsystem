# Econometrics I

The versioned Learn setup provisions and publishes this course at `econometrics` after checking the stored session sequence and assessment banks. The separate advanced course will be Econometrics II.

Primary text: Jeffrey M. Wooldridge, [*Introductory Econometrics: A Modern Approach*, 8e](https://www.cengage.com/c/introductory-econometrics-a-modern-approach-8e-wooldridge/9780357900161), Cengage, 2025. The publisher provides the detailed contents and a Chapter 1 preview. The synced `UEL/Ebook` search did not locate this edition or the UEL 2017 textbook named by syllabus 37. The open reading and lab companion is [Hanck et al., *Introduction to Econometrics with R*](https://www.econometrics-with-r.org/). Assigned topics and R labs must remain usable without purchasing Wooldridge. No book pages or copied exercises are hosted.

## Chapter map

Syllabus 37, pp. 4–8, confirms that most of the course concerns cross-sectional regression, with shorter time-series and panel sections. Follow Wooldridge's order, then cover introductory binary outcomes as a separate extension. Use the appendix for statistical review on entry and where the relevant method first uses it.

| LMS section | Wooldridge | Theory before application |
| --- | --- | --- |
| Economic questions and data | Ch. 1; Math Refreshers B–C | Empirical questions, observation units, data structures, association and causal claims. Review covariance, correlation, sampling and common reference distributions; distinguish two independent samples from paired observations. |
| Simple regression | Ch. 2 | Population equation versus fitted line, disturbance versus residual, OLS criterion, slope, goodness of fit, conditional mean and variance assumptions. Build the result in R and check changes in outcome units. |
| Multiple regression | Ch. 3 | Partial slope, variation after accounting for other predictors, omitted-variable bias and collinearity. Interpret model comparisons on an identical sample. |
| Inference for regression | Chs. 4–5 | Sampling uncertainty, standard errors, t and joint F/Wald tests, confidence intervals and large-sample reasoning. Separate individual and joint claims. |
| Functional form and qualitative information | Chs. 6–7 | Levels and logs, fitted values, indicators, reference groups and interactions. Show what controls the slope and what changes the intercept. |
| Variance and specification | Chs. 8–9 | Heteroskedasticity, conventional versus robust uncertainty, exogeneity, specification testing and RESET's limitations. Do not treat a residual plot as proof of a causal model. |
| Time series | Chs. 10–12 | Time order, lag alignment, trends and stationarity, serial correlation and inference. Keep the advanced causal and forecasting treatment for later study. |
| Panel data | Chs. 13–14 | Distinguish pooled cross sections from a panel; compare within and between variation, fixed effects and the extra assumption of random effects. |
| Binary outcomes | Selected topics in Ch. 17 | Linear probability, logit and probit, probability contrasts and limits. Do not teach the full sample-selection chapter in Econometrics I. |

For each section author standalone bilingual theory lessons, then a lab with tested code, then self-checks and problems aligned to the assigned chapter. Where a publisher section lists Problems or Computer Exercises, assign by topic and use independent original variants for the LMS. The timed assessment pool is separate. This map is a coverage contract, not a release.

## Teaching and release checks

Each of the nine R labs now has a separate English and Vietnamese answer
script beneath its collapsed solution. It runs against the matching
localized starter in the same folder, using base R and the lesson's own
data. All 18 answer files ran. The populated rollout kept the original
prompts, practice resources, quiz positions, questions, and saved work.

- [Economic data and prerequisite statistics](economic-data.ts) now separate study design and identifiers from definitions of center, spread, sampling variation, and statistical comparisons. Seven original self-checks follow the R lab; the lab verifies changed output, duplicate firm-year keys and missing identifiers. A separate [timed bank](economic-data-review.ts) covers data structure, measurement, study design and choice of comparison.
- [Simple regression](simple-regression.ts) has five theory readings before its RStudio lab, five chapter self-checks, an open exercise reference, and a separate [timed bank](regression-review.ts). The learner code compares the OLS formula with `lm()`, verifies fitted values and residuals after changing units, and rejects unsupported edge cases. The bank passed ten non-repeating bilingual attempts.
- [Multiple regression](multiple-regression.ts) has five readings and five ungraded checks. The lab keeps both models on the same rows, verifies the partial slope using residuals and direct OLS, checks what happens when a missing staff count is resolved, and rejects perfect collinearity. A separate [timed bank](multiple-regression-review.ts) tests common-sample comparison, sign of omitted-variable bias, uncertainty, and fit.
- [Regression inference](regression-inference.ts) separates single-coefficient tests and intervals, coefficient contrasts, nested F tests, and large-sample Wald inference. The two local R scripts reproduce the nested F formula with base R, then recompute the test after an observation becomes incomplete. Five ungraded exercises precede the separate [timed bank](inference-review.ts).
- [Functional forms and qualitative information](functional-forms.ts) covers level and log units, retransformation, reference groups, and conditional comparisons before the R lab. The lab tests releveling without changing predictions, exact finite-change contrasts, and boundaries involving zero outputs or insufficient variation within a group. The separate [timed bank](functional-forms-review.ts) tests the model's scale and the comparison, not recall of the lab's values.
- [Variance and model diagnostics](regression-diagnostics.ts) covers the conditional mean versus variance, HC1, exogeneity, RESET, and the distinct roles of normality and collinearity. The bilingual lab varies error spread and curvature separately and checks a changed curvature and a rank boundary. Five self-checks and a separate [timed bank](diagnostics-review.ts) assess how to choose and interpret a diagnostic.
- [Time-series regression](time-series.ts) separates calendar alignment, the lagged regression model, stationarity, spurious fits, and serial dependence before the lab. The bilingual R scripts verify a gap in the monthly data, the December–January boundary, and the consequence of comparing genuinely adjacent residuals. Five chapter exercises are separate from the [timed bank](time-series-review.ts).
- [Panel data](panel-data.ts) covers panel keys, pooled and between comparisons, within estimation, year shocks, the random-effects assumption, and clustered uncertainty. Its lab verifies equivalent one-way coefficient calculations, an unbalanced panel, and predictors absorbed by entity or time effects. Five chapter exercises are separate from the [timed bank](panel-data-review.ts).
- [Binary outcomes](binary-outcomes.ts) covers event coding, linear probability models, logit and probit, predicted probability contrasts, and extrapolation. The bilingual R scripts fit all three models on the same fictional observations and compare valid and unsupported profiles. Five ungraded questions are separate from the [timed bank](binary-outcomes-review.ts).
- The [capstone](capstone.ts) uses a verified original branch-year dataset and an instructor rubric. It integrates common-sample regression, a chronological forecast check and an interpretable binary probability comparison.
- The [midterm and final](exams.ts) use original bilingual cases and matching evidence separate from the chapter reviews. The 48-minute midterm draws 18 questions across the first six chapters. The 72-minute final draws 27 questions across all nine chapters. Earlier material is revisited with different decision prompts and a different matching direction. Tests score and verify ten non-repeating draws for each assessment.
- The populated local rehearsal publishes 82 sessions including nine chapter reviews, the midterm, final and capstone. It rejects an unmanaged course with the same ID, detects a changed session order, and preserves enrollment, completed reading, a frozen exam and an instructor edit on rerun.
- Release `6bfda033` passed Railway deployment. The public Learn course renders its curriculum, book links, midterm, final and capstone in both languages, and all 20 R downloads return HTTP 200. Protected sessions redirect visitors to sign-in; authenticated production attempts and capstone submissions were not run.
