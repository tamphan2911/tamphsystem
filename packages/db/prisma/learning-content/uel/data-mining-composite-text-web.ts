import { p, type CompositeCases } from "./data-mining-composite-types";

export const miningCompositeTextWeb = {
  web: [
    (n) => ({
      input: p(
        `A permitted export contains weekly category totals and contact details of ${100 + n} sellers. The comparison only needs publishing week, category and number of listings.`,
        `Tệp được phép dùng có số tin theo nhóm hàng và tuần, cùng thông tin liên hệ của ${100 + n} người bán. Phép so chỉ cần tuần đăng, nhóm hàng và số tin.`,
      ),
      result: p(
        "Retain the three aggregate fields and exclude contact details.",
        "Giữ ba trường tổng hợp và bỏ thông tin liên hệ.",
      ),
      check: p(
        "Record source permission, date and purpose in the manifest.",
        "Ghi quyền sử dụng nguồn, ngày và mục đích vào bảng theo dõi.",
      ),
      errors: [
        p(
          "Retain seller contact details in case a later question needs them.",
          "Giữ thông tin liên hệ phòng khi câu hỏi sau cần dùng.",
        ),
        p(
          "The export date and permitted purpose no longer matter once the file exists.",
          "Khi đã có tệp thì không cần ghi ngày xuất và mục đích được phép.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `Clicks are (E1,S1), (E1,S1), (E2,S1) and (E${n + 3},S2), with event and session IDs respectively. The first two rows are confirmed retries.`,
        `Các lượt nhấp là (E1;S1), (E1;S1), (E2;S1) và (E${n + 3};S2), lần lượt ghi mã sự kiện và mã phiên. Hai dòng đầu là gửi lại đã xác nhận.`,
      ),
      result: p(
        "Reconciliation leaves three click events in two sessions.",
        "Sau đối chiếu còn ba sự kiện nhấp trong hai phiên.",
      ),
      check: p(
        "Deduplicate retries using event ID, then count unique session IDs separately.",
        "Loại bản gửi lại theo mã sự kiện rồi đếm mã phiên riêng.",
      ),
      errors: [
        p(
          "Deduplicate on session ID to recover three unique click events.",
          "Loại lặp theo mã phiên để thu được ba sự kiện nhấp khác nhau.",
        ),
        p(
          "Report four independent events because four rows were exported.",
          "Báo bốn sự kiện độc lập vì tệp có bốn dòng.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `A product appears as ${17 + n} in a dollar export and ${100 * (17 + n)} in a later cents export. Both records refer to the same item, with the units confirmed.`,
        `Cùng mặt hàng có giá ${17 + n} trong tệp tính đô la và ${100 * (17 + n)} trong tệp kỳ sau tính xu. Đã xác nhận đúng mặt hàng và đơn vị.`,
      ),
      result: p(
        "The apparent jump disappears after conversion.",
        "Mức tăng tưởng như có sẽ biến mất khi đổi đơn vị.",
      ),
      check: p(
        "Record each file's version and original unit before putting it on the same chart.",
        "Ghi phiên bản và đơn vị gốc của mỗi tệp trước khi vẽ chung.",
      ),
      errors: [
        p(
          "The measured price rose by a factor of 100.",
          "Giá đã tăng gấp 100 lần.",
        ),
        p(
          "Discard the unit labels after appending the original numeric cells without conversion.",
          "Nối các ô số gốc không quy đổi rồi bỏ nhãn đơn vị.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `An eligibility register has ${12 + n} sessions. Outcomes exist for eight, of which three completed. The others are unknown.`,
        `Danh sách có ${12 + n} phiên đủ điều kiện. Tám phiên có kết quả, trong đó ba hoàn tất. Các phiên khác chưa biết.`,
      ),
      result: p(
        `The observed rate is 3/8 and coverage is 8/${12 + n}.`,
        `Tỷ lệ quan sát là 3/8, độ bao phủ 8/${12 + n}.`,
      ),
      check: p(
        `The full-cohort rate could range from 3/${12 + n} to ${7 + n}/${12 + n}.`,
        `Tỷ lệ cả nhóm có thể từ 3/${12 + n} đến ${7 + n}/${12 + n}.`,
      ),
      errors: [
        p(
          "All unknown outcomes are confirmed non-completions.",
          "Mọi phiên chưa biết đều đã xác nhận không hoàn tất.",
        ),
        p(
          "The observed 3/8 guarantees the same rate for the entire cohort.",
          "Tỷ lệ quan sát 3/8 bảo đảm cả nhóm có cùng tỷ lệ.",
        ),
      ],
    }),
  ],
  text: [
    (n) => ({
      input: p(
        `A ticket has an initial message, then after ${n + 2} hours a reply explicitly names the final routing label. We want to route tickets at the instant their first message arrives.`,
        `Phiếu có tin đầu, sau ${n + 2} giờ có phản hồi ghi rõ nhãn phân luồng cuối. Mục tiêu là phân luồng ngay lúc tin đầu đến.`,
      ),
      result: p(
        "Use first-message text only as the input at routing time.",
        "Chỉ dùng nội dung tin đầu làm đầu vào lúc phân luồng.",
      ),
      check: p(
        "Keep the completed routing label separately as a target for later evaluation.",
        "Giữ nhãn phân luồng cuối riêng làm kết quả để đánh giá sau.",
      ),
      errors: [
        p(
          "Use the later reply as a feature because it makes the prediction more accurate.",
          "Dùng phản hồi đến sau làm biến vì dự báo sẽ đúng hơn.",
        ),
        p(
          "Discard the verified target entirely so no evaluation label remains.",
          "Bỏ hẳn nhãn đã xác nhận khiến không còn kết quả để đánh giá.",
        ),
      ],
    }),
    (n) => {
      const phrase = [
        "thu phí",
        "giao hàng",
        "nhận tiền",
        "mở khóa",
        "trừ tiền",
        "đổi mã",
      ][n]!;
      return {
        input: p(
          `A tokenizer compares “không ${phrase}” and “${phrase}” using space-separated tokens. The task depends on whether the action was negated.`,
          `Cách tách theo khoảng trắng xử lý “không ${phrase}” và “${phrase}”. Bài toán cần biết hành động có bị phủ định hay không.`,
        ),
        result: p(
          "The negation token distinguishes the initial token lists.",
          "Từ phủ định phân biệt hai danh sách từ ban đầu.",
        ),
        check: p(
          "Check the retained adjacent pairs to see which action the negation precedes.",
          "Kiểm tra các cặp liền nhau đã giữ để xem từ phủ định đứng trước hành động nào.",
        ),
        errors: [
          p(
            "Drop không; the remaining token lists will still show the negation.",
            "Bỏ không; các từ còn lại vẫn thể hiện phủ định.",
          ),
          p(
            "Treat words and their adjacent order as identical representations.",
            "Coi danh sách từ và thứ tự từ liền nhau là cùng một cách biểu diễn.",
          ),
        ],
      };
    },
    (n) => ({
      input: p(
        `A term occurs four times in one of ${10 + n} training documents and nowhere else. Use IDF=ln(N/DF) without smoothing.`,
        `Một từ xuất hiện bốn lần trong đúng một trong ${10 + n} tài liệu huấn luyện. Dùng IDF=ln(N/DF), không làm trơn.`,
      ),
      result: p(
        "Document frequency is one, not four.",
        "Tần số tài liệu là một, không phải bốn.",
      ),
      check: p(
        `The displayed weight for that document before normalization is 4×ln(${10 + n}).`,
        `Trọng số tài liệu đó trước chuẩn hóa là 4×ln(${10 + n}).`,
      ),
      errors: [
        p(
          "Count four documents just because the word appears four times.",
          "Đếm bốn tài liệu chỉ vì từ xuất hiện bốn lần.",
        ),
        p(
          "Recompute IDF on every incoming test ticket.",
          "Tính lại IDF trên mỗi phiếu kiểm tra mới đến.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `A text model gets ${85 + n}/100 on routine tickets and 3/10 on tickets with negation. The release requirement is at least 60% on each group.`,
        `Mô hình đúng ${85 + n}/100 trên phiếu thường và 3/10 trên phiếu có phủ định. Yêu cầu triển khai là đúng ít nhất 60% ở từng nhóm.`,
      ),
      result: p(
        "The negation group scores only 30% and fails the requirement.",
        "Nhóm phủ định chỉ đạt 30%, không đạt yêu cầu.",
      ),
      check: p(
        "Report the subgroup denominator of ten together with its rate.",
        "Báo mẫu số mười cùng tỷ lệ nhóm.",
      ),
      errors: [
        p(
          "Use only the overall rate and declare that each group passes.",
          "Chỉ dùng tỷ lệ chung rồi kết luận từng nhóm đều đạt.",
        ),
        p(
          "Report the negation group's accuracy as 3/100.",
          "Báo độ chính xác nhóm phủ định là 3/100.",
        ),
      ],
    }),
  ],
} satisfies CompositeCases;
