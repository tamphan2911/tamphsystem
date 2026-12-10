import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { fintechCourseId, t } from "./model";

const en = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const vi = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });
const units = (n: number) =>
  t(`${en.format(n)} million VND`, `${vi.format(n)} triệu đồng`);

export const underwritingReview = analyticsPool(
  fintechCourseId + "-underwriting",
  {
    easy: [
      {
        key: "identify-the-screening-state",
        cases: [
          [
            t(
              "A file passed every written screen and is waiting for the lender's authorized officer.",
              "Hồ sơ qua mọi điều kiện và đang chờ người có thẩm quyền của bên cho vay.",
            ),
            t("Ready for independent review", "Sẵn sàng chuyển rà độc lập"),
            t("Disbursement completed", "Đã giải ngân"),
            t("Policy exception granted", "Đã cho ngoại lệ"),
            t("A confirmed refusal", "Đã xác nhận từ chối"),
          ],
          [
            t(
              "The third required statement is missing; the first two months show ample cash.",
              "Thiếu sao kê bắt buộc tháng thứ ba; hai tháng đầu có nhiều tiền.",
            ),
            t("Pending evidence", "Chờ chứng từ"),
            t(
              "Verified high capacity over all three months",
              "Đã xác nhận khả năng trả tốt cả ba tháng",
            ),
            t("Default confirmed", "Đã xác nhận vỡ nợ"),
            t("Paid off", "Đã trả hết"),
          ],
          [
            t(
              "A listed, verified substitute statement meets the authority's existing rule.",
              "Sao kê thay thế đã được xác minh, đúng loại được nêu và đạt quy tắc hiện có.",
            ),
            t("Ordinary policy application", "Áp dụng chính sách bình thường"),
            t("Override of a hard cap", "Ngoại lệ trần bắt buộc"),
            t("Decline for missing evidence", "Từ chối vì thiếu chứng từ"),
            t("Automatic credit extension", "Tự động gia hạn tín dụng"),
          ],
          [
            t(
              "A borrower proposes a lower payment, but the lender has not provided a dated schedule.",
              "Khách đề nghị trả mỗi kỳ thấp hơn nhưng bên cho vay chưa có lịch kèm ngày.",
            ),
            t(
              "Proposed terms remain unverified",
              "Điều khoản đề xuất chưa xác minh",
            ),
            t(
              "The original schedule is already replaced",
              "Lịch gốc đã được thay",
            ),
            t("The proposal has already been approved", "Đề xuất đã duyệt"),
            t(
              "A valid measure of default probability for the new schedule",
              "Số đo xác suất vỡ nợ hợp lệ cho lịch mới",
            ),
          ],
          [
            t(
              "The lender expects to lose a given share of exposure if a borrower defaults.",
              "Bên cho vay dự kiến mất một tỷ lệ dư nợ nếu khách vỡ nợ.",
            ),
            t("Loss given default", "Tỷ lệ tổn thất khi vỡ nợ"),
            t("Probability of default", "Xác suất vỡ nợ"),
            t(
              "The lender's promised monthly fee",
              "Phí tháng cam kết của bên cho vay",
            ),
            t("The number of applications received", "Số đơn đã nhận"),
          ],
          [
            t(
              "The lender estimates the amount at risk at the time the borrower defaults.",
              "Bên cho vay ước số tiền chịu rủi ro vào lúc khách vỡ nợ.",
            ),
            t("Exposure at default", "Dư nợ tại thời điểm vỡ nợ"),
            t("Loss per one VND of exposure", "Tổn thất trên một đồng dư nợ"),
            t("Probability over a horizon", "Xác suất trong một kỳ đo"),
            t(
              "Profit before variable costs",
              "Lợi nhuận trước chi phí biến đổi",
            ),
          ],
          [
            t(
              "An applicant is well known to the salesperson, but there are no current receipts supporting the next installment.",
              "Nhân viên bán hàng quen khách, nhưng chưa có chứng từ thu hiện tại để căn cứ cho kỳ trả tới.",
            ),
            t(
              "Familiarity does not establish repayment capacity",
              "Quen biết không xác minh khả năng trả nợ",
            ),
            t(
              "Familiarity substitutes for receipts",
              "Quen biết thay được chứng từ thu",
            ),
            t(
              "Loan is repaid when the salesperson recommends it",
              "Nhân viên đề xuất nghĩa là khoản vay đã trả",
            ),
            t("All documentation can be skipped", "Có thể bỏ mọi hồ sơ"),
          ],
          [
            t(
              "A rating flags a possible error caused by an unexpected zero in an installment field.",
              "Hệ thống báo có thể lỗi vì số tiền trả kỳ bất ngờ bằng 0.",
            ),
            t(
              "Verify the schedule rather than assuming a perfect ratio",
              "Xác minh lịch trả thay vì mặc định hệ số rất tốt",
            ),
            t("Raise the amount limit immediately", "Nâng trần số tiền ngay"),
            t(
              "Change the zero to an estimated payment without a record",
              "Điền số ước tính thay 0 mà không lưu căn cứ",
            ),
            t(
              "Count all future payments as complete",
              "Tính mọi kỳ tương lai đã trả",
            ),
          ],
          [
            t(
              "A credit officer agrees to an authorized exception. Which information must the log retain?",
              "Người có thẩm quyền đồng ý một ngoại lệ. Sổ cần giữ thông tin nào?",
            ),
            t(
              "Original rule outcome, reason and decision authority",
              "Kết quả quy tắc gốc, lý do và người có quyền quyết",
            ),
            t("Only the eventual payment amount", "Chỉ số tiền cuối cùng"),
            t(
              "Only the sales lead's preferred result",
              "Chỉ kết quả nhóm bán hàng muốn",
            ),
            t(
              "No record if it brings volume",
              "Không cần ghi nếu có thêm sản lượng",
            ),
          ],
          [
            t(
              "A borrower pays early in prior months, but sales receipts will now arrive after the next debt due date.",
              "Các tháng trước khách trả sớm, nhưng tháng này tiền bán hàng về sau hạn trả nợ.",
            ),
            t(
              "Historical punctuality is distinct from current timing capacity",
              "Lịch sử đúng hạn khác khả năng có tiền đúng kỳ này",
            ),
            t(
              "Earlier good behavior changes this month's due date",
              "Trả tốt trước đây làm đổi hạn tháng này",
            ),
            t(
              "Next-month cash is automatically counted today",
              "Tự tính tiền tháng sau là tiền hôm nay",
            ),
            t(
              "Later receipts confirm an early refund",
              "Thu muộn xác nhận đã hoàn tiền sớm",
            ),
          ],
        ].map(([prompt, correct, a, b, c]) =>
          one(prompt!, correct!, a!, b!, c!),
        ),
      },
      {
        key: "calculate-receipts-after-essential-spending",
        cases: [
          [64, 38, 12],
          [82, 51, 9],
          [90, 64, 15],
          [107, 77, 21],
          [52, 34, 17],
          [74, 51, 7],
          [68, 49, 24],
          [96, 71, 16],
          [111, 83, 20],
          [63, 36, 11],
        ].map(([receipts = 0, costs = 0, transfer = 0]) =>
          one(
            t(
              `A shop has ${receipts} million VND in verified operating receipts and an additional ${transfer} million in an internal transfer. Essential cash operating costs are ${costs} million. What is cash available from operations before debt service?`,
              `Quầy đã xác minh ${receipts} triệu đồng thu hoạt động và có thêm ${transfer} triệu chuyển nội bộ. Chi hoạt động thiết yếu ${costs} triệu đồng. Trước trả nợ, tiền có thể dùng từ hoạt động là bao nhiêu?`,
            ),
            units(receipts - costs),
            units(receipts + transfer - costs),
            units(receipts),
            units(receipts + transfer),
          ),
        ),
      },
    ],
    medium: [
      {
        key: "calculate-capacity-with-existing-and-proposed-debt",
        cases: [
          [58, 39, 8, 9],
          [83, 53, 11, 15],
          [71, 45, 9, 14],
          [64, 39, 10, 8],
          [110, 74, 13, 16],
        ].map(([receipts = 0, costs = 0, prior = 0, proposed = 0]) => {
          const available = receipts - costs;
          const due = prior + proposed;
          return both(
            t(
              `For the same month, use million VND: receipts ${receipts}, essential spending ${costs}, existing debt due ${prior} and proposed debt due ${proposed}. What two entries belong in the calculation?`,
              `Cùng tháng, đơn vị triệu đồng: thu ${receipts}, chi thiết yếu ${costs}, trả nợ cũ ${prior}, khoản đề xuất ${proposed}. Hai mục nào cần ghi vào phép tính?`,
            ),
            t(
              `Available cash is ${available} million before debt service.`,
              `Tiền dùng được trước trả nợ là ${available} triệu.`,
            ),
            t(
              `Coverage uses ${available}/${due}, including both obligations.`,
              `Hệ số dùng ${available}/${due}, tính đủ hai nghĩa vụ.`,
            ),
            t(
              `Coverage is ${receipts}/${due} because essential spending does not count.`,
              `Hệ số là ${receipts}/${due} vì không tính chi thiết yếu.`,
            ),
            t(
              `Deduct only the proposed ${proposed} and ignore existing debt.`,
              `Chỉ trừ ${proposed} của khoản mới và bỏ qua nợ cũ.`,
            ),
          );
        }),
      },
      {
        key: "compare-loss-in-same-period",
        cases: [
          [40, 2, 30, 5, 40],
          [65, 3, 35, 7, 45],
          [80, 2, 25, 4, 60],
          [125, 4, 50, 8, 60],
          [90, 1, 30, 6, 45],
        ].map(([ead = 0, p1 = 0, l1 = 0, p2 = 0, l2 = 0]) => {
          const base = (ead * p1 * l1) / 10000;
          const stress = (ead * p2 * l2) / 10000;
          return both(
            t(
              `For one common horizon, the exposure is ${ead} million VND. Baseline PD and LGD are ${p1}% and ${l1}%; stress PD and LGD are ${p2}% and ${l2}%. Which two simplified loss estimates are correct?`,
              `Cùng một kỳ đo, dư nợ ${ead} triệu đồng. PD và LGD cơ sở là ${p1}% và ${l1}%; bất lợi là ${p2}% và ${l2}%. Hai ước tính tổn thất đơn giản nào đúng?`,
            ),
            t(
              `Baseline expected loss is ${en.format(base)} million VND, rounded if necessary.`,
              `Tổn thất kỳ vọng cơ sở là ${vi.format(base)} triệu đồng, làm tròn nếu cần.`,
            ),
            t(
              `Stress expected loss is ${en.format(stress)} million VND, rounded if necessary.`,
              `Tổn thất kỳ vọng bất lợi là ${vi.format(stress)} triệu đồng, làm tròn nếu cần.`,
            ),
            t(
              "The stressed loss is the maximum loss that can occur.",
              "Số tổn thất bất lợi là mức tối đa có thể xảy ra.",
            ),
            t(
              "The stress scenario's occurrence probability equals its LGD.",
              "Xác suất kịch bản xảy ra bằng LGD trong kịch bản.",
            ),
          );
        }),
      },
      {
        key: "respect-first-blocking-check",
        cases: [
          [
            t(
              "No permission exists to use the provided statements; every date appears in the file.",
              "Chưa được phép dùng sao kê đã gửi dù tệp có đủ ngày.",
            ),
            t(
              "Hold while verifying the permitted source and scope.",
              "Giữ hồ sơ trong lúc xác minh nguồn và phạm vi được phép.",
            ),
            t(
              "Do not use the figures to route the case onward.",
              "Không dùng các số đó để chuyển hồ sơ tiếp.",
            ),
          ],
          [
            t(
              "The policy requires four weeks; only three of the authorized weeks were supplied.",
              "Chính sách cần bốn tuần; mới nộp ba tuần được phép dùng.",
            ),
            t(
              "Ask for the missing authorized week.",
              "Xin tuần còn thiếu được phép sử dụng.",
            ),
            t(
              "Keep the file pending rather than calling the borrower unable to repay.",
              "Ghi đang chờ, không kết luận khách không thể trả nợ.",
            ),
          ],
          [
            t(
              "All checks pass, but no independent reviewer has decided.",
              "Qua mọi bước kiểm nhưng chưa có người độc lập quyết.",
            ),
            t(
              "Record the screening result and submit for authorized review.",
              "Ghi kết quả sàng lọc rồi chuyển người có quyền rà.",
            ),
            t(
              "Leave the commitment and disbursement state unchanged.",
              "Giữ trạng thái chưa cam kết và chưa giải ngân.",
            ),
          ],
          [
            t(
              "Capacity fails under stress, but the borrower offers valuable equipment.",
              "Không đạt khả năng trả trong tình huống bất lợi, nhưng khách đưa thiết bị giá trị.",
            ),
            t(
              "Retain the capacity failure under the stated terms.",
              "Giữ kết quả không đạt khả năng trả theo điều khoản đã nêu.",
            ),
            t(
              "Assess collateral separately from scheduled repayment.",
              "Đánh giá tài sản bảo đảm riêng với việc trả đúng lịch.",
            ),
          ],
          [
            t(
              "A request above the hard cap has complete records and an acceptable ratio.",
              "Hồ sơ vượt trần bắt buộc nhưng đủ chứng từ và hệ số đạt.",
            ),
            t(
              "Record failure at the requested amount.",
              "Ghi không đạt với số tiền đang xin.",
            ),
            t(
              "If a smaller deal is proposed, verify a new dated schedule.",
              "Nếu đề nghị khoản nhỏ hơn, xác minh lịch trả mới kèm ngày.",
            ),
          ],
        ].map(([s, correctA, correctB]) =>
          both(
            t(
              `${s![0]} Which two actions fit the policy?`,
              `${s![1]} Hai việc nào đúng quy trình?`,
            ),
            correctA!,
            correctB!,
            t(
              "Disburse before reviewing the file.",
              "Giải ngân trước khi rà hồ sơ.",
            ),
            t(
              "Delete the original decision record once a number looks acceptable.",
              "Xóa ghi chép ban đầu khi thấy một số có vẻ đạt.",
            ),
          ),
        ),
      },
      {
        key: "compare-the-objective-and-evidence",
        cases: [
          [
            t(
              "cash receipts arrive after a due date",
              "tiền thu về sau hạn trả",
            ),
            t(
              "A dated receipt and obligation calendar",
              "Lịch khoản thu và nghĩa vụ theo ngày",
            ),
            t(
              "Whether the requested structure fits the ordinary business cycle",
              "Lịch đề xuất có khớp chu kỳ kinh doanh thường không",
            ),
          ],
          [
            t(
              "a high balance is mostly an owner's internal transfer",
              "số dư cao chủ yếu do chủ chuyển nội bộ",
            ),
            t(
              "A reconciled breakdown of operating receipts",
              "Bảng tách khoản thu hoạt động đã đối chiếu",
            ),
            t(
              "Whether the owner's separate contribution is actually available and committed",
              "Tiền góp riêng có thực sự dùng được và đã cam kết không",
            ),
          ],
          [
            t(
              "a headline score reacts to a missing data feed",
              "điểm tổng thay đổi do thiếu nguồn dữ liệu",
            ),
            t(
              "The original source timestamp and gap",
              "Thời điểm nguồn gốc và khoảng dữ liệu thiếu",
            ),
            t(
              "The same evidence standard across comparable applications",
              "Cùng tiêu chuẩn bằng chứng cho hồ sơ tương đương",
            ),
          ],
          [
            t(
              "an override is proposed for a discretionary step",
              "có đề nghị cho ngoại lệ ở bước được phép linh hoạt",
            ),
            t(
              "The rule and its recorded original outcome",
              "Quy tắc và kết quả gốc đã ghi",
            ),
            t(
              "The scope, reason and named authority of the exception",
              "Phạm vi, lý do và người có thẩm quyền cho ngoại lệ",
            ),
          ],
          [
            t(
              "a payment falls close to the acceptance floor",
              "kỳ trả cho kết quả gần ngưỡng",
            ),
            t(
              "The unrounded coverage ratio under the stated cash flows",
              "Hệ số chưa làm tròn theo dòng tiền đã nêu",
            ),
            t(
              "Exact treatment of equality in the written rule",
              "Quy tắc xử lý đúng trường hợp bằng ngưỡng",
            ),
          ],
        ].map(([[s, sVi], a, b]) =>
          both(
            t(
              `During underwriting, ${s}. Which two records or checks are relevant?`,
              `Trong thẩm định, ${sVi}. Hai chứng từ hay kiểm tra nào liên quan?`,
            ),
            a,
            b,
            t(
              "The venture's app store rating.",
              "Điểm đánh giá ứng dụng của dự án.",
            ),
            t(
              "An unsigned marketing claim that every applicant can pay.",
              "Tuyên bố tiếp thị chưa xác nhận rằng mọi khách đều trả được.",
            ),
          ),
        ),
      },
    ],
    hard: [
      {
        key: "use-the-unrounded-capacity-floor",
        cases: [
          [799, 658, 120],
          [741, 623, 120],
          [959, 802, 120],
          [712, 619, 115],
          [824, 689, 120],
        ].map(([cash = 0, service = 0, floor = 0]) => {
          const passes = cash * 100 >= service * floor;
          return both(
            t(
              `The case has ${cash} thousand VND cash available and ${service} thousand scheduled debt service in one test period. The policy requires coverage of at least ${en.format(floor / 100)} before rounding. Other gates pass. Which two statements apply?`,
              `Hồ sơ có ${cash} nghìn đồng dùng được và phải trả ${service} nghìn trong cùng kỳ thử. Chính sách yêu cầu hệ số ít nhất ${vi.format(floor / 100)} trước làm tròn. Các điều kiện khác đạt. Hai nhận định nào đúng?`,
            ),
            t(
              `The decision ratio is ${cash}/${service}, compared without rounding.`,
              `Hệ số để quyết định là ${cash}/${service}, đem so trước làm tròn.`,
            ),
            passes
              ? t(
                  "It passes this floor and may proceed to independent review, not disbursement.",
                  "Đạt ngưỡng này, được chuyển rà độc lập chứ chưa giải ngân.",
                )
              : t(
                  "It does not clear the floor, even if a rounded display appears close.",
                  "Không đạt ngưỡng, dù số đã làm tròn để trình bày có vẻ gần.",
                ),
            t(
              "Use the visible one-decimal number instead of the exact ratio.",
              "Dùng số hiển thị một chữ số thập phân thay hệ số thật.",
            ),
            t(
              "The calculation itself disburses the amount requested.",
              "Chính phép tính giải ngân số tiền đã xin.",
            ),
          );
        }),
      },
      {
        key: "compare-dated-payments-and-total-cost",
        cases: [
          [13, 4, 7.8, 6.1],
          [12, 3.8, 7.3, 5.9],
          [10, 3.2, 6.4, 4.95],
          [15, 4.8, 8.5, 7.3],
          [14, 4.2, 8.1, 6.8],
        ].map(([cash = 0, current = 0, short = 0, long = 0]) =>
          both(
            t(
              `A shop expects stressed cash of ${en.format(cash)} million VND per month and existing debt service of ${en.format(current)}. Option X adds three monthly installments of ${en.format(short)}; Y adds four of ${en.format(long)}. Which two comparisons are valid before choosing?`,
              `Quầy dự kiến tiền dùng được trong kịch bản bất lợi là ${vi.format(cash)} triệu đồng/tháng, nợ cũ đến hạn ${vi.format(current)} triệu. X thêm ba kỳ ${vi.format(short)} triệu; Y thêm bốn kỳ ${vi.format(long)} triệu. Hai phép so nào dùng được trước khi chọn?`,
            ),
            t(
              `Y improves monthly coverage and costs ${en.format(4 * long - 3 * short)} million VND more in total payments on the proposed debt.`,
              `Y làm hệ số tháng tốt hơn và tốn thêm ${vi.format(4 * long - 3 * short)} triệu đồng tổng tiền trả khoản mới.`,
            ),
            t(
              "Review dated cash and final approval before saying the borrower can switch safely.",
              "Kiểm dòng tiền theo ngày và quyền duyệt trước khi nói khách có thể đổi lịch an toàn.",
            ),
            t(
              "The lower payment per month proves that Y costs less overall.",
              "Trả mỗi tháng thấp hơn chứng minh Y tốn ít hơn cả kỳ.",
            ),
            t(
              "Existing debt can be omitted because each proposal is for new money.",
              "Có thể bỏ nợ cũ vì mỗi đề nghị đều là khoản mới.",
            ),
          ),
        ),
      },
      {
        key: "test-projected-exposure-before-commitment",
        cases: [
          [240, 72, 32, 35],
          [400, 122, 66, 38],
          [180, 52, 30, 36],
          [300, 90, 52, 39],
          [500, 140, 100, 38],
        ].map(([portfolio = 0, connected = 0, loan = 0, cap = 0]) => {
          const share = (connected + loan) / (portfolio + loan);
          return both(
            t(
              `A portfolio has ${portfolio} million VND outstanding, including ${connected} exposed to one shared buyer. The proposal adds ${loan} to that same dependency group. Its cap is ${cap}%. The applicant passes individual capacity. What should the decision log show?`,
              `Danh mục có ${portfolio} triệu đồng dư nợ, gồm ${connected} triệu phụ thuộc cùng một bên mua. Đề nghị thêm ${loan} triệu vào cùng nhóm phụ thuộc. Trần nhóm là ${cap}%. Hồ sơ riêng đạt khả năng trả. Sổ quyết định nên ghi gì?`,
            ),
            t(
              `Projected share is ${connected + loan}/${portfolio + loan} (about ${en.format(100 * share)}%).`,
              `Tỷ trọng dự kiến là ${connected + loan}/${portfolio + loan} (khoảng ${vi.format(100 * share)}%).`,
            ),
            share > cap / 100
              ? t(
                  "The proposal breaches the cap despite passing individual capacity.",
                  "Khoản đề xuất vượt trần dù đạt khả năng trả riêng.",
                )
              : t(
                  "The share alone does not breach the cap; approval is separate.",
                  "Chỉ xét tỷ trọng thì chưa vượt trần; phê duyệt là việc riêng.",
                ),
            t(
              `Use ${connected + loan}/${portfolio} without adding the new loan to total exposure.`,
              `Dùng ${connected + loan}/${portfolio}, không cộng khoản mới vào tổng dư nợ.`,
            ),
            t(
              "Individual capacity automatically waives every portfolio limit.",
              "Đạt khả năng trả riêng tự động bỏ qua mọi giới hạn danh mục.",
            ),
          );
        }),
      },
      {
        key: "audit-a-change-in-the-policy-result",
        cases: [
          [
            t(
              "A benchmark compares an authorized statement with an undisclosed estimate.",
              "So sao kê được phép dùng với một số ước lượng không ghi nguồn.",
            ),
            t(
              "Label the two evidence sources and require a comparable verified basis before using the estimate.",
              "Ghi rõ hai nguồn, yêu cầu cơ sở xác minh tương đương trước khi dùng số ước.",
            ),
            t(
              "Do not silently change the policy outcome from unverified evidence.",
              "Không âm thầm đổi kết quả chính sách dựa trên số chưa xác minh.",
            ),
          ],
          [
            t(
              "A provider reports twice as many missing files in one segment as in another.",
              "Nguồn báo nhóm này thiếu tệp gấp đôi nhóm khác.",
            ),
            t(
              "Check coverage and compatibility of the required source by segment.",
              "Kiểm độ phủ và khả năng cung cấp nguồn cần dùng theo từng nhóm.",
            ),
            t(
              "Compare authorized alternatives before attributing the difference to repayment behavior.",
              "So chứng từ thay thế được phép trước khi quy chênh lệch cho hành vi trả nợ.",
            ),
          ],
          [
            t(
              "A late copy claims to revise proposed debt payments after screening yesterday.",
              "Bản đến muộn ghi sửa khoản phải trả dự kiến sau khi đã sàng lọc hôm qua.",
            ),
            t(
              "Verify who issued the revised terms and their effective date.",
              "Kiểm ai phát hành điều khoản mới và ngày hiệu lực.",
            ),
            t(
              "Retain the previous screening record and rerun with verified terms.",
              "Giữ bản sàng lọc cũ rồi tính lại bằng điều khoản xác minh.",
            ),
          ],
          [
            t(
              "A staff member approved a permitted exception but did not record the original failure.",
              "Nhân viên cho ngoại lệ được phép nhưng không ghi điều kiện gốc đã trượt.",
            ),
            t(
              "Reconstruct and record the original result and evidence.",
              "Khôi phục và ghi kết quả gốc cùng chứng từ.",
            ),
            t(
              "Verify decision authority and follow-up without changing the measured input.",
              "Xác minh thẩm quyền và việc theo dõi, không sửa số đã đo.",
            ),
          ],
          [
            t(
              "The stress result uses annual PD from one source and a short-horizon probability from another.",
              "Kết quả bất lợi dùng PD năm từ một nguồn và xác suất kỳ ngắn từ nguồn khác.",
            ),
            t(
              "Confirm a common horizon and default definition before comparing.",
              "Xác nhận cùng kỳ và cách định nghĩa vỡ nợ trước khi so.",
            ),
            t(
              "Document exposure and recovery assumptions under each coherent scenario.",
              "Ghi giả định dư nợ và thu hồi của mỗi kịch bản nhất quán.",
            ),
          ],
        ].map(([s, a, b]) =>
          both(
            t(
              `${s![0]} Which two actions make the file auditable?`,
              `${s![1]} Hai việc nào giúp hồ sơ kiểm lại được?`,
            ),
            a!,
            b!,
            t(
              "Record the more favorable result and remove conflicting evidence.",
              "Giữ kết quả thuận lợi rồi bỏ bằng chứng mâu thuẫn.",
            ),
            t(
              "Replace the reviewer with an automatic release of funds.",
              "Thay người rà bằng tự động chuyển tiền.",
            ),
          ),
        ),
      },
    ],
    match: [
      [
        t(
          "Borrower cash after operating expenses and before installments",
          "Tiền sau chi hoạt động, trước khi trả từng kỳ",
        ),
        t(
          "Source for the ordinary repayment capacity check",
          "Nguồn dùng để kiểm khả năng trả thông thường",
        ),
      ],
      [
        t(
          "Amounts already owed on other loans in the same period",
          "Số đã đến hạn ở khoản vay khác cùng kỳ",
        ),
        t(
          "Existing debt service in the denominator",
          "Nợ cũ đến hạn thuộc mẫu số",
        ),
      ],
      [
        t(
          "A letter from an appointed officer deciding a reviewed file",
          "Văn bản người được chỉ định quyết định hồ sơ đã rà",
        ),
        t(
          "Approval evidence, separate from payment",
          "Bằng chứng phê duyệt, riêng với chuyển tiền",
        ),
      ],
      [
        t(
          "Expected fraction lost only if default occurs",
          "Tỷ lệ dự kiến mất nếu có vỡ nợ",
        ),
        t("Loss given default", "Tỷ lệ tổn thất khi vỡ nợ"),
      ],
      [
        t(
          "Rules explicitly accept this verified statement format",
          "Quy tắc ghi rõ nhận định dạng sao kê đã xác minh này",
        ),
        t("Permitted evidence substitute", "Chứng từ thay thế được phép"),
      ],
      [
        t(
          "A file waits because essential records are incomplete",
          "Hồ sơ chờ vì thiếu chứng từ thiết yếu",
        ),
        t("Referral for evidence", "Chuyển kiểm thêm chứng từ"),
      ],
    ],
    diagnose: [
      [
        t(
          "Gross orders are used as cash collected",
          "Dùng tổng đơn làm tiền đã thu",
        ),
        t(
          "Reconcile to evidenced receipts and their dates",
          "Đối chiếu khoản thu có chứng từ và ngày",
        ),
      ],
      [
        t(
          "One favorable month hides an unaffordable final installment",
          "Một tháng tốt che khoản cuối không thể trả",
        ),
        t(
          "Evaluate the whole payment calendar, including the weakest month",
          "Xét toàn bộ lịch, kể cả tháng yếu nhất",
        ),
      ],
      [
        t(
          "A collateral claim replaces a capacity check",
          "Dùng tài sản bảo đảm thay bước kiểm khả năng trả",
        ),
        t(
          "Test normal repayment separately from recovery in default",
          "Kiểm trả thường kỳ riêng với thu hồi khi vỡ nợ",
        ),
      ],
      [
        t(
          "A recorded exception changes the original metric",
          "Cho ngoại lệ rồi sửa số gốc",
        ),
        t(
          "Keep the original metric and document the permission to depart",
          "Giữ số ban đầu và ghi quyền cho phép khác quy tắc",
        ),
      ],
      [
        t(
          "A ratio is accepted after rounding up to the threshold",
          "Hệ số chỉ đạt do làm tròn lên ngưỡng",
        ),
        t(
          "Compare the exact ratio before formatting it",
          "So hệ số thật trước khi định dạng",
        ),
      ],
      [
        t(
          "A larger loan is tested using the old installment amount",
          "Tính khoản vay lớn hơn bằng kỳ trả cũ",
        ),
        t(
          "Verify a dated repayment schedule for the proposed terms",
          "Xác minh lịch trả có ngày theo điều khoản đề xuất",
        ),
      ],
    ],
  },
);
