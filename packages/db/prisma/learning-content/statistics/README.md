# Statistics

Course ID: `statistics`. Level: Basic. This is an unpublished draft, not a
catalog entry. A spreadsheet is useful for checking the original activities;
no coding, paid account, or syllabus is required. The course explains
statistical reasoning before formulas and uses quantitative exercises only
when they strengthen interpretation.

## Primary Text

David M. Diez, Mine Çetinkaya-Rundel, and Christopher D. Barr,
[*OpenIntro Statistics*, 4th ed.](https://www.openintro.org/book/os/)
(2019; the assigned accessible PDF was updated October 21, 2022). The
[publisher's accessible PDF](https://www.openintro.org/go/?id=os4_for_screen_reader_orig)
matches the page numbers used here. Chapters 1–6 have optional publisher-hosted
draft Vietnamese translations; course explanations and exercises are original
in both languages. No textbook pages or restricted instructor solutions are
hosted. A title and author search in the synced UEL Drive found an applied
statistics syllabus and related R/time-series books, but no copy of this text.
The supplied expansion request does not require following the syllabus.

| OpenIntro 4e | LMS Foundations | Planned independent evidence |
| --- | --- | --- |
| Ch. 1, p. 9 | Observation, variables, sample frame, selection bias, sampling designs, assignment and scope of inference | Audit the booking export, explain denominators and separate an association from a causal claim |
| Ch. 2, p. 43 | Shape, center, spread, robust summaries, scatterplots and categorical rates; short preview of randomization | Compare channel summaries and explain what a change in one outlier or denominator does |
| Ch. 3, p. 89 | Events and probability, conditional probability and independence, sampling without replacement, random variables and expectation | Complete a probability table, check a base-rate reversal, interpret expected value |
| Ch. 4, p. 147 | Normal and binomial models; geometric, negative binomial and Poisson as distinct extensions | Choose a model by its outcome and assumptions, then compare it with a simulation or exact calculation |
| Ch. 5, p. 188 | Sampling variability, standard error, confidence intervals and hypothesis tests | Compare repeated samples and explain confidence and p-values without common misinterpretations |
| Ch. 6, p. 231 | One and two proportions; chi-square fit and independence | Build the correct 2×2 denominators, check cell conditions and explain effect size |
| Ch. 7, p. 280 | One mean, paired differences, independent means, power and the logic of ANOVA | Select a mean comparison from study design, check assumptions and explain uncertainty |
| Ch. 8, p. 340 | Correlation, residuals, least squares and inference, leverage and extrapolation | Critique a fitted line and defend a bounded prediction using diagnostics |
| Ch. 9, p. 380 | Optional bridge to adjusted associations and binary outcomes; not a required advanced modelling unit | Contrast an unadjusted association with an adjusted conclusion without claiming a causal effect |

## Opening Units

The first unit contains six standalone bilingual readings, an independently
checked no-code workshop, six separate untimed practice questions with
collapsed explanations, and a distinct timed review. Chapter 1's case study
is an optional preview. §§1.2–1.4 determine the taught order. The references
identify chapter subsections, guided checks and selected original book
exercises; the site supplies the explanations in both languages.

The original CSV contains 14 service rows that represent nine booking IDs.
The worksheet keeps the observed zero wait and identifies two missing waits
and one missing closure. It tests the scope of the descriptive comparison
without asking students to claim a causal effect. The timed bank contains
151 questions assembled from separate decisions and matching cards, and
supports ten non-repeating draws of ten questions each. The targeted test
recalculates the CSV results, checks the two learner languages, and runs
assessment rotation and scoring without exposing answer definitions.

The second unit follows Chapter 2 from the scatterplot and numerical
distributions to categorical comparisons and the randomization preview.
Six standalone readings and six ungraded questions cover graph choices,
the difference between mean and median, spread, and conditional denominators.
The original service-time worksheet differentiates 5/6 within one channel
from 5/9 among all cases achieving the target. The unusual wait reverses the
mean ranking without reversing the median ranking. The separate timed bank
has 115 questions and supports ten non-repeating draws.

Both workshop CSVs are kept in the draft source folder. Move them to
`apps/web/public/course-materials/practice/statistics/` and verify the
download routes when preparing the complete release.

No database setup hook or public catalog entry is registered. Before release,
finish and audit Chapters 3–8, prepare a separate midterm and cumulative
final with original evidence, validate the synthesis, and run setup and an
authenticated learner rehearsal before pushing the publication hook.
