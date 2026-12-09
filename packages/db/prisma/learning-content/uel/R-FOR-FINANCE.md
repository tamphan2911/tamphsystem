# R for Finance

Main textbook: Eric Zivot, [Introduction to Computational Finance and Financial Econometrics with R](https://bookdown.org/compfinezbook/introFinRbook/), online revision dated 25 February 2022. Start with interest and returns, then examine return data and its time ordering, estimate risk and exposure, and use those estimates to compare portfolios. Use the existing syllabus to check coverage.

Session cards assign exact sections of Zivot's online draft. The new downloadable excerpts come from [An Introduction to R](https://cran.r-project.org/doc/manuals/r-release/R-intro.html), version 4.5.3. Its original copyright and permission page is included in every selection. The four existing Winston Chang recipes remain available in the visualization section. Keep the sources distinct: the R manual supports syntax, and Zivot is the main finance textbook.

The [lesson-to-reading map](r-finance-readings.ts) governs the session cards. The [excerpt manifest](r-finance-excerpts.json) and [PDF builder](../../../../../scripts/prepare-r-finance-excerpts.py) identify exact boundaries and regenerate the nine downloads.

| Section                             | Assigned reading and why                                                                                                                                                                                                      |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R foundations                       | [1.1 Time value of money](https://bookdown.org/compfinezbook/introFinRbook/Return-Calculations.html). Start with one interest period and reconcile the balance in R.                                                          |
| Data structures and returns         | [1.2 and 1.4](https://bookdown.org/compfinezbook/introFinRbook/Return-Calculations.html). Compare one-period and compounded returns, then match prices by date.                                                               |
| Visualization                       | [Chapter 5](https://bookdown.org/compfinezbook/introFinRbook/Descriptive-Statistics-for-Financial-Data.html). Start with questions the chart can answer. The existing R Graphics Cookbook excerpts support syntax.            |
| Time series                         | [Chapter 4](https://bookdown.org/compfinezbook/introFinRbook/Time-Series-Concepts.html). Sort the dates, build a lag, and then discuss dependence and prediction.                                                             |
| Risk                                | [Chapter 5 and section 11.2](https://bookdown.org/compfinezbook/introFinRbook/Introduction-to-Portfolio-Theory.html). Describe losses before estimating a threshold.                                                          |
| Asset pricing                       | [Chapter 16](https://bookdown.org/compfinezbook/introFinRbook/Single-Index-Model.html). Separate raw and excess returns before estimating market exposure.                                                                    |
| Volatility and portfolios           | [Chapter 10](https://bookdown.org/compfinezbook/introFinRbook/GARCH-Model.html) for conditional variance and [Chapter 12](https://bookdown.org/compfinezbook/introFinRbook/Portfolio-Theory-with-Matrix-Algebra.html) for covariance and portfolio risk. |
| Derivatives, indicators, prediction | Course extensions. Use existing topic-specific references. Chapter 4 motivates time ordering for signals and forecasts; it does not teach a full derivatives or machine-learning course.                                      |

## Vietnamese editorial standard

Use the familiar programming vocabulary and short input/action/output sequence in [CodeLearn's function lesson](https://codelearn.io/learning/python-co-ban?activityId=334&activityType=12), [CSC's Python introduction](https://csc.edu.vn/tin-tuc/Blog-chia-se/tu-hoc-lap-trinh-python-co-ban-danh-cho-nguoi-moi-bat-dau-8327), and [Nguyễn Văn Tuấn's R guide](https://cloud.r-project.org/doc/contrib/Intro_to_R_Vietnamese.pdf). The [R handbook](https://epirhandbook.appliedepi.org/vn/basics) is another syntax reference. Write original finance examples.

- “Ghép các dòng có cùng ngày giao dịch” explains the operation better than “căn ngày”. Use “giá trị thiếu” for `NA`, “khung dữ liệu (data frame)” on first use, and “viết hàm nhận … và trả về …” for a programming task.
- Keep the distinction between a percentage and a change in percentage points. Give a column its own heading and unit. Put every scenario on a separate row, keeping input and output in separate tables.
- Work the first row by hand to teach the logic. Ask for a reusable R function and grade it on changed rows and an edge case. For timed reviews, ask learners to choose or diagnose R code instead of submitting a calculated number.
