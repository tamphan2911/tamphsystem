# Textbook-led Learn expansion

## Active Batch Scope

Completion means delivering the five re-audits, Macroeconomics II, the
remaining syllabus backlog, **and all 17 courses below**. Count Econometrics I
once, in place of the previous Econometrics backlog item. Build Econometrics II
as its own course. The established syllabus is a coverage check for the old
backlog only; new courses follow the verified primary text. Finish the current
course before opening the next release. Check Drive first, then use publisher,
author, or open course sources for any gaps. A curriculum map or textbook
selection is not a completed course.

The tables below track the 17 courses, including those already released.
Levels are the requested catalog levels.
Use the primary text's progression to sequence the material. These courses do
not require a separate source syllabus. Do not publish a shell before lessons,
practice, supporting materials, and assessments can be used as a complete course.

## Release order

1. Finish the five [quality re-audits](uel/COURSE-QUALITY-AUDIT.md), including
   the inherited lessons and timed banks. Keep existing progress and attempts.
2. Resume the [previous release backlog](COURSE-REMASTERS.md), including
   Macroeconomics II. The old Econometrics slot becomes Econometrics I; use
   `econometrics` as its course ID. Start Statistics before that slot so
   learners have a first course to take. Build Econometrics II separately.
3. Build the remaining courses in prerequisite order within each group below.
   SQL can precede Large-Scale Data Analytics when the latter needs it.
   Accounting precedes finance valuation and investments. Blockchain precedes
   Cryptocurrency. Machine Learning and Python precede Deep Learning in Finance;
   Quantum Machine Learning in Finance follows the deep learning course and adds
   a short linear-algebra and circuits bridge.

## Statistics, databases, and presentation

| Course | Level | Primary text | Teaching progression |
| --- | --- | --- | --- |
| Statistics | Basic | Diez, Çetinkaya-Rundel, and Barr, [OpenIntro Statistics](https://www.openintro.org/book/os/), 4e | [Live](https://learn.tamph.com/courses/statistics): Chapters 1–8, eight section reviews, separate midterm and final, synthesis, and two workshop downloads. See the [release and audit](statistics/README.md) for the public checks and local signed-in rehearsal. Distinct from the Weka workflow in Foundations of Data Analysis. The publisher's draft Vietnamese translations of chapters 1–6 are optional references. |
| SQL | Intermediate | Anthony DeBarros, [Practical SQL](https://nostarch.com/practical-sql-2nd-edition/), 2e | [Private draft and release plan](sql/README.md): PostgreSQL setup, grain, filtering, deterministic sorting, a runnable lab and timed review. Continue with data types, joins and keys, aggregation, dates and NULLs, subqueries and CTEs, window functions, constraints and indexing. Require executable queries against synthetic databases with duplicate and missing-row cases. |
| Data Visualization | Intermediate | Claus O. Wilke, [Fundamentals of Data Visualization](https://clauswilke.com/dataviz/) | Encodings and scales, comparisons, distributions and uncertainty, relationships, time series, and multiple panels. Students revise misleading charts and explain what the corrected version supports. Include accessible labels and a downloadable dataset. |
| Econometrics I | Intermediate | Jeffrey M. Wooldridge, [Introductory Econometrics: A Modern Approach](https://www.cengage.com/c/introductory-econometrics-a-modern-approach-8e-wooldridge/9780357900161), 8e; Hanck et al., [Introduction to Econometrics with R](https://www.econometrics-with-r.org/) for open lab readings | Start with cross-sectional OLS, then multiple regression, inference, indicators and interactions, heteroskedasticity, and specification. Include basic logit/probit and a time-series and panel bridge from the earlier outline; reserve deeper identification, time-series and panel work for II. Build and interpret models in R. Map the R companion by topic, not by Wooldridge chapter number; required labs must not depend on the paid text. |
| Econometrics II | Advanced | Scott Cunningham, [Causal Inference: The Remix](https://yalebooks.yale.edu/book/9780300272444/causal-inference/), 2e ([author's web edition](https://mixtape.scunning.com/)); Wooldridge for time-series and nonlinear-model supplements | Estimands and research design, unconfoundedness, IV, regression discontinuity, panel designs, difference-in-differences and event studies, synthetic control. Add applied time-series inference separately; do not attribute it to Cunningham. Require replication, diagnostics, and a defensible account of what the evidence does not identify. Check exact anchors when assigning the author's work-in-progress web edition. |

## Machine learning and generative AI

| Course | Level | Primary text | Teaching progression |
| --- | --- | --- | --- |
| Introduction to Generative AI | Intermediate | Jay Alammar and Maarten Grootendorst, [Hands-On Large Language Models](https://www.oreilly.com/library/view/hands-on-large-language/9781098150952/); David Foster for image and diffusion concepts | Generative vs. predictive tasks, tokens and embeddings, transformers, prompting and structured output, retrieval with citations, evaluation and privacy. Include a short image-generation comparison. Use small public models or fixed responses for reproducible labs; do not require a paid API or private data. |
| Deep Learning in Finance | Advanced | Sofien Kaabar, [Deep Learning for Finance](https://www.oreilly.com/library/view/deep-learning-for/9781098148386/) | Build tabular and sequence models from benchmark to validation and test. Teach rolling evaluation, look-ahead and survivorship bias, transaction costs, and sensitivity to periods. Include a reproducible CPU lab and report when a simpler baseline wins. |
| Quantum Machine Learning in Finance | Advanced | Maria Schuld and Francesco Petruccione, [Machine Learning with Quantum Computers](https://link.springer.com/book/10.1007/978-3-030-83098-4) | States, measurement and circuits, classical data encoding, quantum kernels, variational models, and noisy simulation. Use a small finance task with matched classical baselines, resource accounting, and seed sensitivity. Treat it as an experimental methods course; a result on a simulator does not establish quantum advantage. |

## Distributed ledgers and digital assets

| Course | Level | Primary text | Teaching progression |
| --- | --- | --- | --- |
| Blockchain | Intermediate | Imran Bashir, [Mastering Blockchain](https://www.packtpub.com/en-gb/product/mastering-blockchain-fourth-edition-9781803241067), 4e | Hashes and signatures, replicated ledgers, consensus and finality, permissioned vs. public designs, smart-contract behavior, governance, and when a conventional database is preferable. Use local demonstrations and defensive design checks. |
| Cryptocurrency | Intermediate | Arvind Narayanan et al., [Bitcoin and Cryptocurrency Technologies](https://bitcoinbook.cs.princeton.edu/) | Transactions, issuance and incentives, wallets and custody, exchanges, stablecoins, liquidity, and consumer risk. Supplement the older text with dated primary sources for recent assets, market structures and Vietnam's regulatory context. No real funds required. |

## Accounting, households, taxation, and investment

| Course | Level | Primary text | Teaching progression |
| --- | --- | --- | --- |
| Principles of Accounting | Basic | Franklin, Graybeal, and Cooper, [Principles of Accounting, Volume 1: Financial Accounting](https://openstax.org/details/books/principles-financial-accounting) | Accounting equation, transactions, journal entries and ledgers, trial balance, adjustments, closing, and linked financial statements. Use original Vietnamese examples; label differences from the textbook's reporting context. |
| Personal Finance | Intermediate | Rachel S. Siegel and Carol Yacht, [Personal Finance](https://open.umn.edu/opentextbooks/textbooks/personal-finance) | Household cash flow and net worth, emergency savings, debt, insurance, long-term goals and investment tradeoffs. Use VND, dated local examples, and scenario budgets; do not import U.S.-specific products or tax rules. |
| Taxation in Vietnam | Intermediate | Lê Quang Cường (ed.), [Giáo trình Thuế 1](https://shop.ueh.edu.vn/ueh-book/san-pham/giao-trinh-thue-1/) for teaching structure; [PwC Vietnam's tax guide](https://www.pwc.com/vn/en/publications/news-brief/260820-guide-to-key-tax-regulations-in-vietnam.html) for orientation | Tax administration and e-invoices, VAT, corporate and personal income taxes, excise and trade taxes, then a reconciliation case. Validate every rule against the [official Vietnamese legal text](https://vanban.chinhphu.vn/) and implementing guidance, with effective dates and transition rules explicit. Never treat older book examples or an English summary as current law. |
| Corporate Finance | Intermediate | Ross, Westerfield, and Jordan, [Fundamentals of Corporate Finance](https://www.mheducation.com/highered/product/Fundamentals-of-Corporate-Finance-Ross.html) | Cash flow and time value, project valuation, risk and cost of capital, funding and capital structure, payout, and working capital. Capstone: defend a firm's project and funding recommendation from a scenario model. |
| Securities Analysis | Intermediate | Jerald E. Pinto, [Equity Asset Valuation](https://www.wiley.com/en-us/equity-asset-valuation-4th-edition-p-9781119628101), 4e, with [Fixed Income Analysis](https://www.wiley.com/en-us/fixed-income-analysis-5th-edition-p-9781119850564) for bonds | Read an issuer's disclosures, normalize earnings, value equity using cash flows and comparables, compare bond yields and duration, and write a single-security memo with sensitivity and risks. Use public issuer filings and align data as of the valuation date. |
| Financial Investment | Advanced | Bodie, Kane, and Marcus, [Investments](https://www.mheducation.com/highered/product/investments-bodie.html); pin the edition before assigning pages | Portfolio objectives and constraints, allocation and diversification, factor exposures, performance attribution, rebalancing and costs, benchmark comparison. Unlike Securities Analysis, the final decision is at portfolio level. |
| Derivatives Analysis | Advanced | John C. Hull, [Options, Futures, and Other Derivatives](https://www.pearson.com/en-gb/subject-catalog/p/options-futures-and-other-derivatives-global-edition/P200000004519), 11e | Forwards and futures, hedging and swaps, no-arbitrage bounds and parity, binomial and Black-Scholes-Merton pricing, Greeks, and hedge performance. Give learners contract units, signs and cash-flow dates, and check pricing and hedging with model limits. |

## Drive findings

- Verified in `UEL/Ebook`: DeBarros's **first edition** (assign the publisher's
  second edition separately), Wilke's 2019 first edition, Foster's first
  edition, Ross et al.'s **tenth Canadian edition**, the Bodie/Kane/Marcus
  Investments PDF (verify the title-page edition before using page numbers),
  *Blockchain Revolution*, and Antony Lewis's *The Basics of Bitcoins and
  Blockchains*. The latter two are supplementary to Bashir and Narayanan.
- `UEL/Tax/Tax document/Vietnam_Taxation_Course_Materials` has legislation
  PDFs, older and newer rule sets, and the Acclime guide. Confirm the official
  source and applicability before using any file. The UEH textbook listing
  is verified online; a local copy has not been confirmed.
- The other main texts above are verified online candidates. No claim is
  made that they were found in Drive. A follow-up title search in accessible
  Drive and the synced `UEL/Ebook` folder did not confirm copies of OpenIntro,
  Wooldridge, or Cunningham. Verify title page, edition, chapter and access
  terms before assigning any Drive copy. Publish original worksheets or
  authorized readings; a PDF being in Drive does not establish redistribution
  rights.

## Release gate

Follow the [theory-before-application standard](README.md#theory-before-application)
for all 17 courses. Definitions, mechanisms, characteristics, tradeoffs and
limitations come before the applied case. Record which textbook passage
helps learners understand each foundation and verify both language paths.

Apply the teaching-quality checklist from the audit. For each course, read
the actual student path in both languages, reproduce each worked result, and
test independent practice and banks for transfer to a new context. Use original
datasets or resources the lesson actually asks students to use. For coding
courses, test submitted code on varied inputs; no calculator-only substitutes.
Keep third-party login and package requirements explicit. Push a completed
course to `main`, then verify the deployment, catalog, lesson routing and
download links before marking it live.
