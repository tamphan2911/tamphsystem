import { independentPractice } from "../reading-structure";
import { ethicsFoundations } from "./foundations";
import { ethicsData } from "./data";
import { ethicsMarkets } from "./markets";
import { ethicsOperations } from "./operations";
import { ethicsPracticeChecks } from "./practice";
import { lessonDepth } from "./lesson-depth";
import { ethicsCases } from "./case-files";
import { sectionGuides } from "./section-guides";
import { ethicsLessonHref, ethicsReadHref, p, refs, sourcesText, type EthicsSection, type Lesson } from "./model";

export const ethicsSections = [...ethicsFoundations, ...ethicsData, ...ethicsMarkets, ...ethicsOperations];
const body = (...parts: (string | undefined)[]) => parts.filter(Boolean).join("\n\n");
type L = 0 | 1;
const link = (s: EthicsSection, key: string, label: string) => `[${label}](${ethicsLessonHref(s.key, key)})`;
const heading = (l: L, en: string, vi: string) => `## ${l ? vi : en}`;
const extras = new Map([
  ["integrity-standards", "ethics-obligations"], ["privacy-responsible-sharing", "ethics-sharing"],
  ["response-incident", "ethics-incident-streams"], ["ai-measurement", "ethics-fairness-evidence"],
  ["judgment-lenses", "ethics-four-lenses"], ["conduct-perimeter", "ethics-role-map"],
  ["payments-workshop", "ethics-wallet-break"],
]);

export function ethicsOpening(s: EthicsSection, l: L) {
  const key = s.key as keyof typeof sectionGuides;
  return body(
    heading(l, "Learning outcomes", "Kết quả cần đạt"), s.objective[l],
    heading(l, "How the ideas fit together", "Các nội dung liên kết thế nào"), sectionGuides[key].orientation[l],
    heading(l, "Topics and sequence", "Nội dung và trình tự"),
    [...s.lessons.map((lesson) => link(s, lesson.key, lesson.title[l])), link(s, "workshop", s.workshop.title[l]), link(s, "practice", l ? "Luyện tập không tính điểm" : "Ungraded chapter practice"), link(s, "review", l ? "Ôn tập tính điểm" : "Timed section review")].map((entry, i) => `${i + 1}. ${entry}`).join("\n"),
    heading(l, "Assigned reading and download", "Tài liệu đọc và tải"),
    `[${s.reading.label[l]} (${l ? "tải PDF tiếng Anh" : "download English PDF"})](${ethicsReadHref(s.key)}) · [${l ? "Bản đọc trực tuyến của OpenStax" : "OpenStax online reading"}](${s.reading.source}). CC BY 4.0. ${s.reading.focus[l]}`,
    s.key === "payments" ? `${l ? "Ngân hàng Thế giới, mục 7.1: Tổng quan tiền điện tử (PDF tiếng Anh)" : "World Bank §7.1: E-money overview (English PDF)"}. [Source](${refs.wb}#page=140). ${l ? "Đọc để nhận diện các bên giữ tiền và nhóm rủi ro, không dùng làm căn cứ pháp luật Việt Nam." : "Read for provider roles and risks, not for current Vietnamese law."}` : undefined,
    heading(l, "From the reading to the workshop", "Từ bài đọc đến buổi thực hành"),
    `${l ? "Sau khi đọc, làm các câu tự kiểm trong bài lý thuyết. Ở buổi thực hành, bạn sẽ phân tích" : "After reading, attempt the theory checks. In the workshop, you will analyze"} **${ethicsCases[key].title[l]}**${l ? " rồi xử lý một hồ sơ giả định riêng. Không dùng hồ sơ khách hàng thật trong bài làm." : " and work through a separate fictional case. Do not use actual customer records in your work."}`,
  );
}

export function ethicsTheory(s: EthicsSection, lesson: Lesson, l: L) {
  const figure = extras.get(`${s.key}-${lesson.key}`);
  const depth = lessonDepth[lesson.key as keyof typeof lessonDepth];
  if (!depth) throw new Error(`Missing ethics lesson depth for ${lesson.key}`);
  return body(
    heading(l, "Definition and scope", "Khái niệm và phạm vi"), lesson.theory[l], depth.explanation[l],
    heading(l, "How to apply the principle", "Cách vận dụng chuẩn mực"), lesson.mechanism[l],
    figure ? `::reading-figure ${figure}` : undefined, lesson.table?.[l],
    heading(l, "Worked example", "Phân tích ví dụ"), depth.example[l],
    heading(l, "Limits and cautions", "Giới hạn của kết luận"), lesson.boundary[l],
    lesson.sources?.length ? body(l ? "### Văn bản và tài liệu đối chiếu" : "### Legal and professional references", sourcesText(lesson.sources, l)) : undefined,
    `[${l ? "Đề cương đọc và bản trích sách của phần này" : "Section reading guide and textbook excerpt"}](${ethicsLessonHref(s.key, "introduction")})`,
    independentPractice(lesson.check, l, p("Check your reasoning", "Tự kiểm tra lập luận")),
    independentPractice(depth.practice, l, p("Apply it to a different decision", "Vận dụng vào một quyết định khác")),
  );
}

export function ethicsWorkshop(s: EthicsSection, l: L) {
  const { method, case: scene, task, answer } = s.workshop;
  const figure = extras.get(`${s.key}-workshop`);
  const key = s.key as keyof typeof ethicsCases;
  const actual = ethicsCases[key];
  const related = "related" in actual ? actual.related : undefined;
  return body(
    heading(l, "Decision method", "Phương pháp ra quyết định"), method[l], sectionGuides[key].orientation[l],
    heading(l, "Documented case", "Tình huống thực tế có nguồn"),
    `**[${actual.title[l]}](${actual.url})**${related ? ` · [${related.title[l]}](${related.url})` : ""}`,
    actual.facts[l], actual.analysis[l],
    independentPractice(actual.practice, l, p("Apply the lesson from the public record", "Vận dụng bài học từ hồ sơ công khai")),
    heading(l, "Fictional case: make your own decision", "Hồ sơ giả định: tự đưa ra quyết định"), scene[l],
    figure ? `::reading-figure ${figure}` : s.key !== "ai" ? sectionGuides[key].table[l] : undefined,
    independentPractice([task, answer], l, p("Prepare your recommendation", "Lập đề xuất của bạn")),
  );
}

export function ethicsPractice(s: EthicsSection, l: L) {
  const bookExercises = `https://openstax.org/books/business-ethics/pages/${s.reading.chapterNumber}-assessment-questions`;
  return body(
    heading(l, "Prepare a decision note", "Chuẩn bị một phiếu quyết định"),
    sectionGuides[s.key as keyof typeof sectionGuides].orientation[l],
    l ? "Thử trả lời trước khi mở lời giải. Khi giải thích, ghi rõ giả định, người chịu ảnh hưởng và giới hạn của kết luận." : "Answer before opening a solution. In your explanation name the assumptions, who is affected and what the evidence cannot establish.",
    ...ethicsPracticeChecks[s.key]!.map((check, i) => independentPractice(check, l, p(`Reasoning check ${i + 1}`, `Câu lập luận ${i + 1}`))),
    independentPractice(s.transfer, l, p("Apply the reasoning to a new case", "Vận dụng vào tình huống mới")),
    independentPractice(sectionGuides[s.key as keyof typeof sectionGuides].practice, l, p("Write and defend a complete decision", "Viết và bảo vệ một quyết định hoàn chỉnh")),
    `${s.bookPractice[l]} [${l ? "Câu hỏi cuối chương của OpenStax (tiếng Anh)" : "OpenStax chapter questions"}](${bookExercises}).`,
  );
}

const capstoneBrief = p(`## Assignment: a fintech compliance program

The fictional company Bến Sáng refers loan applications to a licensed lender and, through a separate licensed partner, displays a wallet balance. It does not hold customer funds. A marketing team wants to hide a mandatory partner service fee until the confirmation step. Its ranking team also receives a conversion bonus. A supplier offers to store support recordings for a new AI training purpose. The release gate does not yet identify who can halt a model.

After a simulated release, 24 confirmed customers were charged a duplicate service fee of 30,000 VND each. Nine reversals are already posted. Six reports are unverified. An export went to the wrong internal role; its access history is incomplete. Do not assume these events trigger a particular notification regime without localizing the legal duty and checking the evidence. Do not contact any institution or use real information.

## Submit two PDFs

1. **Code of conduct and decision memo (suggested 900–1,300 words).** Write six usable clauses for sales, conflict management, gifts, customer data, automated decisions and escalation. Identify the responsible parties, what they must do or avoid, exceptions and reporting. In the memo recommend changes before the next launch, citing exact sources and separating law, professional standards and policy.
2. **Control, incident and redress appendix.** For at least six risks list a control type, owner, trigger, retained evidence, and how another person would test it. Reconcile remaining confirmed refunds, separate unresolved reports, draft an initial customer update, and name two facts needed for reportability. Include a fair review or appeal path and a measurable restart test. Separate original evidence from assumptions.

## Marking (10 points)

Two points each for: scope and correct standards; precise conduct clauses; controls and testability; incident and redress evidence; and clarity, source locators and communication. The instructor grades the two files. For a rehearsal, use the separate incident workshop and chapter practice; they use different data.`, `## Nhiệm vụ: xây dựng chương trình tuân thủ fintech

Công ty giả định Bến Sáng chuyển hồ sơ vay cho bên cho vay được cấp phép và hiển thị số dư ví qua một đối tác được cấp phép riêng. Công ty không giữ tiền của khách. Nhóm tiếp thị muốn để đến bước xác nhận mới hiện phí dịch vụ bắt buộc của đối tác. Nhóm xếp hạng được thưởng theo chuyển đổi. Bên cung cấp muốn giữ bản ghi hỗ trợ cho mục đích mới là huấn luyện AI. Điều kiện phát hành chưa nêu ai có quyền dừng mô hình.

Sau đợt ra mắt giả định, có 24 khách đã xác nhận bị thu trùng phí 30.000 đồng/người. Chín khoản hoàn đã hạch toán. Sáu báo cáo còn chưa xác minh. Một tệp gửi nhầm vai trò nội bộ, lịch sử truy cập chưa đầy đủ. Không tự suy có nghĩa vụ báo cáo cụ thể khi chưa xác định luật áp dụng và bằng chứng. Không liên hệ tổ chức thật hoặc dùng thông tin thật.

## Nộp hai tệp PDF

1. **Bộ quy tắc ứng xử và bản đề xuất quyết định (gợi ý 900–1.300 từ).** Soạn sáu điều có thể áp dụng về bán hàng, xử lý xung đột, quà tặng, dữ liệu khách, quyết định tự động và báo vấn đề. Chỉ ra ai chịu trách nhiệm, phải làm hoặc tránh làm gì, ngoại lệ và đường báo. Đề xuất thay đổi trước đợt phát hành kế tiếp; dẫn đúng điều/mục, tách pháp luật, chuẩn mực nghề và chính sách nội bộ.
2. **Phụ lục kiểm soát, sự cố và khắc phục.** Với ít nhất sáu rủi ro, ghi loại kiểm soát, người phụ trách, điều kiện kích hoạt, chứng cứ lưu và cách người khác kiểm thử. Đối chiếu số tiền còn phải hoàn đã xác nhận, tách báo cáo chưa rõ, soạn thông báo đầu tiên và nêu hai dữ kiện cần để xác định nghĩa vụ báo. Bổ sung cách rà hoặc khiếu nại công bằng và phép kiểm có thể đo trước khi mở lại. Tách bằng chứng gốc khỏi giả định.

## Chấm điểm (10 điểm)

Mỗi tiêu chí hai điểm: đúng phạm vi và chuẩn mực; điều khoản rõ; kiểm soát có thể kiểm tra; bằng chứng sự cố và khắc phục; trình bày, dẫn nguồn và giao tiếp. Giảng viên chấm hai tệp. Có thể luyện ở buổi xử lý sự cố và bài luyện cuối chương; dữ kiện khác đề này.`);

const capstoneRehearsal = [
  p("Use this separate rehearsal before drafting your PDFs. In a fictional marketplace, 11 users paid a duplicate VND 45,000 verification fee; four refunds posted. A provider that gets a placement bonus wants unrestricted access to dispute records. Draft one conduct clause, a test and an initial customer update. Do not copy the rehearsal facts into your graded submission.",
    "Làm bài thử riêng này trước khi soạn hai tệp PDF. Trên nền tảng giả định, 11 người bị thu trùng phí xác minh 45.000 đồng; bốn khoản hoàn đã ghi sổ. Một đối tác được thưởng theo vị trí muốn có quyền xem mọi hồ sơ tranh chấp. Soạn một điều khoản ứng xử, một phép thử và thông báo ban đầu cho khách. Không đưa dữ kiện diễn tập vào bài nộp."),
  p("**Decision and clause.** The named support lead may request temporary access to a verified dispute after documented approval, but a placement bonus does not grant access. Record the conflict, remove the commercial team from approval, and scope any authorized access to the minimum fields and cases.\n\n**Test.** Verify a permitted user sees one case, an unauthorized user sees none, and neither can open the exception after expiry. Match original charges and posted reversals: (11 − 4) × 45,000 = VND 315,000 outstanding across seven confirmed charges.\n\n**Customer update.** “We identified duplicate fees and are checking each affected transaction. If a duplicate on your account is confirmed, we will update your case and tell you when the refund posts.” Use an actual next-update time in a real notice. This answers the practice case, not the graded capstone.",
    "**Quyết định và điều khoản.** Trưởng nhóm hỗ trợ được chỉ định có thể xin quyền tạm thời với hồ sơ tranh chấp đã xác minh sau khi được duyệt và lưu vết. Khoản thưởng vị trí không tạo quyền truy cập. Ghi xung đột, không để nhóm kinh doanh duyệt và giới hạn quyền hợp lệ ở số hồ sơ, trường tối thiểu.\n\n**Phép thử.** Thử người được phép chỉ xem một hồ sơ, người không được phép không xem được và cả hai không dùng được ngoại lệ sau khi hết hạn. Ghép khoản thu với bút toán hoàn đã ghi: (11 − 4) × 45.000 = 315.000 đồng còn phải hoàn cho bảy khoản xác nhận.\n\n**Thông báo.** “Chúng tôi phát hiện thu phí trùng và đang kiểm tra từng giao dịch liên quan. Nếu xác nhận tài khoản của quý khách bị thu trùng, chúng tôi sẽ cập nhật hồ sơ và thông báo khi tiền hoàn được ghi nhận.” Khi gửi thật, ghi mốc cập nhật cụ thể. Đây là lời giải bài thử, không phải đáp án đồ án."),
] as const;
const project = (l: L) => body(capstoneBrief[l], independentPractice(capstoneRehearsal, l, p("Rehearse on a different case", "Diễn tập trên tình huống khác")));
export const ethicsProject = p(project(0), project(1));

const groupBrief = p(`## Group presentation rehearsal

In groups of two to four, present in eight minutes to a simulated launch committee. A comparison website is paid more by one lender; a support vendor asks for full onboarding files for a 48-hour correction; 14 cases are confirmed and four are pending. Give the committee one launch decision and two genuine alternatives. Bring a role map, a minimal-field list, a control test, a conflict mitigation, and one limit on what 14 confirmed cases establish. Allow two minutes of questions. Use fictional IDs only.

**Marking:** content and evidence 45%, slides 20%, delivery 20%, timing 5%, demonstrated teamwork 10%. Show the decisions and evidence in the slides, not only the background story.`, `## Luyện thuyết trình nhóm

Nhóm hai đến bốn người trình bày tám phút trước hội đồng phát hành giả định. Một trang so sánh được một bên cho vay trả cao hơn; bên hỗ trợ xin toàn bộ hồ sơ mở tài khoản để sửa lỗi trong 48 giờ; đã xác nhận 14 ca và còn bốn ca chưa rõ. Nêu một quyết định và hai phương án thay thế thực sự. Chuẩn bị sơ đồ vai trò, danh sách trường tối thiểu, một phép thử kiểm soát, một cách xử lý xung đột và giới hạn của kết luận từ 14 ca. Dành hai phút trả lời. Chỉ dùng mã giả định.

**Tiêu chí:** nội dung và bằng chứng 45%, slide 20%, trình bày 20%, thời gian 5%, phối hợp thể hiện được 10%. Slide cần cho thấy quyết định và bằng chứng chứ không chỉ kể bối cảnh.`);

const groupCheck = [
  p("Before you present, check how your launch decision, alternatives and control tests fit the known facts.", "Trước khi trình bày, rà lại xem quyết định phát hành, phương án thay thế và phép thử của nhóm có phù hợp với dữ kiện đã biết không."),
  p("Pause the sponsored comparison and review all 18 reports. Two alternatives: keep the comparison offline until the fixes pass, or run a limited pilot with neutral ranking and no bulk vendor access. Product owns ranking, compliance checks the fee disclosure, and support owns correction. If the vendor is authorized to work on a case, start with a case ID, an error code and a correction status; keep names and onboarding files in-house. Test with two identical fictional offers: changing the partner fee must not change the ranking. Verify that temporary access expires after 48 hours. The 14 confirmed cases justify action but, without a denominator or systematic search, cannot establish the overall error rate.", "Tạm dừng bảng so sánh có tài trợ và rà cả 18 báo cáo. Hai phương án thay thế: giữ tính năng ngoại tuyến đến khi các bản sửa đạt yêu cầu, hoặc chạy thử giới hạn với xếp hạng trung lập và không cấp cho đối tác quyền xem hàng loạt hồ sơ. Nhóm sản phẩm phụ trách xếp hạng, bộ phận tuân thủ kiểm tra công bố khoản chi trả, còn bộ phận hỗ trợ phụ trách xử lý lỗi. Nếu đối tác được phép xử lý một hồ sơ, trước hết chỉ cấp mã vụ việc, mã lỗi và trạng thái xử lý; giữ tên và hồ sơ mở tài khoản trong nội bộ. Kiểm thử bằng hai đề nghị cho vay giả định giống nhau: thay khoản chi trả của đối tác không được làm đổi thứ hạng. Xác nhận quyền tạm thời tự hết hạn sau 48 giờ. Có 14 ca xác nhận là đủ căn cứ để hành động, nhưng chưa thể suy ra tỷ lệ lỗi chung khi thiếu mẫu số và chưa rà soát có hệ thống."),
] as const;

const groupChallenge = [
  p("After the presentation, a committee member asks for immediate release because 14 of 18 reports are confirmed. Explain why that fraction is not a product-wide defect rate. Defend one interim decision and name what would change it.",
    "Sau thuyết trình, một thành viên hội đồng yêu cầu phát hành ngay vì 14/18 phản ánh đã được xác minh. Giải thích vì sao tỷ lệ này không phải tỷ lệ lỗi của toàn bộ sản phẩm. Bảo vệ một quyết định tạm thời và nêu điều kiện để thay đổi."),
  p("Fourteen of 18 is the confirmed share of reports received, not a rate over all eligible users or decisions. Non-reporting customers may be affected, and the four pending reports are not cleared. Keep the sponsored ranking paused, preserve evidence and have an independent owner retest neutral ranking, limited vendor access and correction for confirmed customers before reopening.",
    "14/18 là phần đã xác nhận trong số phản ánh nhận được, không phải tỷ lệ trên mọi người dùng hoặc quyết định đủ điều kiện. Khách không phản ánh vẫn có thể bị ảnh hưởng, bốn ca chờ chưa được loại. Giữ dừng xếp hạng tài trợ, bảo toàn chứng cứ và giao người độc lập thử lại xếp hạng trung lập, quyền nhà cung cấp đã giới hạn và việc sửa cho khách đã xác nhận trước khi mở lại."),
] as const;
const groupRehearsal = (l: L) => body(groupBrief[l],
  heading(l, "Structure your evidence", "Sắp xếp bằng chứng khi trình bày"),
  l ? "Mở đầu bằng quyết định và lý do quan trọng nhất. Sau đó cho hội đồng xem bên nào quyết định, trường dữ liệu nào thực sự cần và phép thử nào xác nhận đã sửa. Kết thúc bằng điều kiện được mở lại và câu hỏi còn bỏ ngỏ. Hãy để một thành viên khác trong nhóm nêu phản biện thay vì lặp lại nội dung slide."
    : "Open with the recommendation and its most important reason. Show who controls the decision, which data fields the task actually needs and which test confirms a fix. Close with conditions for reopening and an unresolved question. Assign one member to challenge the proposal rather than repeating a slide.",
  independentPractice(groupCheck, l, p("Review your recommendation", "Soát lại đề xuất của nhóm")),
  independentPractice(groupChallenge, l, p("Question from the committee", "Câu hỏi phản biện của hội đồng")));
export const ethicsGroup = p(groupRehearsal(0), groupRehearsal(1));
