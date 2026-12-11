import { replicationCapstoneId, replicationCsv } from "./capstone-data";
import { econometricsTwoMaterials as materials } from "./model";

export const replicationCapstone = {
  id: replicationCapstoneId,
  type: "PROJECT" as const,
  estimatedMinutes: 150,
  title: "Capstone: Replicate and audit a phased dispatch policy",
  titleVi: "Bài tổng hợp: tái lập và kiểm tra chính sách điều phối theo đợt",
  content: `## Question and files

An operations team wants to know whether software improved on-time deliveries. Depots A1–A3 started in period 4; B1–B2 started in period 7. C1 and C2 never adopted. N1 never adopted but began receiving diverted parcels from period 7. The diversion also affected its separate manual queue, which did not use the software. Treat these facts as the simulated operating record, not conclusions inferred from a chart.

Download the [depot-period CSV](${materials}/${replicationCsv}) and the [R starter](${materials}/replication-starter-en.r). Save them together. In RStudio, set the working directory to their folder. Each row is one depot in one period. \x60adoption\x60 is first software use (0 means never); \x60adjacent\x60 flags N1; \x60exposed\x60 flags periods affected by diversion. \x60timely\x60 is on-time deliveries per depot per day; \x60manual\x60 is completed manual requests per depot per day. Report both in their own units. No real customer or business data are involved.

## Reproduce the comparison in R

1. Audit depot-period keys, the common calendar, adoption dates, and N1's exposure date. Show who can contribute for groups 4 and 7 at horizons 0, 1, and 2. Use each cohort's period g − 1 as the baseline. In the main analysis, use only C1 and C2 as controls. Explain why different baseline levels do not by themselves violate parallel trends.
2. Compute the six group-time contrasts: each cohort's change since baseline minus the clean controls' change. Confirm the first cell against a group-by-post regression using exactly the same two dates and depots. Report a table with cohort, calendar date, horizon, number of treated and comparison depots, and the estimate. At each horizon pool by the number of treated depots; keep the two cohorts fixed across these three horizons.
3. On a separate analysis copy, wrongly admit N1 as a never-treated control. Predict which cells change, rerun the six contrasts, and compare the change against the manual-outcome contrast for cohort 7 at period 7. Explain why an outcome the software cannot affect can reveal a competing mechanism without automatically measuring bias in another outcome. On a second copy, drop C1 and C2 and keep N1 excluded: report all six cells as unsupported, not zero. Check that the original CSV data are unchanged.
4. Plot the clean and contaminated event profiles on the same axes, with the units and contributors visible. Explain whether differences across horizons can be read as response dynamics in this fixed-cohort exercise. Give one assumption you would investigate before recommending live rollout and explain why these simulated depots cannot establish empirical significance.

::reading-answer
Use these checkpoints only after running your own code. The clean period-4 estimate for cohort 4 is 2 on-time deliveries per depot per day. For cohort 7 at period 7, the clean estimate is 4 and the estimate that wrongly includes N1 is 5. The manual-outcome contrast for that contaminated comparison is 1 request per depot per day. Check the same control rule across your table; these are partial checks, not a completed report.
::end-reading-answer

## Submit

Submit two PDFs: a replication brief (up to three pages) and a separate R evidence appendix. Include all runnable code as selectable text, the run steps, model output, the six-cell table, plot, and altered-input checks. The brief must state your estimand, support, assumptions, limits and recommendation. The instructor awards up to two points each for design and data, correct replication, targeted sensitivity, interpretation, and reproducibility.`,
  contentVi: `## Câu hỏi và tệp dữ liệu

Một nhóm vận hành muốn biết phần mềm có giúp tăng số lượt giao đúng hẹn không. Các điểm A1–A3 bắt đầu ở kỳ 4, B1–B2 ở kỳ 7. C1 và C2 không triển khai. N1 cũng không triển khai, nhưng bắt đầu nhận các kiện chuyển hướng từ kỳ 7. Việc chuyển hướng còn ảnh hưởng luồng xử lý thủ công riêng tại N1; luồng này không dùng phần mềm. Coi đó là thông tin vận hành trong mô phỏng, không phải kết luận suy ra từ đồ thị.

Tải [CSV theo điểm giao nhận và kỳ](${materials}/${replicationCsv}) và [tệp R khởi đầu](${materials}/replication-starter-vi.r), đặt chung một thư mục và chọn thư mục đó làm thư mục làm việc trong RStudio. Mỗi dòng là một điểm giao nhận ở một kỳ. \x60adoption\x60 là kỳ bắt đầu dùng phần mềm (0 nghĩa là không dùng), \x60adjacent\x60 đánh dấu N1, còn \x60exposed\x60 đánh dấu kỳ có ảnh hưởng chuyển hướng. \x60timely\x60 là số lượt giao đúng hẹn mỗi điểm mỗi ngày; \x60manual\x60 là số yêu cầu xử lý thủ công đã hoàn thành mỗi điểm mỗi ngày. Báo đúng đơn vị của từng kết quả. Không có dữ liệu khách hàng hay doanh nghiệp thật.

## Dùng R tái lập phép so sánh

1. Kiểm tra khóa điểm–kỳ, lịch chung, kỳ bắt đầu dùng phần mềm và kỳ N1 chịu chuyển hướng. Chỉ ra đơn vị có thể đóng góp cho nhóm kỳ 4 và nhóm kỳ 7 tại các mốc 0, 1, 2 kể từ lúc bắt đầu. Mỗi nhóm dùng kỳ g − 1 làm mốc. Phân tích chính chỉ dùng C1, C2 làm đối chứng. Giải thích vì sao khác mức ban đầu chưa đủ để nói xu hướng không song song.
2. Tính sáu chênh lệch nhóm–kỳ: mức thay đổi của nhóm triển khai từ mốc trừ mức thay đổi của đối chứng sạch. Với ô đầu, đối chiếu kết quả với hồi quy tương tác nhóm × kỳ sau trên đúng hai kỳ và đúng các điểm đã dùng. Báo bảng gồm nhóm bắt đầu, kỳ lịch, số kỳ từ lúc bắt đầu, số điểm đã can thiệp, số điểm đối chứng và ước lượng. Ở từng mốc, gộp theo số điểm đã can thiệp; giữ cùng hai nhóm qua cả ba mốc.
3. Trên một bản sao, cố ý cho N1 vào nhóm không triển khai. Dự đoán ô nào đổi, chạy lại sáu phép so rồi đối chiếu phần thay đổi với chênh lệch ở luồng thủ công của nhóm kỳ 7 tại kỳ 7. Giải thích vì sao kết quả mà phần mềm không tác động có thể báo yếu tố cạnh tranh nhưng không tự đo sai lệch của một kết quả khác. Trên bản sao thứ hai, bỏ C1, C2 và tiếp tục loại N1: ghi cả sáu ô thiếu đối chứng, không điền 0. Kiểm tra dữ liệu CSV gốc không đổi.
4. Vẽ đường tác động theo mốc cho hai trường hợp đối chứng sạch và đối chứng đã chịu lan tỏa trên cùng trục. Ghi đơn vị và nhóm đóng góp. Giải thích có thể đọc chênh lệch qua các mốc như diễn biến tác động ra sao khi đã giữ cùng hai nhóm. Nêu một giả định cần kiểm tra trước khi khuyến nghị triển khai thật và vì sao mô phỏng không cho kết luận ý nghĩa thống kê thực nghiệm.

::reading-answer
Chỉ dùng các mốc đối chiếu sau khi chạy mã của bạn. Ước lượng sạch cho nhóm kỳ 4 tại kỳ 4 là 2 lượt giao đúng hẹn trên một điểm mỗi ngày. Với nhóm kỳ 7 tại kỳ 7, ước lượng sạch bằng 4, còn đưa nhầm N1 vào thì bằng 5. Chênh lệch luồng thủ công trong phép so bị ảnh hưởng này bằng 1 yêu cầu trên một điểm mỗi ngày. Kiểm tra lại quy tắc chọn đối chứng trong cả bảng; đây chỉ là vài mốc đối chiếu, không phải báo cáo hoàn chỉnh.
::end-reading-answer

## Nộp bài

Nộp hai PDF: báo cáo tái lập (tối đa ba trang) và phụ lục bằng chứng R riêng. Đưa toàn bộ mã chạy được dưới dạng văn bản chọn được, hướng dẫn chạy, kết quả mô hình, bảng sáu ô, đồ thị và kiểm tra trên dữ liệu đã thay đổi. Trong báo cáo, nêu đại lượng đích, dữ liệu đối chứng, giả định, giới hạn và khuyến nghị. Giảng viên chấm tối đa hai điểm cho mỗi mục: thiết kế và dữ liệu, tái lập đúng, kiểm tra độ nhạy có mục đích, diễn giải và khả năng chạy lại.`,
};
