# Learn research selection, 2026-12-17

Snapshot before review: dc948435. This is a selection of research designs, not a claim of originality or an assurance of publication. Archive means **do not recommend or serve as an active study**. Preserve IDs, student drafts and historical source material. The 120 reference papers and seven standalone skills exercises are not independent thesis designs.

## Screening

For each candidate inspect the question, actual unit and dated support, competing explanation and an empirical test that can defeat the proposed contribution. A new dataset, another country, algorithm or dashboard alone is insufficient. Counts below refer to the *prior* packaged data, not independent units. Zero can mean an external source without attached records. Profiles use the library's date fields when recognized. Unit counts, dates, source compatibility and test-set independence matter more than rows.

Listed issuers must start with a dated HOSE **and** HNX listing frame over at least ten years including exits, changes of ticker and delisting spells. Report every exclusion against that denominator. None of the current firm extracts documents it. Bank studies target the commercial banking system, not exchange listings: require long multi-bank panels, an explicit second measurement source and no splicing. Cross-country studies require at least 15 observed years per economy, a large multi-region population, a Vietnamese series, no aggregates and no interpolation across gaps. Require a literature contrast, replication code, a falsification and a separate expected contribution. Re-screen after material changes in coverage or prior art.

## Evidence trail

The university publication summary (Tổng hợp công bố) supplied leads, not data or proof of novelty. Each retained guide distinguishes a primary reference, supporting comparison, and prior work limiting the claim. These are targeted literature checks, not a systematic review. Four survived the second screen. They are candidates for advanced research, not finished journal papers. Do not treat small changes in scores as evidence of new effects.

To reconstruct the three country panels, use the indicator codes listed in each guide with the World Bank Data360 annual WDI files. Restrict 2000–2024 to individual economies (exclude aggregate region code NA in the World Bank country list). Inner join indicators by economy code and year, convert dollar amounts to millions (six decimals), retain other variables to seven decimals and require 15 complete years. Gaps are not interpolated. Each model checks consecutive periods separately. Revisions to WDI can change a fresh extraction; use the supplied CSV for exact replication. The bank panels are source-specific, not a common list of all Vietnamese banks.

## Original inventory

ID | Field / research slug | Rows | Recognized dates | Decision | Binding reason
---|---|---:|---|---|---
1 | fintech/credit-card-default-calibration | 125 | check source | Archive | A default classifier on grouped card records cannot establish calibration under borrower drift.
2 | fintech/mortgage-delinquency-transition | 0 | check source | Archive | Loan histories unavailable; an origination template cannot identify first delinquency.
3 | fintech/mortgage-prepayment-survival | 0 | check source | Archive | No risk-set data to separate refinancing from delinquency exits.
4 | fintech/mortgage-denial-audit | 112 | 2021 to 2024 | Archive | Aggregated denial cells cannot condition on individual underwriting eligibility.
5 | fintech/sba-chargeoff-vintage | 160 | 2010 to 2019 | Archive | Too few comparable guarantee cohorts to distinguish loss severity and policy selection.
6 | fintech/bank-failure-early-warning | 128 | 2007 to 2022 | Archive | Failure counts grouped into sparse years obscure institution-level exposure.
7 | fintech/vietnam-bank-deposit-growth | 38 | check source | Archive | A short deposit backtest cannot distinguish funding supply from bank demand.
8 | fintech/loan-loss-provisioning-forecast | 650 | 2002 to 2022 | Archive | Provision timing is not observed quarterly as proposed; reserve stocks are not provisions.
9 | business/upi-capacity-forecast | 0 | check source | Archive | No sustained rail-level load history or measured capacity constraint.
10 | business/vietnam-remittance-price-risk | 0 | check source | Archive | No corridor quotes matched by transfer size, provider and timestamp.
11 | business/pix-municipal-adoption-clusters | 0 | check source | Archive | Pix segmentation alone lacks a test of why trajectories persist.
12 | business/pix-dispute-burden | 0 | check source | Archive | No historical revisions or complaint denominator to validate the nowcast.
13 | business/open-banking-api-reliability | 0 | check source | Archive | Service changes lack an outage log to validate detection.
14 | business/financial-complaint-response | 0 | check source | Archive | Response delays could reflect complaint mix; no resolution panel.
15 | business/europe-payment-fraud-hotspots | 0 | check source | Archive | Incompatible fraud reporting regimes and no harmonized exposure series.
16 | fintech/vietnam-bank-statement-extraction | 3 | check source | Archive | Three lines cannot test transfer across bank statement layouts.
17 | fintech/vietnam-disclosure-risk-taxonomy | 153 | 2023 to 2024 | Archive | Risk keyword hits on selected pages give no recall denominator.
18 | fintech/risk-factor-section-change | 54 | 2020 to 2025 | Archive | No multi-cycle history of revised boilerplate labels.
19 | fintech/filing-tone-earnings-persistence | 6 | 2020 to 2025 | Archive | Six texts cannot identify earnings persistence independent of issuer.
20 | fintech/climate-disclosure-evidence | 144 | 2023 to 2024 | Archive | Page selection on positive cues biases climate disclosure coverage.
21 | fintech/accounting-misstatement-triage | 52 | 2015-01-25 to 2025-12-31 | Archive | Misstatement cases lack a representative at-risk population.
22 | fintech/auditable-financial-qa | 56 | 2015-01-25 to 2025-12-31 | Archive | Arithmetic extraction benchmark lacks held-out table families.
23 | fintech/cash-flow-forecast-operating | 226 | 2015-01-25 to 2025-12-31 | Archive | Accrual exercise omits most exchange constituents and publication lags.
24 | fintech/hnx-liquidity-warning | 1000 | 2025-01-10 to 2025-12-26 | Archive | One trading year for twenty names misses exits and illiquid spells.
25 | fintech/vietnam-equity-comovement | 1000 | 2025-01-10 to 2025-12-26 | Archive | Same short basket; clustering co-movement is not a mechanism.
26 | fintech/yield-curve-forecast | 324 | 1999-01-29 to 2025-12-31 | Archive | Curve prediction lacks a monetary regime transfer test.
27 | fintech/vietnam-bond-auction-fill | 3 | check source | Archive | No linked auction-by-round participation and allotment data.
28 | fintech/equity-factor-risk-regimes | 324 | 1999-01 to 2025-12 | Archive | Factor-state labels have no independently observed economic target.
29 | fintech/fund-overlap-topology | 20 | check source | Archive | A holdings snapshot cannot measure concentration changes.
30 | fintech/usd-vnd-tail-moves | 252 | 2005-01 to 2025-12 | Archive | Tail estimator alone is not a test of an FX transmission mechanism.
31 | fintech/bitcoin-volatility-forecast | 0 | check source | Archive | No historical token eligibility and intraday archive bundled.
32 | fintech/stablecoin-peg-recovery | 1076 | 2023-03-05T00:00 to 2023-03-27T21:00 | Archive | One depeg episode is not independent recovery evidence.
33 | fintech/cross-venue-dislocations | 161 | 2024-01-09T00:00 to 2024-01-09T04:58 | Archive | Prices not matched to executable depth and settlement latency.
34 | fintech/perpetual-basis-stress | 744 | 2024-01-01T00:00 to 2024-01-31T23:00 | Archive | A month of basis data cannot distinguish regime and exchange effects.
35 | fintech/bitcoin-network-fee-pressure | 731 | 2023-01-01T00:00 to 2024-12-31T00:00 | Archive | Short fee history misses repeated congestion regimes.
36 | fintech/defi-liquidity-drawdown | 1055 | 2024-06-01T00:00 to 2024-10-31T00:00 | Archive | Seven protocols over five months cannot separate price from withdrawals.
37 | business/online-retail-repeat-revenue | 0 | check source | Archive | No acquisition cohorts with uncensored revenue.
38 | business/online-retail-basket-bundles | 0 | check source | Archive | Basket association lacks a repeat-market demand test.
39 | business/retail-cancellation-risk | 0 | check source | Archive | No transaction history distinguishing cancellations from corrections.
40 | business/clickstream-next-category | 0 | check source | Archive | Click prediction lacks purchase or welfare outcomes.
41 | business/hotel-cancellation-room-demand | 0 | check source | Archive | Cancellation model cannot separate booking policy from selection.
42 | business/property-price-valuation-interval | 0 | check source | Archive | No comparable transaction panel or independent market validation.
43 | business/taxi-zone-hour-demand | 0 | check source | Archive | Demand forecasting lacks service constraints or an economic mechanism.
44 | business/vietnam-coffee-export-unit-value | 0 | check source | Archive | Unit values confound quality and prices; no customs panel.
45 | business/vietnam-export-market-entry | 0 | check source | Archive | No product-destination risk set or entry spells.
46 | economics/vietnam-cpi-budget-forecast | 0 | check source | Archive | No release vintages or price-basket weights.
47 | business/vietnam-inbound-travel-demand | 0 | check source | Archive | No consistent pre- and post-border-reopening arrivals series.
48 | economics/vietnam-provincial-grdp-lights | 0 | check source | Archive | No ground truth for light-based imputation under boundary changes.
49 | economics/project-finance-outcome-risk | 0 | check source | Archive | No pre-completion data freeze to exclude outcome leakage.
50 | business/procurement-single-bid-risk | 0 | check source | Archive | No procurement microdata, lot structure or bidder eligibility.
51 | fintech/listed-firm-capital-structure-archetypes | 222 | 2020 to 2025 | Archive | Peer segmentation omits historical listed universe and entry cohorts.
52 | fintech/listed-firm-working-capital-shapes | 379 | 2021Q1 to 2025Q4 | Archive | Thin manufacturer sample cannot isolate seasonal working-capital shocks.
53 | fintech/listed-firm-cash-buffer-profiles | 600 | 2021Q1 to 2025Q4 | Archive | Thirty firms and five years do not identify market-wide buffer scarcity.
54 | fintech/listed-firm-debt-maturity-wall | 77 | 2007 to 2024 | Archive | Sparse maturity notes miss renegotiation options.
55 | fintech/listed-firm-dividend-cut-survival | 974 | 2015 to 2024 | Archive | Ten years but just a selected dividend-paying panel; missing nonpayers.
56 | fintech/listed-firm-payout-policy-migration | 331 | 2017 to 2025 | Archive | Repurchase transitions lack a complete eligibility and disclosure calendar.
57 | fintech/listed-firm-capex-compression | 405 | 2015 to 2025 | Archive | Selected industrial firms lack coverage of investment exits.
58 | fintech/listed-firm-bankruptcy-event-hazard | 979 | check source | Archive | Disclosure-risk sample does not reconstruct exchange risk sets.
59 | fintech/listed-firm-trade-credit-dependence | 110 | 2024 to 2024 | Archive | Supplier-credit clusters are not linked to supply conditions.
60 | fintech/listed-firm-customer-concentration | 11 | 2022 to 2025 | Archive | Eleven extracts cannot reconstruct buyer networks over time.
61 | fintech/listed-firm-tax-cash-divergence | 369 | 2016 to 2025 | Archive | Effective tax ratios lack persistent regime or incentive identifiers.
62 | fintech/listed-firm-covenant-disclosure | 6 | 2024-12-31 to through 2028-01-03 | Archive | Six covenant excerpts cannot validate clause coverage.
63 | fintech/listed-firm-revolver-headroom | 9 | 2023Q4 to 2025Q4 | Archive | Nine observations do not establish a facility risk set.
64 | fintech/listed-firm-operating-margin-breaks | 168 | 2019Q1 to 2025Q4 | Archive | No complete history of accounting-basis changes.
65 | fintech/listed-firm-capital-allocation-deviations | 405 | 2015 to 2025 | Archive | Investment residuals are not linked to financing shocks or outcomes.
66 | fintech/listed-firm-diversification-profiles | 9 | 2016 to 2024 | Archive | Nine segment observations fail comparability across restructurings.
67 | fintech/listed-firm-rd-investment-persistence | 12 | 2013 to 2024 | Archive | Twelve disclosures cannot isolate R&D response across cycles.
68 | fintech/listed-firm-debt-financing-choice | 405 | 2015 to 2025 | Archive | Debt issuance prediction lacks full exchange listing spells.
69 | fintech/listed-firm-roe-components | 5 | 2021 to 2025 | Archive | Proposed ROE universe not actually present.
70 | fintech/listed-firm-insider-transaction-patterns | 344 | 2026-05-31 to 2026-09-06 | Archive | Insider patterns omit historical insider eligibility and disclosure dates.
71 | fintech/index-post-drawdown-analogues | 1220 | 2021-02-24 to 2025-12-31 | Archive | Analogue retrieval lacks independent stress cycles and decision loss.
72 | fintech/equity-gap-between-indexes | 600 | 2023-08-11 to 2025-12-31 | Archive | Short US index divergence is not a Vietnam mechanism.
73 | fintech/commodity-volatility-persistence | 740 | 2022-12-20 to 2025-12-31 | Archive | Oil variability prediction lacks a novel exposure or economic benchmark.
74 | fintech/fx-downside-tail-dependence | 1100 | 2021-08-06 to 2025-12-31 | Archive | Joint FX tail estimation has too few independent policy regimes.
75 | fintech/commodity-hedge-relationship-breaks | 12 | 2025-01 to 2025-12 | Archive | Hedge breakdown requires matched assets and stress windows not supplied.
76 | fintech/fixed-income-real-rate-and-inflation-factors | 600 | 2023-08-07 to 2025-12-31 | Archive | Rate profiles use a short window and no falsifiable transition model.
77 | fintech/equity-sector-downside-network | 500 | 2024-01-04 to 2025-12-31 | Archive | Limited downturns prevent independent tail validation.
78 | fintech/vietnam-market-session-range-outliers | 840 | 2025-03-05 to 2025-12-31 | Archive | Four securities cannot represent the two exchanges.
79 | fintech/commodity-input-cost-inflation-basket | 192 | 2010M01 to 2025M12 | Archive | Input basket exposure weights are not validated against procurement.
80 | fintech/treasury-futures-position-crowding | 159 | 2024-01-02 to 2024-12-31 | Archive | Too few positioning regimes to identify crowding exits.
81 | fintech/cross-asset-stress-level-nowcast | 706 | 2023-03-02 to 2025-12-31 | Archive | No vintage archive for a publication-timing test.
82 | fintech/equity-portfolio-drawdown-interval | 950 | 2022-03-21 to 2025-12-31 | Archive | Short market history gives overlapping downside windows.
83 | fintech/gold-equity-safety-episodes | 84 | 2019M01 to 2025M12 | Archive | Eighty-four episodes cannot establish gold hedge stability.
84 | fintech/fixed-income-breakeven-forecast-revision | 780 | 2022-10-25 to 2025-12-31 | Archive | Forecasting breakevens lacks separate liquidity and inflation signals.
85 | fintech/intermarket-sparse-mean-reverting-spreads | 192 | 2010-01 to 2025-12 | Archive | Spread selection lacks independent long-run testing after search.
86 | fintech/country-banking-resilience-archetypes | 40 | check source | Archive | Cross-sectional banking profiles cannot establish convergence.
87 | fintech/country-external-debt-service-pressure | 648 | 2000 to 2024 | Archive | Debt-service warning lacks contract maturity and exchange exposure.
88 | fintech/country-bilateral-bank-network | 2054 | 2022-Q4 to 2024-Q4 | Archive | Many bilateral links but only nine quarters of network history.
89 | fintech/country-housing-credit-cycle-cohorts | 2680 | 2010-Q1 to 2025-Q4 | Archive | Alignment can erase the lead-lag mechanism; Q4 clustering has no independent target.
90 | fintech/country-banking-crisis-calibration | 1048 | 1995 to 2017 | Archive | Sparse post-crisis onsets and unequal inputs confound classifier comparison.
91 | fintech/country-foreign-currency-credit-composition | 84 | 2019-Q4 to 2025-Q4 | Archive | Currency-dependence snapshot lacks a refinancing response.
92 | fintech/country-fiscal-interest-growth-gap | 477 | 2000 to 2024 | Archive | Interest-growth arithmetic does not identify a rollover mechanism.
93 | fintech/country-national-balance-sheet-net-positions | 216 | 2010 to 2024 | Archive | Stock composition alone cannot separate valuation from transactions.
94 | fintech/country-capital-inflow-sudden-stops | 1237 | 2000 to 2024 | Retain and rebuild | Fixed-denominator confirmation separates net FDI contraction from GDP-driven alerts; same learner, paired out-of-time losses.
95 | fintech/country-debt-service-ratio-momentum | 1428 | 2005-Q1 to 2025-Q4 | Archive | Break detection has no independent reset events or Vietnamese series.
96 | fintech/country-private-credit-convergence | 998 | 2000 to 2019 | Archive | Path classification lacks an economic convergence mechanism.
97 | fintech/country-bank-sovereign-portfolio-bias | 27 | check source | Archive | One cross-section cannot test bank-sovereign feedback.
98 | fintech/country-reserve-coverage-forecast | 200 | 2005 to 2024 | Archive | Import coverage forecast does not identify reserve intervention.
99 | fintech/country-bank-npl-path-regimes | 580 | 2008 to 2019 | Archive | Short normalization paths confound write-offs with cures.
100 | fintech/country-reer-commodity-exposure | 567 | 2010 to 2024 | Archive | Exchange forecasts lack country-specific commodity weights.
101 | fintech/vietnam-bank-nim-repricing | 650 | 2002 to 2022 | Archive | Annual margins cannot date repricing after the policy surprise.
102 | fintech/vietnam-bank-deposit-mix-stress | 650 | 2002 to 2022 | Archive | Term deposit flows not separately observed monthly.
103 | fintech/vietnam-bank-reserve-build | 650 | 2002 to 2022 | Archive | Abnormal reserve deviations lack verified loss realizations.
104 | fintech/vietnam-bank-loan-sector-concentration | 434 | check source | Archive | Industry concentration requires consistent sector mappings.
105 | fintech/vietnam-bank-balance-sheet-liquidity | 650 | 2002 to 2022 | Archive | Liquidity prediction cannot identify contractual withdrawals.
106 | fintech/vietnam-bank-overhead-frontier | 650 | 2002 to 2022 | Archive | Efficiency peers lack input-price or frontier validation.
107 | fintech/vietnam-bank-interest-income-mix | 650 | 2002 to 2022 | Archive | Diversification comparison does not isolate fee-income shocks.
108 | fintech/vietnam-bank-capital-buffer-transition | 650 | 2002 to 2022 | Archive | Book equity is not a regulatory buffer; risk-weighted denominator missing.
109 | fintech/vietnam-bank-bad-debt-vintage-proxy | 650 | 2002 to 2022 | Archive | No loan transitions to distinguish write-offs from cures.
110 | fintech/vietnam-bank-loan-concentration-shifts | 650 | 2002 to 2022 | Archive | Composition changes confound maturities with new originations.
111 | fintech/vietnam-bank-interest-rate-gap-signatures | 650 | 2002 to 2022 | Archive | Annual balances omit contractual reset dates.
112 | fintech/vietnam-bank-net-fee-negative-shock | 650 | 2002 to 2022 | Archive | Annual records cannot validate quarter-specific fee shocks.
113 | fintech/vietnam-loan-renewal-commercial | 0 | check source | Archive | External renewal data unavailable; template only.
114 | fintech/vietnam-collateral-exposure-document | 434 | check source | Archive | Collateral classes lack comparable recovery values.
115 | fintech/vietnam-audit-qualification-classifier | 19 | 2023 to 2024 | Archive | Nineteen labels cannot estimate rare audit opinions.
116 | fintech/vietnam-related-party-note-graph | 3 | 2023 to 2024 | Archive | Three notes cannot validate entity links across time.
117 | fintech/vietnam-audit-emphasis-extraction | 4 | 2022 to 2023 | Archive | Four paragraphs offer no out-of-issuer test.
118 | fintech/vietnam-financial-note-units | 54 | 2016-01-31 to 2025-12-31 | Archive | Selected transcription faults do not estimate population error rates.
119 | fintech/vietnam-note-restatement-alignment | 51 | 2015-01-25 to 2025-01-26 | Archive | No population of original and restated pairs.
120 | fintech/vietnam-audit-report-lag | 56 | 2015-01-25 to 2025-12-31 | Archive | Too few filing cycles to test regulatory deadline changes.
121 | fintech/vietnam-bank-fx-note-extractor | 5 | 2024 to 2024 | Archive | Five extracts omit currency hedges.
122 | fintech/vietnam-debt-security-note-classification | 5 | 2024 to 2024 | Archive | Five notices cannot establish security or priority on enforcement.
123 | fintech/vietnam-note-revenue-segment-alignment | 7 | 2023 to 2024 | Archive | Seven labels cannot distinguish segment changes from rewording.
124 | fintech/vietnam-dividend-notice-date-extraction | 6 | 13/03/2025 to 24/09/2024 | Archive | Six notices lack an independent event-date benchmark.
125 | fintech/vietnam-signed-filing-duplicate-audit | 12 | 2022 to 2024 | Archive | Corrections require complete timestamped versions.
126 | fintech/vietnam-bank-climate-credit-detail | 55 | 2023 to 2024 | Archive | Two report years and five banks cannot test whether targets bind.
127 | fintech/vn-bond-issue-spread | 192 | 2025-04-09 to 2026-12-09 | Archive | Insufficient auctions across issuance regimes and matched curves.
128 | fintech/vn-bond-curve-twist | 83 | 2025-04-04 to 2026-12-11 | Archive | Eighty-three observations cannot identify persistent curve shifts.
129 | fintech/vn-corporate-bond-refinancing-terms | 10 | check source | Archive | Ten securities lack default histories by clause.
130 | fintech/vn-bond-redemption-patterns | 18 | check source | Archive | Eighteen bonds cannot support competing-risk estimates.
131 | fintech/vn-bond-disclosure-lag | 20 | 2026-12-07 to 2026-12-15 | Archive | Twenty events exclude undisclosed delays by construction.
132 | fintech/vn-equity-ipo-price-discovery | 73 | check source | Archive | Listing event history is incomplete across both exchanges.
133 | fintech/vn-equity-price-limit-persistence | 1920 | 2025-12-23 to 2026-12-15 | Archive | Eight symbols over one year cannot establish repeated limit effects.
134 | fintech/vn-foreign-volume-liquidity-asymmetry | 900 | 2026-08-06 to 2026-12-15 | Archive | Ten symbols and ninety days confound foreign flows and news.
135 | fintech/vn-derivative-roll-gaps | 125 | 2025-03-03 to 2025-09-12 | Archive | Too few independent rolls to distinguish expiry effects.
136 | fintech/vn-derivative-open-interest-breaks | 118 | 2025-03-03 to 2025-09-12 | Archive | Short series cannot distinguish breaks from scheduled rolls.
137 | fintech/vn-bond-tenor-on-the-run | 757 | 2025-04-04 to 2026-12-11 | Archive | Sixty dates do not recover the on-the-run issuance cycle.
138 | fintech/vn-green-bond-disclosure-coverage | 5 | check source | Archive | Five documents do not establish verified use of proceeds.
139 | fintech/vn-corporate-entitlement-announcement-volume | 401 | check source | Archive | Missing market-wide entitlement and suspension history.
140 | fintech/vn-broker-margin-finance-shares | 10 | 2021 to 2024 | Archive | Ten intermediaries lack comparable financing exposures.
141 | fintech/vnd-digital-asset-portfolio-currency | 501 | 2023-01-03T00:00 to 2024-12-31T00:00 | Archive | Two years cannot establish currency hedge durability.
142 | fintech/digital-stablecoin-cross-pair-premium | 710 | 2026-11-15T20:00 to 2026-12-15T18:00 | Archive | One month across seven quotes misses market fragmentation cycles.
143 | fintech/digital-liquidity-survivorship | 785 | 2024-02-01T00:00 to 2024-02-29T00:00 | Archive | One month cannot identify delisting survivorship bias.
144 | fintech/digital-weekend-var-gaps-vietnam | 252 | 2024-01-02T00:00 to 2024-12-31T00:00 | Archive | Weekend risk lacks executable Vietnamese portfolio exposures.
145 | fintech/digital-volume-tether-price-asymmetry | 605 | 2024-01-01T00:00 to 2024-04-30T00:00 | Archive | Turnover timing in five tokens cannot isolate feedback.
146 | fintech/digital-defi-pool-recovery | 612 | 2024-06-01T00:00 to 2024-10-31T00:00 | Archive | Four protocols over five months lack matched failure outcomes.
147 | fintech/digital-bitcoin-activity-price-decoupling | 731 | 2023-01-01T00:00 to 2024-12-31T00:00 | Archive | Two years cannot separate halving from settlement changes.
148 | fintech/digital-market-history-data-gaps | 264 | 2024-01-01T01:00 to 2024-01-12T00:00 | Archive | No independent record distinguishing venue failure and zero trades.
149 | fintech/vn-firm-inventory-financing | 986 | 2015 to 2024 | Archive | Ten years but only 110 manufacturers; no complete listing frame.
150 | fintech/vn-firm-cash-conversion-tail | 796 | 2016 to 2024 | Archive | Cash-cycle segmentation lacks supply-shock exposure.
151 | fintech/vn-firm-foreign-debt-ratio | 4 | 2023 to 2024 | Archive | Four positions miss currency derivatives and netting.
152 | fintech/vn-firm-interest-coverage-break | 849 | 2019Q1 to 2025Q4 | Archive | Thirty-two firms lack refinancing histories through multiple cycles.
153 | fintech/vn-firm-interest-capitalization | 6 | 2023 to 2024 | Archive | Six capitalization notes cannot separate development phases.
154 | fintech/vn-firm-off-balance-commitments | 7 | 2018 to 2024 | Archive | Seven capex commitments lack actual disbursement paths.
155 | fintech/vn-firm-share-issuance-discount | 12 | 2023-02-03 to 2025-12-29 | Archive | Twelve offers do not identify discount determinants.
156 | fintech/vn-firm-share-repurchase-completion | 4 | 2020 to 2025 | Archive | Four plans cannot estimate completion hazards.
157 | fintech/vn-firm-tax-carryforward-realization | 4 | 2020 to 2023 | Archive | Four tax balances cannot trace subsequent realization.
158 | fintech/vn-firm-seasonal-lease-exposure | 61 | 2024 to 2024 | Archive | Lease notes lack harmonized recognition rules across cohorts.
159 | fintech/vn-firm-fx-translation-income | 378 | 2015 to 2024 | Archive | No full history of currency mix or translation exposure.
160 | fintech/vn-firm-intangible-impairment-alert | 13 | 2012 to 2024 | Archive | Thirteen events fail rare-loss validation.
161 | fintech/vn-firm-receivables-aging-shape | 4 | 2023 to 2024 | Archive | Four ageing profiles lack collection outcomes.
162 | fintech/vn-firm-acquisition-funding-bridge | 5 | 2014 to 2022 | Archive | Five acquisitions cannot distinguish financing selection.
163 | fintech/vn-firm-supplier-credit-substitution | 907 | 2015 to 2024 | Archive | Selected manufacturers lack bank supply instruments or listing frame.
164 | fintech/vn-firm-earnings-announcement-volatility | 144 | 2020-04-16 to 2026-02-04 | Archive | Surprise proxy lacks point-in-time expectation vintages.
165 | fintech/vn-firm-internal-funding-capacity | 404 | 2015 to 2025 | Archive | Cash coverage prediction lacks complete investment histories.
166 | fintech/vn-firm-manufacturing-asset-turnover-mix | 226 | 2023 to 2024 | Archive | Operating leverage groups lack an independent cost shock.
167 | fintech/vn-firm-dividend-yield-announcement-drift | 389 | 2019-02-01 to 2026-03-05 | Archive | Dividend repricing lacks complete announcement timing and listings.
168 | fintech/vn-firm-inventory-write-down | 12 | 2023 to 2024 | Archive | Twelve write-downs omit at-risk inventory cohorts.
169 | fintech/vn-fx-persistent-slope | 750 | 2023-01-06 to 2025-12-31 | Archive | Short FX trend signals cannot identify policy regimes.
170 | fintech/vn-fx-global-dollar-beta | 840 | 2022-05-13 to 2025-12-31 | Archive | Limited dollar cycles preclude stable regime comparisons.
171 | fintech/vn-fx-oil-lead-lag | 854 | 2022-05-13 to 2025-12-31 | Archive | Brent lead-lag lacks long-run timezone and policy controls.
172 | fintech/vn-fx-weekday-gap | 475 | 2024-01-02 to 2025-12-31 | Archive | Too few independent holiday closures.
173 | fintech/vn-equity-dividend-adjustment-validation | 36 | check source | Archive | Thirty-six dividend adjustments are data hygiene, not identification.
174 | fintech/vn-equity-overnight-intraday | 1420 | 2024-08-02 to 2025-12-31 | Archive | Four names miss market-wide opening and closing mechanisms.
175 | fintech/vn-sector-dispersion-stress | 498 | 2024-01-03 to 2025-12-31 | Archive | A two-year basket cannot establish dispersion anomalies.
176 | fintech/vn-equity-price-volume-imbalance-proxy | 1420 | 2024-08-02 to 2025-12-31 | Archive | Signed volume proxy not verified against order flow.
177 | fintech/vn-equity-global-overnight-transmission | 722 | 2023-01-04 to 2025-12-31 | Archive | Short overseas lead history cannot represent all listing sessions.
178 | fintech/vn-equity-currency-neutral-relative-performance | 486 | 2024-01-03 to 2025-12-31 | Archive | Currency conversion is an identity without hedging constraints.
179 | fintech/vn-market-turnover-amplitude-change | 498 | 2024-01-03 to 2025-12-31 | Archive | No long-run market frame to date structural breaks.
180 | fintech/vn-equity-correlation-regime-tail | 498 | 2024-01-03 to 2025-12-31 | Archive | Too few independent crash episodes for tail diversification.
181 | fintech/vn-fx-change-pass-through-ppi | 5 | 2020 to 2024 | Archive | Five producer price records cannot evaluate pass-through.
182 | fintech/vn-bond-treasury-duration-shock | 6 | 2024-05 to 2025-10 | Archive | Six curves cannot identify duration drivers.
183 | fintech/vn-stock-return-universe-risk | 498 | 2024-01-03 to 2025-12-31 | Archive | Fixed basket comparison lacks true historical constituents.
184 | fintech/vn-stock-volume-before-resumption | 60 | 2025-04-10 to 2025-12-30 | Archive | Sixty sessions miss long or permanent suspensions.
185 | fintech/vn-country-rates-policy-lag | 88 | 2014 to 2023 | Archive | Release calendar and policy transmission lags not verified.
186 | fintech/vn-country-fed-rate-gap | 108 | 2014 to 2023 | Archive | Short-rate spread alone lacks a policy surprise.
187 | fintech/vn-country-bank-system-leverage-trends | 112 | 2008 to 2019 | Archive | Ten systems with thin years cannot identify regulatory leverage cycles.
188 | fintech/vn-country-fsi-profitability-compression | 861 | 2003 to 2019 | Archive | ASEAN claim not aligned with a broad profitability grouping.
189 | fintech/vn-country-credit-output-decoupling | 10 | 2015 to 2024 | Archive | Proposed credit-output template lacks the panel.
190 | fintech/vn-country-fdi-equity-debt-mix | 84 | check source | Archive | Sparse component years lack matching reinvested earnings.
191 | fintech/vn-country-external-debt-maturity-offset | 518 | 2005 to 2024 | Archive | Debt maturity groups lack independent refinancing shocks.
192 | fintech/vn-country-fx-export-liability-coverage | 600 | 2000 to 2024 | Archive | Exports scaled against debt do not identify service constraints.
193 | fintech/vn-country-payments-bank-branch-network | 218 | 2005 to 2019 | Archive | Branch density does not measure account use or access.
194 | fintech/vn-country-qoq-government-debt-revision | 108 | 2021 to 2024 | Archive | Revisions sample does not reconstruct Vietnam release vintages.
195 | fintech/vn-country-fx-valuation-in-bop | 1012 | 2005 to 2024 | Archive | Accounting residual confounds errors, write-offs and valuation without positions by currency.
196 | fintech/vn-country-bank-liquidity-fsi-drift | 362 | 2012 to 2019 | Archive | Under ten years; similarity does not identify liquidity contagion.
197 | fintech/vn-country-fdi-credit-forward-link | 439 | 1995 to 2024 | Archive | Few independent country credit cycles; no investable flow channel.
198 | fintech/vn-country-financial-depth-inclusion-gap | 196 | 2007 to 2019 | Archive | Depth-access comparison lacks independent household uptake.
199 | fintech/vn-country-sovereign-curve-policy-response | 1750 | 2019-01-02 to 2025-12-31 | Archive | US rate-change dates are not Vietnamese surprise events.
200 | fintech/vn-country-insurance-penetration-mix | 1157 | 1998 to 2019 | Archive | Insurance premium breaks lack regulatory or coverage changes.
201 | finance-banking/vn-bank-balance-sheet-growth-funding | 642 | 2002 to 2022 | Archive | Funding decomposition is an accounting exercise without a funding shock.
202 | finance-banking/vn-bank-deposit-funding-pricing-comparison | 9 | check source | Archive | Nine observations cannot condition on pricing and bank size.
203 | finance-banking/vn-bank-tier-funding-structure | 19 | 2024-05-09 to 2024-10-22 | Archive | Nineteen issues omit call features and comparable credit risk.
204 | finance-banking/vn-bank-bad-debt-coverage-comparison | 16 | 2023 to 2024 | Archive | Sixteen coverage ratios cannot support a classification audit.
205 | finance-banking/vn-firm-seasonal-cash-policy | 625 | 2019Q4 to 2025Q4 | Archive | Twenty-five firms over six years miss comparable Tet timing.
206 | finance-banking/vn-firm-equity-issue-balance-sheet | 39 | 2022 to 2025 | Archive | Thirty-nine proceeds observations lack realized spending trails.
207 | finance-banking/vn-corporate-bond-coupon-tenor | 23 | check source | Archive | Twenty-three coupons cannot isolate collateral and issuer selection.
208 | finance-banking/vn-firm-dividend-smoothing-panel | 331 | 2017 to 2025 | Archive | Dividend smoothing not tested on the full historical universe.
209 | business/vn-retail-inventory-turns-season | 0 | check source | Archive | No verified retailer inventory and fiscal calendar panel.
210 | business/vn-retail-market-entry-product-network | 0 | check source | Archive | Product adjacency lacks a dated entry and exit risk set.
211 | business/vn-port-throughput-season | 0 | check source | Archive | No port-level capacity or disruption history.
212 | business/vn-listed-manufacturer-productivity-trends | 0 | check source | Archive | No historical manufacturer frame or comparable deflators.
213 | business/vn-export-market-exit-duration | 0 | check source | Archive | No bilateral shipment-level export survival spells.
214 | business/vn-supply-source-diversification | 0 | check source | Archive | Supplier concentration is not linked to substitution after shocks.
215 | business/vn-coffee-weather-volume-risk | 0 | check source | Archive | Missing grade-specific harvest and export records.
216 | business/vn-export-fx-destination-shares | 0 | check source | Archive | No bilateral price, volume and invoicing data.
217 | economics/vn-food-inflation-contributor-clusters | 0 | check source | Archive | No consistent food component weights by vintage.
218 | economics/vn-provincial-activity-recovery-paths | 0 | check source | Archive | Missing crosswalk to reconstruct constant provincial borders.
219 | economics/vn-heat-manufacturing-downside | 0 | check source | Archive | No matched daily weather and industrial exposures.
220 | economics/vn-input-import-price-pressure | 0 | check source | Archive | No import weights matched to producer industries.
221 | economics/vn-export-jobs-reallocation | 0 | check source | Archive | Labor transitions cannot be inferred from aggregate shares alone.
222 | economics/vn-provincial-educational-expansion | 0 | check source | Archive | Enrollment recovery lacks cohort denominators.
223 | economics/vn-trade-terms-of-trade-asean | 0 | check source | Archive | Unit-value changes mix composition and prices.
224 | economics/vn-labor-underutilization-season | 0 | check source | Archive | No harmonized hours and participation microdata.
225 | finance-banking/vn-bank-concentration | 627 | 2002 to 2022 | Archive | Concentration is informative but HHI decomposition alone is not a new mechanism.
226 | finance-banking/vn-impaired-loan-supply | 583 | 2002 to 2022 | Archive | Bad-loan drag confounds loan supply with weak borrower demand.
227 | finance-banking/vn-branch-expansion | 441 | 2002 to 2022 | Archive | Branch expansion targets growing markets; location controls absent.
228 | finance-banking/vn-staff-pay-productivity | 427 | 2002 to 2022 | Archive | Personnel costs mix wage and skill changes without worker measures.
229 | finance-banking/vn-roe-leverage-bridge | 623 | 2002 to 2022 | Archive | ROE leverage attribution follows an accounting identity.
230 | finance-banking/vn-capital-lending-elasticity | 627 | 2002 to 2022 | Archive | Book capitalization does not identify a capital requirement shock.
231 | finance-banking/vn-income-mix-downside | 615 | 2002 to 2022 | Archive | Income mix and downside risk share earnings components mechanically.
232 | finance-banking/vn-bank-profit-persistence | 623 | 2002 to 2022 | Archive | Ranking persistence lacks an independent competitive shock.
233 | finance-banking/vn-bank-scale-curvature | 505 | 2002 to 2022 | Archive | Out-of-sample cost prediction does not identify scale economies without input mix.
234 | finance-banking/vn-bank-clean-productivity | 407 | 2002 to 2022 | Archive | Nonperforming balance adjustments do not observe recoveries.
235 | finance-banking/vn-leverage-reversion | 222 | 2020 to 2025 | Archive | Partial adjustment lacks an unbiased target and full universe.
236 | finance-banking/vn-debt-maturity-resilience | 600 | 2021Q1 to 2025Q4 | Archive | Thirty firms and five years fail maturity-cycle coverage.
237 | finance-banking/vn-asset-maturity-match | 405 | 2015 to 2025 | Archive | Selected sectors lack complete long-term financing records.
238 | finance-banking/vn-peer-capital-budget | 405 | 2015 to 2025 | Archive | Peer predictions confound common shocks with imitation.
239 | finance-banking/vn-working-capital-curve | 796 | 2016 to 2024 | Archive | Margin optimum depends on selection of profitable survivors.
240 | finance-banking/vn-trade-terms-convergence | 796 | 2016 to 2024 | Archive | No shock distinguishing industry convergence from common seasonality.
241 | finance-banking/vn-payout-increases | 974 | 2015 to 2024 | Archive | Dividend capacity sample lacks nonpayer risk set and historical listings.
242 | finance-banking/vn-cashflow-investment-beta | 405 | 2015 to 2025 | Archive | Internal cash sensitivity cannot separate investment opportunities.
243 | finance-banking/vn-cash-flow-reversals | 404 | 2015 to 2025 | Archive | Working-capital reversals omit distressed exits.
244 | finance-banking/vn-operating-loss-screen | 849 | 2019Q1 to 2025Q4 | Archive | Loss alarms use thirty-two firms, not a full market frame.
245 | finance-banking/vn-volatility-budget | 498 | 2024-01-03 to 2025-12-31 | Archive | Two-year basket lacks long-run executable rebalancing.
246 | finance-banking/vn-tail-coverage | 498 | 2024-01-03 to 2025-12-31 | Archive | Too few independent tail violations for failure inference.
247 | finance-banking/vn-beta-frequency | 498 | 2024-01-03 to 2025-12-31 | Archive | Beta frequency sensitivity lacks complete thin-trading universe.
248 | finance-banking/vn-momentum-selection | 498 | 2024-01-03 to 2025-12-31 | Archive | Short fixed basket cannot validate momentum after delistings.
249 | finance-banking/vn-residual-volatility | 498 | 2024-01-03 to 2025-12-31 | Archive | Risk premium requires full monthly cross-sections and exits.
250 | finance-banking/vn-risk-budget | 498 | 2024-01-03 to 2025-12-31 | Archive | Allocation comparison lacks independent market regimes.
251 | finance-banking/vn-downside-allocation | 498 | 2024-01-03 to 2025-12-31 | Archive | Two-year downside optimization cannot separate fit and crisis exposure.
252 | finance-banking/vn-underwater-duration | 498 | 2024-01-03 to 2025-12-31 | Archive | Drawdown summaries lack independent recovery episodes.
253 | finance-banking/vn-exchange-random-walk | 498 | 2024-01-03 to 2025-12-31 | Archive | Exchange dependence measured on fixed active names.
254 | finance-banking/vn-herding-curvature | 498 | 2024-01-03 to 2025-12-31 | Archive | Herding proxy cannot distinguish common news from imitation.
255 | finance-banking/vn-common-liquidity | 1920 | 2025-12-23 to 2026-12-15 | Archive | Eight names cannot estimate market-wide common liquidity.
256 | finance-banking/vn-price-anchor-volume | 1920 | 2025-12-23 to 2026-12-15 | Archive | One year cannot control prior high and low exposure history.
257 | finance-banking/vn-foreign-follow-through | 900 | 2026-08-06 to 2026-12-15 | Archive | Ninety days cannot separate foreign demand from contemporaneous information.
258 | finance-banking/vn-vn30-volume-surprise | 125 | 2025-03-03 to 2025-09-12 | Archive | Short futures history lacks a comparable spot liquidity baseline.
259 | finance-banking/vn-vn30-position-migration | 118 | 2025-03-03 to 2025-09-12 | Archive | Limited independent expiry cycles and no position linkage.
260 | finance-banking/vn-sovereign-slope-signal | 83 | 2025-04-04 to 2026-12-11 | Archive | Too few slope cycles to validate forecast signs.
261 | finance-banking/vn-curve-shape-forecast | 83 | 2025-04-04 to 2026-12-11 | Archive | Short yield history makes model choice unstable.
262 | finance-banking/vn-bond-butterfly | 83 | 2025-04-04 to 2026-12-11 | Archive | Curvature extraction is measurement without economic validation.
263 | finance-banking/vn-bond-turnover-retention | 757 | 2025-04-04 to 2026-12-11 | Archive | Turnover rankings miss bid-ask and trade-size conditions.
264 | finance-banking/vn-calendar-spread-correction | 125 | 2025-03-03 to 2025-09-12 | Archive | Spread reversals lack funding costs and independent rolls.
265 | finance-banking/vn-firm-currency-exposure | 486 | 2024-01-03 to 2025-12-31 | Archive | Short FX exposure sample cannot establish persistence.
266 | finance-banking/vn-currency-asymmetry | 486 | 2024-01-03 to 2025-12-31 | Archive | Upside and downside comparisons omit historical listing spells.
267 | finance-banking/vn-us-volatility-vietnam-open | 722 | 2023-01-04 to 2025-12-31 | Archive | Short opening sample confounds US news and common shocks.
268 | finance-banking/vn-fx-sign-entropy | 750 | 2023-01-06 to 2025-12-31 | Archive | Sign forecast lacks long-horizon loss validation.
269 | finance-banking/vn-oil-currency-tail | 854 | 2022-05-13 to 2025-12-31 | Archive | Oil crashes are too few independent episodes.
270 | finance-banking/vn-foreign-bank-concentration | 2054 | 2022-Q4 to 2024-Q4 | Archive | Nine quarters of claims cannot distinguish exit and reallocation.
271 | finance-banking/vn-external-debt-rank | 648 | 2000 to 2024 | Archive | Metric sensitivity lacks exposure-specific financing consequences.
272 | finance-banking/vn-fdi-stability-vietnam | 1237 | 2000 to 2024 | Archive | Cross-flow stability needs comparable components, not FDI alone.
273 | finance-banking/vn-reserve-cover-drivers | 200 | 2005 to 2024 | Archive | Import cover decomposition lacks intervention records.
274 | finance-banking/vn-insurance-penetration-gap | 1157 | 1998 to 2019 | Archive | Premium mix attribution is accounting rather than identification.
275 | business/vn-b2c-growth | 6 | 2018 to 2023 | Archive | Six annual retail aggregates cannot separate adoption from selection.
276 | business/vn-mobile-storefront | 119 | 2005 to 2024 | Archive | Connectivity mix does not observe store conversions.
277 | business/vn-checkout-infrastructure | 90 | 2010 to 2024 | Archive | Server geography is not evidence of checkout security.
278 | business/vn-audience-forecast | 120 | 2005 to 2024 | Archive | Internet reach does not equal reachable buyers.
279 | business/vn-factory-share | 120 | 2005 to 2024 | Archive | Six countries and retrospective medians do not isolate FDI shocks.
280 | business/vn-visitor-demand | 95 | 2005 to 2020 | Archive | Single pandemic event lacks a defensible counterfactual.
281 | business/vn-investment-rebound | 120 | 2005 to 2024 | Archive | Investment share rebound conflates denominator and capital formation.
282 | business/vn-network-investment | 120 | 2005 to 2024 | Retain and rebuild | Rebuild global panel; test incremental joint connectivity signals against the same additive specification and timing.
283 | economics/vn-income-catchup | 120 | 2005 to 2024 | Archive | Regional convergence on six economies is sensitive to membership.
284 | economics/vn-trade-growth | 120 | 2005 to 2024 | Archive | Net exports enter GDP mechanically; weak comparator.
285 | economics/vn-industry-jobs | 120 | 2005 to 2024 | Retain and rebuild | Rebuild panel; paired sector-boundary falsification for apparent employment decoupling.
286 | economics/vn-digital-growth | 120 | 2005 to 2024 | Archive | Six-country growth prediction does not separate diffusion and convergence.
287 | finance-banking/vn-credit-risk-delay | 771 | 2002 to 2024 | Retain and rebuild | Separate early and delayed deterioration with embargoed forecasts and overlapping-source sensitivity.
288 | finance-banking/vn-margin-liquidity-bend | 612 | 2002 to 2022 | Archive | Hinge sensitivity does not establish a funding constraint; no marginal funding prices.
289 | finance-banking/vn-deposit-discipline | 771 | 2002 to 2024 | Archive | Passed first screen, but only six comparable one-year pairs remain under the source-alignment test.
290 | finance-banking/vn-merger-cost-quality | 241 | 2009 to 2017 | Archive | Four mergers lack sufficient independent treated events.
291 | finance-banking/vn-digital-deployment-cost | 140 | 2010 to 2024 | Archive | 140 selected passages; no denominator for missing reports or independent adoption dates.
292 | finance-banking/vn-trade-delay | 5679 | 2015 to 2024 | Archive | 633 selected issuers lack the complete two-exchange membership history and exit audit.
293 | finance-banking/vn-maturity-reporting | 2490 | 2015 to 2024 | Archive | 430 issuers with sector exclusions lack the complete listing risk set.
294 | finance-banking/vn-auditor-balances | 204 | 2017 to 2025 | Archive | Only eight switch events; 22 of 35 complete switch lines from one issuer.
295 | finance-banking/vn-tax-liquidity | 4562 | 2015 to 2024 | Archive | Positive-profit selection omits firms facing losses; no full historical membership.
296 | finance-banking/vn-transition-risk | 4246 | 2015 to 2023 | Archive | Less than a decade of reports and insufficient validated climate claim labels.
297 | finance-banking/vn-power-event | 10920 | check source | Archive | Three policy events and selected firms are not market-wide independent shocks.
298 | finance-banking/vn-storm-recovery | 221 | 1999 to 2019 | Archive | Three fixed weather sites cannot stand in for population-weighted catastrophe losses.

## Former standalone examples

Example | Decision | Binding reason
---|---|---
finance-banking/bank-financing-by-firm-size | Archive | Five size categories cannot identify borrower-level conditions.
finance-banking/bank-funding-and-loan-growth | Archive | Proposed quarterly panel and no matched funding supply shock.
finance-banking/bank-efficiency-benchmarks | Archive | Target window shorter than ten years; frontier inputs absent.
finance-banking/liquidity-and-stock-returns | Archive | Historical exchange membership and delisting returns unavailable.
finance-banking/small-firm-credit-constraints | Archive | Firm-lender credit decisions not observed.
fintech/digital-payment-gaps | Archive | Channel totals cannot identify payment exclusion mechanisms.
fintech/trust-and-merchant-payment-choice | Archive | Proposed merchant survey lacks transaction verification.
fintech/digital-access-and-financial-resilience | Archive | A single event does not identify resilience.
fintech/payroll-deposits-and-account-use | Archive | Payroll account history unavailable.
fintech/merchant-cashflow-credit-prediction | Archive | Partner cash-flow and underwriting data unavailable.
business/export-channels-by-firm-size | Archive | One survey wave cannot distinguish channel entry and survival.
business/innovation-and-sme-productivity | Archive | Cross-section confounds innovation selection and productivity.
business/export-readiness-and-performance | Archive | Export readiness lacks pre-entry performance histories.
business/provincial-business-environment | Archive | Boundary-stable provincial panel not supplied.
business/household-business-suspension-and-exit | Archive | No longitudinal suspension and exit labels.
economics/vietnam-exchange-rate-inflation-baseline | Archive | Exchange-rate baseline lacks import exposure and price weights.
economics/export-access-and-formal-jobs | Archive | Historical paper only, no local replication files.
economics/trade-exposure-and-poverty | Archive | Province-level welfare data and historical crosswalk missing.
economics/rice-export-price-transmission | Archive | Unverified local price and contract timing.
economics/exchange-rate-and-inflation | Archive | Proposed macro series lacks identified FX surprises.

## Second review: what could still invalidate the contribution?

- 94: 3,298 economy-years, 150 economies. Joint event, not a gross sudden stop. The dollar-flow check cannot remove translation effects. Recheck using local deflators before a real-flow claim.
- 282: 3,167 economy-years, 144 economies. The test changes only the interaction. Outliers, conditioning on observed years and investment preceding infrastructure can overturn the interpretation.
- 285: 4,023 economy-years, 167 economies. The mismatch is observable, not a direct estimate of factory employment. Check modeled employment revisions and constant-price measures.
- 287: 585 historical bank observations plus 186 secondary measurements, not 771 independent bank-years. A denominator check and non-overlapping horizons are necessary before a delayed-risk interpretation.
- 289: withdrawn on second review. Keep the HV one-year pairs, require both codes in Q4 and assets within 1% in every year from t−1 through t+1. Only six candidate pair-years remain before legal-entity checks. Excluding pairs using the most frequent Q4 control changes the mean gap from 2.73 to 0.03 log points. Reconsider only with verified entity crosswalks and longer matched histories.

## Replication checks for retained studies

- 94: removing a redundant encoding changes mean Brier loss from 0.14184 to 0.14118, crossing the 0.14168 baseline. A stable predictive gain is not established.
- 282: separate spline controls leave only about 0.0076 points of mean improvement at one year. The Vietnam 2021 observation moves against the aggregate.
- 285: mean disagreement falls from 15.76% to 8.38% at a 0.25-point minimum employment decline. Report both gross and net reclassification.
- 287: refitting against a fixed initial loan denominator gives mean delay contrasts of +0.003245 and −0.000012 by source. Do not generalize a delayed-warning effect.
