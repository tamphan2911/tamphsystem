# Taxation in Vietnam (Intermediate)

The main text is Lê Quang Cường and Nguyễn Kim Quyến, [Giáo trình Thuế 1](https://shop.ueh.edu.vn/ueh-book/san-pham/giao-trinh-thue-1/), Nhà xuất bản Kinh tế TP.HCM, 2023. UEH confirms the edition. [Quy Nhơn University's digital record](https://lib.qnu.edu.vn/TraCuuTaiLieuSo2XemChiTiet.aspx?id=78656) lists the topics in order but requires institutional sign-in and an access request for the full text. No authorized public PDF or exact chapter pagination was verified. The course is self-contained and its downloadable PDFs are original, not scans or excerpts.

## Scope and sources

The first seven sections follow the textbook topics in the library record, cross-checked with the UEL materials. The integrated reconciliation is an original course supplement.

| Section | Teaching progression | Drive support reviewed |
| --- | --- | --- |
| Foundations | Tax functions, bases, incidence and legal source records | UEL syllabus (BFF4021), English manuscript *Fundamental of Taxation in Vietnam*, and the legal pack's opening outline |
| Import and export duties | Classification, value, origin and a border-tax reconciliation | Import/export teaching slides and the customs materials in the UEL legal pack |
| Special consumption tax | Scope, thresholds and rates by date, and tax-exclusive prices | Excise lecture and worked exercise framing |
| Value-added tax | Scope and rate selection, then input evidence, credit calculation and refund boundary | VAT slides and the fundamentals/compliance folders in the UEL legal pack |
| Corporate income tax | Profit reconciliation, eligibility for rates and relief, and tax paid | CIT slides and the corporate chapter in the English manuscript |
| Personal income tax | Resident payroll, deductions, marginal bands and annual reconciliation | PIT slides and the holding/settlement sequence in the 2022 UEL filing deck |
| Tax administration | E-invoice timing, return corrections and late-payment amounts | Filing workflow from the 2022 deck and the legal pack; current authority from 2026 instruments |
| Integrated reconciliation | Work from source records to four separate tax schedules | UEL integrated case and tax-administration materials for design; all transaction data here are fictional |

Drive sources are under `UEL/Tax`. Older slides, the 2020 manuscript and archived English translations are supporting teaching material, not law. No instructor material, grade records, archived exams, or copyrighted book files are deployed.

## Legal baseline and maintenance

Legal review date: 2026-12-14, Vietnam. Use the instruments in [`sources.ts`](sources.ts) (including the signed attachments) and the effective date of the specific provision. The case date, legal classification and assumptions are part of the answer. Tariff drill rates are supplied as assumptions; the course does not imply a binding HS classification. This is instructional content, not advice for a live return.

- The VAT lessons separate the textbook's mechanics from the current rules. The lesson links identify the provision to open: 114/VBHN-VPQH Arts. 5–15 for scope, rates and the credit method; Resolution 204 Arts. 1–2 and Decree 174 Art. 1 and Annexes I–II for the temporary 8% window (through 2026-12-31 under that measure); Decree 254 Arts. 9–10 and Circular 91 Art. 10 for invoices; and 67/2026/VBHN-NĐ-BTC Arts. 23, 25 and 26 for allocation, evidence and deferred payment. Decree 421 replaces Appendix II of Decree 181, not the exclusions in Decree 174.
- The corporate inputs distinguish the previous-period rate test from current-period revenue eligibility for the temporary 30% relief. The personal examples use the 2026 resident employment schedule and family deductions. Law 33/2026/QH16 is an enacted transition note, not an input to those 2026 calculations.
- For e-invoice cases after July, use Decree 254/2026/NĐ-CP rather than assuming the old Drive slide rules still apply. Review Articles 12 and 16 of the tax administration law separately for filing corrections and late-payment amounts.

## Release and verification

The course seeds atomically through `scripts/setup-learning-hub.ts`. It adds 32 instructional sessions (eight openings, 16 theory-first lessons, eight workshops), eight timed section reviews, an 18-item midterm following resident PIT and a 24-item cumulative final. The workshop solutions are collapsed in both languages. All quiz items are single choice or true/false; validate ten non-repeat draws per checkpoint. The VAT depth update preserves existing session IDs, replaces only original VAT lesson bodies, and adds VAT bank items without changing previously submitted attempts or exam blueprints.

Run `node --import tsx --test scripts/provision-taxation-in-vietnam.test.ts`. Regenerate the 16 original study PDFs with `python scripts/render-vietnam-taxation-notes.py` (markdown-it-py and Playwright Chromium; `--chromium` accepts a locally installed binary). Recheck the source date, the bilingual lesson, the assessment scenarios and the exported PDF when a legal rule changes.
