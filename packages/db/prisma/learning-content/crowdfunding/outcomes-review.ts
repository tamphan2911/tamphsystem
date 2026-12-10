import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
} from "../large-scale-data-analytics/review-builder";
import { crowdCourseId, t } from "./model";
import { crowdOutcomes } from "./outcomes";

const pilots = [
  {
    name: t("North pilot", "Đợt thử khu Bắc"),
    n: 40,
    funded: 24,
    delivered: 18,
    missing: 4,
    start: 30,
    end: 44,
    otherStart: 40,
    otherEnd: 48,
    score: 82,
  },
  {
    name: t("Hill pilot", "Đợt thử vùng Đồi"),
    n: 50,
    funded: 30,
    delivered: 20,
    missing: 5,
    start: 35,
    end: 52,
    otherStart: 45,
    otherEnd: 53,
    score: 76,
  },
  {
    name: t("River pilot", "Đợt thử vùng Sông"),
    n: 25,
    funded: 20,
    delivered: 15,
    missing: 2,
    start: 24,
    end: 39,
    otherStart: 36,
    otherEnd: 46,
    score: 68,
  },
  {
    name: t("Garden pilot", "Đợt thử vùng Vườn"),
    n: 80,
    funded: 40,
    delivered: 32,
    missing: 8,
    start: 46,
    end: 51,
    otherStart: 37,
    otherEnd: 45,
    score: 61,
  },
  {
    name: t("Harbor pilot", "Đợt thử vùng Cảng"),
    n: 100,
    funded: 60,
    delivered: 45,
    missing: 10,
    start: 40,
    end: 55,
    otherStart: 45,
    otherEnd: 57,
    score: 57,
  },
] as const;
const family = (
  key: string,
  build: (p: (typeof pilots)[number]) => Choice,
) => ({
  key,
  cases: pilots.map(build),
});
const pct = (n: number, d: number) => Math.round((100 * n) / d);
const rate = (r: number) => t(r + "%", r + "%");
const pair = (a: string, av: string, b: string, bv: string) =>
  [t(a, av), t(b, bv)] as const;

export function crowdOutcomesPool() {
  return analyticsPool(crowdCourseId + "-" + crowdOutcomes.key, {
    easy: [
      family(
        "reach-versus-delivery",
        ({ name: [en, vi], n, funded, delivered }) =>
          one(
            t(
              en +
                ": " +
                n +
                " eligible campaigns closed, " +
                funded +
                " funded, and " +
                delivered +
                " of the funded campaigns delivered on time. What percentage both funded and delivered among all eligible launches? Round to the nearest percent.",
              vi +
                ": có " +
                n +
                " chiến dịch đủ điều kiện đã đóng, " +
                funded +
                " đạt mục tiêu và " +
                delivered +
                " trong số đạt đã giao đúng hạn. Trong toàn bộ chiến dịch đủ điều kiện, bao nhiêu phần trăm vừa đạt vừa giao đúng hạn? Làm tròn đến phần trăm nguyên.",
            ),
            rate(pct(delivered, n)),
            rate(pct(funded, n)),
            rate(pct(delivered, funded)),
            rate(100),
          ),
      ),
      family("review-timestamp", ({ name: [en, vi], score }) =>
        one(
          t(
            en +
              " scored a borrower " +
              score +
              " on day 6 for a payment due on day 20. Which proposed variable could be used in the score on day 6?",
            vi +
              " chấm người vay " +
              score +
              " điểm vào ngày 6 cho khoản đến hạn ngày 20. Đầu vào nào có thể dùng để tính điểm ở ngày 6?",
          ),
          t(
            "Repayments already settled by the end of day 5.",
            "Các khoản đã thanh toán xong đến hết ngày 5.",
          ),
          t(
            "Balance outstanding at the end of day 20.",
            "Số còn nợ cuối ngày 20.",
          ),
          t(
            "The disposition of an appeal first filed on day 9.",
            "Kết quả xử lý đơn khiếu nại nộp lần đầu ngày 9.",
          ),
          t(
            "Number of reminders received on days 10–19.",
            "Số lời nhắc nhận được từ ngày 10 đến 19.",
          ),
        ),
      ),
      family("public-count-coverage", ({ name: [en, vi], n, missing }) =>
        one(
          t(
            en +
              " tracks public mentions for " +
              n +
              " projects. The source is not observable for " +
              missing +
              " projects. How should their count be stored?",
            vi +
              " theo dõi lượt nhắc công khai của " +
              n +
              " chiến dịch. Không lấy được nguồn ở " +
              missing +
              " trường hợp. Nên lưu số đếm của các trường hợp đó thế nào?",
          ),
          t(
            "Missing, with an explicit reason for no coverage.",
            "Để thiếu và ghi rõ lý do không có dữ liệu.",
          ),
          t(
            "Confirmed zero because no value arrived.",
            "Ghi đã xác minh bằng 0 vì không nhận được dữ liệu.",
          ),
          t(
            "Equal to the largest observed count.",
            "Ghi bằng số lớn nhất đã quan sát.",
          ),
          t(
            "Equal to the number of known defaults.",
            "Ghi bằng số vỡ nợ đã biết.",
          ),
        ),
      ),
      family("edge-event", ({ name: [en, vi], missing }) =>
        one(
          t(
            en +
              " already has one settled contribution from P. P now settles another distinct contribution of " +
              missing +
              " million VND to that same campaign. What happens to the number of unique backers?",
            vi +
              " đã có một khoản góp của P thanh toán xong. P vừa góp thêm khoản riêng " +
              missing +
              " triệu vào cùng chiến dịch. Số người góp khác nhau thay đổi thế nào?",
          ),
          t(
            "It stays unchanged because P already had an edge.",
            "Không đổi vì P đã có liên kết với chiến dịch.",
          ),
          t(
            "It rises by one because the provider issued a reference.",
            "Tăng một vì bên thanh toán cấp mã giao dịch mới.",
          ),
          t("It rises by the amount paid.", "Tăng đúng bằng số tiền góp."),
          t(
            "It falls by one because the second payment replaces the first.",
            "Giảm một vì khoản thứ hai thay khoản đầu.",
          ),
        ),
      ),
    ],
    medium: [
      family("repayment-bounds", ({ name: [en, vi], n, delivered, missing }) =>
        both(
          t(
            en +
              " has " +
              n +
              " due loans, " +
              delivered +
              " verified on time, and " +
              missing +
              " unknown. The rest are verified late. Which two full-cohort bounds are correct? Round to the nearest percent.",
            vi +
              " có " +
              n +
              " khoản đã đến hạn, " +
              delivered +
              " xác minh đúng hạn và " +
              missing +
              " chưa rõ. Số còn lại đã xác minh trễ. Hai giới hạn nào đúng trên cả nhóm? Làm tròn đến phần trăm nguyên.",
          ),
          t(
            "The minimum compatible rate is " + pct(delivered, n) + "%.",
            "Mức thấp nhất phù hợp với dữ liệu là " + pct(delivered, n) + "%.",
          ),
          t(
            "The maximum compatible rate is " +
              pct(delivered + missing, n) +
              "%.",
            "Mức cao nhất phù hợp với dữ liệu là " +
              pct(delivered + missing, n) +
              "%.",
          ),
          t(
            "The minimum is 0% because the unknown cases might all be late.",
            "Mức thấp nhất là 0% vì các khoản chưa rõ có thể đều trễ.",
          ),
          t(
            "The maximum is 100% because the unknown cases might all be on time.",
            "Mức cao nhất là 100% vì các khoản chưa rõ có thể đều đúng hạn.",
          ),
        ),
      ),
      family("funding-scale", ({ name: [en, vi], n, funded }) =>
        both(
          t(
            en +
              " first had " +
              n +
              " launches with " +
              funded +
              " funded. Next period launches doubled and funded count rose by only 50%. Total collected also rose. Which two statements follow?",
            vi +
              " ban đầu có " +
              n +
              " chiến dịch mở, trong đó " +
              funded +
              " đạt mục tiêu. Kỳ sau số mở gấp đôi nhưng số đạt chỉ tăng 50%. Tổng tiền thu cũng tăng. Hai nhận định nào đúng?",
          ),
          t("The number funded rose.", "Số chiến dịch đạt tăng."),
          t(
            "The share funded fell because the denominator grew faster.",
            "Tỷ lệ đạt giảm vì mẫu số tăng nhanh hơn.",
          ),
          t(
            "The chance of obtaining funding must have increased because volume rose.",
            "Khả năng huy động đủ chắc chắn tăng vì tổng tiền tăng.",
          ),
          t(
            "The funded share is unchanged because both counts rose.",
            "Tỷ lệ đạt không đổi vì cả hai số đếm cùng tăng.",
          ),
        ),
      ),
      family("review-capacity", ({ name: [en, vi], score }) =>
        both(
          t(
            en +
              " locked " +
              score +
              " as its cutoff and can review four loans. Six later loans reach the cutoff; two of the four highest-ranked loans are late. A stable tie-break was defined. Which two figures describe the deployed rule?",
            vi +
              " đã chốt ngưỡng " +
              score +
              " và chỉ rà soát được bốn khoản. Nhóm sau có sáu khoản đạt ngưỡng; hai trong bốn khoản đứng đầu trả trễ. Cách xử lý bằng điểm đã được chốt. Hai con số nào mô tả quy tắc thực sự dùng?",
          ),
          t("Four loans are selected.", "Bốn khoản được chọn."),
          t(
            "Precision among selected loans is 50%.",
            "Trong số được chọn, 50% thực sự trễ.",
          ),
          t(
            "All six eligible loans were selected.",
            "Cả sáu khoản đạt ngưỡng đều được chọn.",
          ),
          t(
            "Precision is 2 / 6 because all six counted as selected.",
            "Precision là 2 / 6 vì tính cả sáu khoản là đã chọn.",
          ),
        ),
      ),
      family("network-reading", ({ name: [en, vi], missing }) =>
        both(
          t(
            en +
              " sees A backed by P and Q, and B backed by P and R. P contributes " +
              missing +
              " million again to A through a new settled transaction. Which two statements hold?",
            vi +
              " thấy A có P và Q góp, B có P và R góp. P góp thêm " +
              missing +
              " triệu cho A bằng giao dịch mới đã thanh toán. Hai kết luận nào đúng?",
          ),
          t(
            "The shared-backer ratio across the combined set remains 1 / 3.",
            "Tỷ lệ chung trên danh sách gộp vẫn là 1 / 3.",
          ),
          t(
            "The amount on P's connection to A increases.",
            "Số tiền trên liên kết P với A tăng.",
          ),
          t(
            "A has three distinct backers now.",
            "A nay có ba người góp khác nhau.",
          ),
          t(
            "The number of shared backers doubles.",
            "Số người góp chung tăng gấp đôi.",
          ),
        ),
      ),
    ],
    hard: [
      family("effort-versus-value", ({ name: [en, vi], missing }) =>
        both(
          t(
            en +
              " compares two feasible rules. The new one contacts " +
              missing * 2 +
              " more people, of whom " +
              missing +
              " would otherwise pay late. Each contact costs 40 thousand VND; only contacts to borrowers who would otherwise pay late have an assumed benefit. These are retrospective targeting counts, with no contact actually made. Which two claims follow?",
            vi +
              " so hai quy tắc vừa năng lực. Quy tắc mới liên hệ thêm " +
              missing * 2 +
              " người, trong đó " +
              missing +
              " người vốn sẽ trả trễ. Mỗi lượt tốn 40 nghìn đồng; giả định chỉ liên hệ đúng người sẽ trễ mới có lợi ích. Số đếm tính lại từ hồ sơ cũ, chưa thực sự liên hệ. Hai nhận định nào đúng?",
          ),
          t(
            "The extra cost is " + missing * 80 + " thousand VND.",
            "Chi phí thêm là " + missing * 80 + " nghìn đồng.",
          ),
          t(
            "Break-even versus the old rule requires an average benefit of 80 thousand per extra correctly targeted contact.",
            "Muốn hòa vốn so với quy tắc cũ, lợi ích bình quân mỗi lượt liên hệ đúng tăng thêm phải đạt 80 nghìn.",
          ),
          t(
            "The number of extra late loans proves an equal number were prevented.",
            "Số khoản trễ được báo thêm chứng minh đã tránh đúng bằng đó khoản trễ.",
          ),
          t(
            "The extra correctly targeted borrowers need no contacts or costs.",
            "Những người trễ được báo thêm không cần liên hệ và không tốn chi phí.",
          ),
        ),
      ),
      family("assignment-and-adherence", ({ name: [en, vi], n, delivered }) =>
        both(
          t(
            en +
              " randomly assigns " +
              n +
              " borrowers to receive a reminder offer and the same number to no offer. All outcomes are observed. Only " +
              delivered +
              " of those offered open the reminder. Which two statements are appropriate for estimating the effect of offering?",
            vi +
              " phân ngẫu nhiên " +
              n +
              " người vào nhóm gửi lời nhắc và cùng số đó vào nhóm không gửi. Có đủ kết quả. Chỉ " +
              delivered +
              " người trong nhóm được gửi mở xem. Hai nhận định nào phù hợp khi ước tính tác động của việc gửi?",
          ),
          t(
            "Keep those who did not open it in the offered group.",
            "Giữ người không mở trong nhóm được gửi.",
          ),
          t(
            "The contrast compares assigned groups, not the effect of opening the message itself.",
            "Phép so giữa hai nhóm được phân, không đo riêng tác động của việc mở lời nhắc.",
          ),
          t(
            "Move each non-opener to the control group.",
            "Chuyển mọi người không mở sang nhóm đối chiếu.",
          ),
          t(
            "Compare only people who opened it with every member of the control group and call that randomized.",
            "Chỉ so người mở với cả nhóm đối chiếu rồi gọi phép so đó là ngẫu nhiên.",
          ),
        ),
      ),
      family(
        "comparison-change",
        ({ name: [en, vi], start, end, otherStart, otherEnd }) => {
          const difference = end - start - (otherEnd - otherStart);
          return both(
            t(
              en +
                " moved from " +
                start +
                "% to " +
                end +
                "% funded; the comparison moved from " +
                otherStart +
                "% to " +
                otherEnd +
                "%. A fair began only in the pilot region at rollout. Which two claims are supported?",
              vi +
                " có tỷ lệ đạt tăng từ " +
                start +
                "% lên " +
                end +
                "%; nhóm đối chiếu từ " +
                otherStart +
                "% lên " +
                otherEnd +
                "%. Hội chợ bắt đầu lúc triển khai và chỉ diễn ra ở khu thử. Hai nhận định nào có căn cứ?",
            ),
            t(
              "The pilot change minus comparison change is " +
                difference +
                " percentage points.",
              "Lấy mức đổi của nhóm thử trừ nhóm đối chiếu được " +
                difference +
                " điểm phần trăm.",
            ),
            t(
              "A concurrent local fair may break the counterfactual comparison.",
              "Hội chợ cùng thời điểm có thể làm nhóm đối chiếu không còn thích hợp.",
            ),
            t(
              "The entire change in the pilot rate has been identified as a causal effect.",
              "Đã xác định toàn bộ phần thay đổi của nhóm thử là tác động của chính sách.",
            ),
            t(
              "Different starting levels mean the two changes cannot be calculated.",
              "Mức ban đầu khác nhau nên không tính được hai mức thay đổi.",
            ),
          );
        },
      ),
      family(
        "check-missing-ranking",
        ({ name: [en, vi], n, delivered, missing }) => {
          const competitor = pct(delivered + Math.floor(missing / 2), n);
          return both(
            t(
              en +
                " has " +
                n +
                " due loans and " +
                delivered +
                " known on-time outcomes. " +
                missing +
                " outcomes are missing. A rival with complete records achieved about " +
                competitor +
                "%. Which two claims are justified?",
              vi +
                " có " +
                n +
                " khoản đến hạn, xác minh " +
                delivered +
                " đúng hạn, còn " +
                missing +
                " khoản chưa rõ. Nguồn thứ hai có đủ hồ sơ và đạt khoảng " +
                competitor +
                "%. Hai nhận định nào có căn cứ?",
            ),
            t(
              "The rival result is inside bounds compatible with the pilot data.",
              "Tỷ lệ nguồn thứ hai nằm trong khoảng còn có thể xảy ra của nhóm thử.",
            ),
            t(
              "Recovering missing outcomes could change which group leads.",
              "Tìm lại hồ sơ thiếu có thể làm thay đổi nhóm dẫn trước.",
            ),
            t(
              "The rival necessarily leads because all missing outcomes count as late.",
              "Nguồn thứ hai chắc chắn cao hơn vì cứ thiếu dữ liệu là tính trễ.",
            ),
            t(
              "The difference proves that the channels themselves cause different repayment.",
              "Chênh lệch chứng minh nguồn hồ sơ tự nó làm đổi kết quả trả nợ.",
            ),
          );
        },
      ),
      family("selection-is-not-coverage", ({ name: [en, vi], missing }) =>
        both(
          t(
            en +
              " selects " +
              missing +
              " loans out of 12 from each of two channels. Among selected, two loans from each channel are late. There are 3 late loans total in channel A and 6 in channel B. Which two observations are true?",
            vi +
              " chọn " +
              missing +
              " trong 12 khoản ở mỗi nguồn. Trong nhóm được chọn, mỗi nguồn có hai khoản trễ. Tổng khoản trễ là ba ở nguồn A và sáu ở nguồn B. Hai nhận định nào đúng?",
          ),
          t("The selected fractions are equal.", "Tỷ lệ được chọn bằng nhau."),
          t(
            "Recall in A is 2 / 3, while B is 2 / 6.",
            "Recall ở A là 2 / 3; ở B là 2 / 6.",
          ),
          t(
            "Equal selected fractions guarantee equal recall.",
            "Tỷ lệ được chọn bằng nhau bảo đảm recall bằng nhau.",
          ),
          t(
            "The counts prove the effects of a phone call for borrowers in both groups.",
            "Các số đếm chứng minh tác động của cuộc gọi ở cả hai nguồn.",
          ),
        ),
      ),
      family("alternative-data-test", ({ name: [en, vi], score }) =>
        both(
          t(
            en +
              " wants to add public mentions to a score with cutoff " +
              score +
              ". A later export includes posts after repayment, and several organizers have no observable account. Which two changes make the comparison credible?",
            vi +
              " muốn thêm lượt nhắc công khai vào điểm có ngưỡng " +
              score +
              ". Bản xuất sau gồm bài đăng sau khi trả nợ; một số bên tổ chức không có nguồn quan sát được. Hai thay đổi nào làm phép so đáng tin hơn?",
          ),
          t(
            "Rebuild features using only data available before review.",
            "Dựng lại đầu vào chỉ từ dữ liệu có trước khi rà soát.",
          ),
          t(
            "Compare against a verified-data baseline on the same later cohort and report coverage by group.",
            "So với cách dùng dữ liệu đã xác minh trên cùng nhóm về sau và báo độ bao phủ theo từng nhóm.",
          ),
          t(
            "Fill all missing mentions with confirmed zeros.",
            "Thay mọi ô thiếu bằng số 0 được coi là đã xác minh.",
          ),
          t(
            "Pick the test subset after seeing whose predictions improved.",
            "Chọn tập kiểm tra sau khi xem kết quả của ai được cải thiện.",
          ),
        ),
      ),
      family("decision-time-and-reconciled-feature", ({ name: [en, vi], n }) =>
        both(
          t(
            en +
              " evaluates a signal at noon. The only receipt visible then is " +
              n +
              " million VND. At 13:00 it is corrected down by 3, and another receipt worth 5 that happened at 11:30 is recorded for the first time. Both receipts happened before noon. Which two values are appropriate?",
            vi +
              " tính một biến lúc 12:00. Khoản thu duy nhất đã ghi lúc đó là " +
              n +
              " triệu đồng. Lúc 13:00 số này được sửa giảm 3; một khoản khác là 5 phát sinh lúc 11:30 cũng được nhập lần đầu. Cả hai sự kiện đều xảy ra trước 12:00. Hai giá trị nào dùng đúng mục đích?",
          ),
          t(
            "Feature at noon: " + n + ".",
            "Giá trị dùng lúc 12:00: " + n + ".",
          ),
          t(
            "Later reconciliation of events through noon: " + (n + 2) + ".",
            "Đối chiếu về sau cho sự kiện đến 12:00: " + (n + 2) + ".",
          ),
          t(
            "Feature at noon: " + (n + 5) + ".",
            "Giá trị dùng lúc 12:00: " + (n + 5) + ".",
          ),
          t(
            "Later reconciliation of events through noon: " + (n - 3) + ".",
            "Đối chiếu về sau cho sự kiện đến 12:00: " + (n - 3) + ".",
          ),
        ),
      ),
      family("district-weighting-target", ({ name: [en, vi], n }) =>
        both(
          t(
            en +
              " covers two districts with the same endpoint. In the first district " +
              n +
              " out of " +
              n +
              " campaigns reach the endpoint. In the other, " +
              n +
              " out of " +
              4 * n +
              " reach it. Which two summaries are correct?",
            vi +
              " gồm hai khu dùng cùng tiêu chí đạt. Khu đầu có " +
              n +
              " trên " +
              n +
              " chiến dịch đạt, khu kia có " +
              n +
              " trên " +
              4 * n +
              " đạt. Hai cách báo nào đúng?",
          ),
          t(
            "Giving each district equal weight yields 62.5%.",
            "Cho hai khu trọng số như nhau thì được 62,5%.",
          ),
          t(
            "Pooling all campaigns gives a rate of 40%.",
            "Gộp toàn bộ chiến dịch thì được 40%.",
          ),
          t(
            "The rate across all campaigns is 62.5%.",
            "Tỷ lệ trên toàn bộ chiến dịch là 62,5%.",
          ),
          t(
            "Each district counts equally in the pooled calculation.",
            "Khi gộp số chiến dịch, mỗi khu có trọng số ngang nhau.",
          ),
        ),
      ),
    ],
    match: [
      pair(
        "More VND collected, fewer funded per eligible launch",
        "Tiền thu nhiều hơn, tỷ lệ đạt trên số mở thấp hơn",
        "Volume grew while funding success fell",
        "Quy mô tiền tăng nhưng tỷ lệ đạt giảm",
      ),
      pair(
        "Five due loans have no provider confirmation",
        "Năm khoản đến hạn chưa có xác nhận từ bên thanh toán",
        "Incomplete outcome coverage",
        "Chưa biết kết quả của toàn bộ nhóm",
      ),
      pair(
        "Repayment notes written one week after selection",
        "Ghi chú trả nợ lập một tuần sau khi chọn hồ sơ",
        "Information not available at the decision",
        "Thông tin chưa có lúc quyết định",
      ),
      pair(
        "One backer has settled payments to both campaigns",
        "Một người có khoản đã thanh toán cho cả hai chiến dịch",
        "A shared vertex in the two-part network",
        "Một người góp chung trong mạng hai phía",
      ),
      pair(
        "No source data because collection stopped",
        "Không có dữ liệu vì việc thu thập bị gián đoạn",
        "Missing input, not a confirmed zero",
        "Thiếu đầu vào, không phải số 0 đã xác minh",
      ),
      pair(
        "Two regions change at the same rate before rollout",
        "Hai khu thay đổi cùng mức trước triển khai",
        "Supporting evidence about prior trends, not proof of a counterfactual",
        "Bằng chứng về xu hướng trước đó, không chứng minh điều gì sẽ xảy ra nếu không can thiệp",
      ),
    ],
    diagnose: [
      pair(
        "A campaign is still open on the funding cutoff date",
        "Chiến dịch còn mở tại ngày chốt số liệu huy động",
        "Exclude it from the closed cohort and label it as pending",
        "Không tính vào nhóm đã đóng và ghi còn chờ",
      ),
      pair(
        "Six clear the frozen cutoff but only four can be reviewed",
        "Sáu hồ sơ đạt ngưỡng đã chốt nhưng chỉ xem được bốn",
        "Use the ordered capacity rule and retain both counts",
        "Áp thứ tự trong giới hạn xử lý và lưu cả hai số đếm",
      ),
      pair(
        "One severe weather event affects only the rollout region",
        "Đợt thời tiết cực đoan chỉ ảnh hưởng khu triển khai",
        "Investigate a contemporaneous shock to the comparison",
        "Kiểm tra cú sốc cùng thời điểm làm sai lệch phép so",
      ),
      pair(
        "One provider contribution appears twice with the same reference",
        "Một khoản góp xuất hiện hai lần cùng mã giao dịch",
        "Deduplicate the event before summing edge weights",
        "Loại dòng sự kiện trùng trước khi cộng tiền trên liên kết",
      ),
      pair(
        "The earlier dataset excluded borrowers without known payment history",
        "Tệp cũ loại người vay chưa có lịch sử thanh toán đã biết",
        "Report the selection boundary before generalizing",
        "Nêu rõ phạm vi chọn mẫu trước khi áp kết luận rộng hơn",
      ),
      pair(
        "Missing mention counts cluster among first-time organizers",
        "Số lượt nhắc bị thiếu chủ yếu ở bên mới tổ chức",
        "Compare the collection and error rates across organizer groups",
        "So độ bao phủ và tỷ lệ sai giữa các nhóm tổ chức",
      ),
    ],
  });
}

export function crowdOutcomesReview() {
  const pool = crowdOutcomesPool();
  return composeAssessment(pool.id + "-review", [pool], "SECTION_REVIEW");
}
