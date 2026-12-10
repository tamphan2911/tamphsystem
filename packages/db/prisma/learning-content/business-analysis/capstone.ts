import { businessAnalysisCapstoneId } from "../../../../../apps/web/sites/learn/lib/projectRules";
import { baPractice } from "./model";

export const businessAnalysisCapstone = {
  id: businessAnalysisCapstoneId,
  type: "PROJECT" as const,
  title: "A decision for River Campus: scale, revise, or hold the pilot",
  titleVi:
    "Quyết định cho cơ sở River: mở rộng, điều chỉnh hay tạm dừng thử nghiệm",
  estimatedMinutes: 130,
  content: `## Your assignment

The sponsor wants to know whether a redesigned acknowledgment and notice service is ready for both campus channels. Write a 500–800 word decision brief and a separate requirements package, in either language. Use the [synthetic pilot claims](${baPractice}/capstone-pilot-claims.csv) and the rules below. Do not include personal information or real claim identifiers.

## 1. Reconcile the evidence

Both cohorts use a matching operational cutoff. Each row is a distinct claim. For timeliness, start with eligible claims already due. With a matched source, 1 means on time and 0 means a confirmed miss. A blank or unmatched notice is unknown. For each cohort report the due eligible count, verified coverage, on-time rate among known outcomes, and the range for the whole due group if unknowns were all late versus all on time. Break out both channels; small groups do not identify causation.

For the independent-approval guardrail, count every eligible override request, whether or not its notice is due. Missing approval in a matched source is a confirmed evidence gap; an unresolved source match is unverified. Both prevent expansion until resolved. Do not use ineligible requests or count notice events as override requests. Identify cases requiring follow-up and what evidence is needed.

## 2. Make a bounded recommendation

Compare continuing the current service with its control gaps repaired, revising the pilot in a limited scope, and expanding to both channels. Name the decision authority and one mandatory condition that cannot be averaged away. Include a labeled comparison table and state what would change your recommendation. Explain what the evidence cannot establish about the effect of the redesign.

## 3. Prepare a traceable requirements package

Give a scope boundary and two evidence-backed needs. Write four uniquely identified requirements covering receipt visibility, independent override approval, the definition of timely notice, and behavior when the source match is unknown. Record an owner, version, priority basis, state and acceptance links. Model Claim, Notice event and Approval evidence with keys and cardinalities. Include a consistent state or decision table.

Write at least six named acceptance scenarios: eligible on-time, overdue, missing source, approved override, override without evidence, and a repeated notice for the same claim. Give preconditions, trigger, expected state and what must not occur. Name who can confirm results and who can authorise release. Do not mark untested cases as passed.

## 4. Check one change and submit

On a copy assume Y04's independent approval is found and matched. Show what counts and decisions change, what remains unknown about Y08, and which checks should be reviewed. Keep original observations separate and label the assumption. Submit the decision brief (up to 8 MB) and requirements package (up to 4 MB) as separate PDFs with reproducible counts, case references and the change check. An instructor grades five criteria worth two points each: evidence reconciliation, traceable requirements and models, acceptance coverage, defensible recommendation, and change analysis and limitations.`,
  contentVi: `## Nhiệm vụ

Người bảo trợ muốn biết cách xác nhận tiếp nhận và gửi thông báo mới đã sẵn sàng cho cả hai kênh chưa. Viết đề xuất 500–800 từ và một bộ yêu cầu riêng bằng tiếng Việt hoặc tiếng Anh. Dùng [dữ liệu thử nghiệm giả định](${baPractice}/capstone-pilot-claims.csv) và quy tắc dưới đây. Không đưa thông tin cá nhân hoặc mã hồ sơ thật vào bài.

## 1. Đối chiếu bằng chứng

Hai đợt dùng mốc chốt nghiệp vụ tương đương. Mỗi dòng là một hồ sơ riêng. Để đo đúng hạn, chỉ xét hồ sơ đủ điều kiện và đã đến hạn. Nếu ghép được nguồn, 1 là đúng hạn, 0 là xác nhận trễ. Ô trống hoặc không ghép được là chưa biết. Với mỗi đợt, báo số hồ sơ đủ điều kiện đã đến hạn, tỷ lệ có kết quả kiểm được, tỷ lệ đúng hạn trong số đã biết và khoảng tỷ lệ cho cả nhóm nếu mọi ca chưa rõ đều trễ hoặc đều đúng. Tách hai kênh; mẫu nhỏ không chứng minh nguyên nhân.

Với điều kiện duyệt độc lập, tính mọi hồ sơ đủ điều kiện có yêu cầu xử lý ngoại lệ, kể cả hồ sơ chưa đến hạn thông báo. Ghép được nguồn mà thiếu xác nhận duyệt là chỗ thiếu bằng chứng đã xác nhận; chưa ghép được nguồn thì chưa kiểm được. Cả hai đều chặn mở rộng tới khi xử lý. Không dùng hồ sơ không đủ điều kiện hay số lượt gửi làm mẫu số. Ghi hồ sơ cần xem và bằng chứng cần tìm.

## 2. Đề xuất trong phạm vi cho phép

So ba cách: giữ cách cũ, sửa lỗ hổng kiểm; sửa rồi thử trong phạm vi hẹp; hoặc mở rộng hai kênh. Nêu ai có quyền quyết và một điều kiện bắt buộc không thể bù bằng số trung bình tốt hơn. Dùng bảng so có nhãn, nói bằng chứng nào sẽ khiến em đổi ý và vì sao dữ liệu chưa tách được tác động của cách làm mới.

## 3. Lập bộ yêu cầu truy lại được

Ghi phạm vi và hai nhu cầu có căn cứ. Viết bốn yêu cầu có mã riêng: cách thấy đã nhận, duyệt ngoại lệ độc lập, định nghĩa đúng hạn và xử lý khi chưa ghép nguồn. Mỗi yêu cầu có người phụ trách, phiên bản, lý do ưu tiên, trạng thái và mã ca kiểm. Lập mô hình miền gồm Hồ sơ, Lượt thông báo và Bằng chứng duyệt, ghi mã và số lượng liên kết. Thêm bảng trạng thái hoặc quyết định nhất quán.

Viết ít nhất sáu ca có tên: hồ sơ đủ điều kiện đúng hạn, ca quá hạn, ca thiếu nguồn, ngoại lệ có duyệt, ngoại lệ thiếu bằng chứng và thông báo gửi lại cùng mã. Ghi điều kiện đầu, mốc kích hoạt, trạng thái cần có và việc không được xảy ra. Nêu ai xác nhận kết quả và ai có quyền cho áp dụng. Không đánh dấu ca chưa thử là đã đạt.

## 4. Thử một thay đổi và nộp bài

Trên bản sao giả sử tìm được lượt duyệt độc lập cho Y04 và ghép đúng mã. Nêu số nào, quyết định nào đổi, điều gì về Y08 vẫn chưa biết và cần xem lại ca kiểm nào. Tách quan sát gốc và đánh dấu giả định. Nộp bản đề xuất (tối đa 8 MB) và bộ yêu cầu (tối đa 4 MB) thành hai PDF riêng, có bảng số đếm tính lại được, mã hồ sơ và phép kiểm thay đổi. Giảng viên chấm năm mục, mỗi mục hai điểm: đối chiếu bằng chứng, yêu cầu và mô hình truy được, độ bao phủ nghiệm thu, quyết định có căn cứ và tác động thay đổi kèm giới hạn.`,
};
