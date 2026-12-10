import { baIntroduction, baLesson, chapter, t } from "./model";
import { validationModels } from "./validation-models";
import { validationCriteria } from "./validation-criteria";
import { validationTests } from "./validation-tests";
import { validationWorkshop } from "./validation-workshop";
import { validationControls } from "./validation-controls";
import { validationRelease } from "./validation-release";
import { validationModelDetails } from "./validation-model-details";
import { validationSynthesis } from "./validation-synthesis";

export const businessValidation = {
  key: "validation",
  title: t(
    "Model, verify and validate requirements",
    "Mô hình hóa, kiểm tra và xác nhận yêu cầu",
  ),
  lessons: [
    baIntroduction(
      t(
        "Is the requirement clear, and does it solve the right problem?",
        "Yêu cầu đã rõ và có giải quyết đúng vấn đề chưa?",
      ),
      [
        t(
          "Model business entities, relationships and observable behavior.",
          "Mô hình hóa thực thể nghiệp vụ, quan hệ và hành vi quan sát được.",
        ),
        t(
          "Write requirements and acceptance scenarios that agree with each other.",
          "Viết yêu cầu và tình huống nghiệm thu nhất quán.",
        ),
        t(
          "Separate checking quality, validating usefulness, and testing delivery.",
          "Tách kiểm chất lượng yêu cầu, xác nhận đúng nhu cầu và kiểm bản bàn giao.",
        ),
        t(
          "Check authority, coverage, cutover, and the scope of sign-off.",
          "Kiểm thẩm quyền, độ bao phủ, cách chuyển phiên bản và phạm vi đã duyệt.",
        ),
      ],
      t(
        "River Campus must make a decision about notifications. The current draft uses 'one notice per request', but the data model permits several events and staff still need to know which notice counts as the first effective notice. A clear statement alone is not proof that it solves the problem.",
        "Cơ sở River cần chốt cách gửi thông báo. Nháp hiện ghi ‘mỗi đề nghị một thông báo’, trong khi mô hình cho phép nhiều lượt gửi và nhân viên cần biết lượt nào có hiệu lực đầu tiên. Viết rõ chưa chứng minh giải quyết đúng vấn đề.",
      ),
      t(
        "Assemble a small requirement package whose trace links, models, acceptance tests and approval evidence agree.",
        "Lập một bộ yêu cầu gọn, trong đó liên kết, mô hình, ca chấp nhận và bằng chứng duyệt nhất quán.",
      ),
    ),
    baLesson({
      key: "distinguish-verification-validation-and-acceptance-testing",
      title: t(
        "Distinguish checking the wording from checking the need",
        "Phân biệt kiểm yêu cầu viết có đạt với xác nhận có đúng nhu cầu",
      ),
      minutes: 25,
      concept: t(
        "Requirements verification checks whether an artifact is clear, consistent and usable for downstream work. Requirements validation checks whether it fits the business need and intended value. Acceptance testing checks what the delivered solution actually does compared with agreed criteria. A well-written requirement can be wrong for the need; a relevant requirement can be too ambiguous to test.",
        "Kiểm chất lượng yêu cầu xem nội dung có rõ, nhất quán và đủ dùng cho bước sau không. Xác nhận yêu cầu xem điều đó có đúng nhu cầu và tạo đúng giá trị mong đợi không. Kiểm nghiệm thu đối chiếu bản bàn giao thực sự chạy thế nào với tiêu chí đã chốt. Yêu cầu viết hay vẫn có thể sai nhu cầu; đúng nhu cầu nhưng viết mơ hồ thì khó kiểm.",
      ),
      method: t(
        "First check terms, actors, conditions, exceptions and the observable outcome. Then ask the appropriate stakeholders whether achieving that outcome meets their underlying need. Use the accepted version to design tests for the delivered solution. Record results and disagreements at each step separately.",
        "Trước hết xem thuật ngữ, vai trò, điều kiện, ngoại lệ và kết quả quan sát được. Sau đó hỏi đúng bên liên quan: nếu đạt kết quả đó thì nhu cầu gốc có được đáp ứng không? Dùng phiên bản đã chốt để lập kiểm bản bàn giao. Ghi kết quả và bất đồng ở mỗi bước riêng.",
      ),
      reading: chapter(
        12,
        "Requirements validation",
        t(
          "Use with the example to separate checking the artifact from checking stakeholder value.",
          "Đọc cùng ví dụ để tách kiểm nội dung đã viết khỏi kiểm giá trị với bên liên quan.",
        ),
        [
          47,
          "Verify Requirements and Designs",
          t(
            "Compare the verification task with validation on the following PDF page.",
            "So nhiệm vụ kiểm chất lượng với xác nhận giá trị ở trang PDF kế tiếp.",
          ),
        ],
      ),
      worked: t(
        "Requirement: ‘The portal shows a green badge within one minute of approval’. It has a measurable timing and event, but ‘green badge’ alone may not tell the claimant if funds arrived or when to act. Verification flags how to identify the badge nonvisually and what clock starts; validation asks whether communicating approval alone resolves uncertainty. After revision, acceptance tests use eligible, delayed and rejected samples under the approved wording.",
        "Yêu cầu: ‘Cổng hiện dấu xanh trong vòng một phút từ lúc duyệt’. Có mốc và thời gian đo được, nhưng chỉ màu xanh có thể không nói tiền đã về hay cần làm gì. Kiểm chất lượng hỏi nhận biết dấu không dùng mắt bằng cách nào và đồng hồ tính từ đâu. Xác nhận nhu cầu hỏi báo đã duyệt thôi có hết bất định không. Sau khi sửa, dùng bản duyệt để thử ca hợp lệ, ca chậm và ca từ chối.",
      ),
      variation: t(
        "A passed implementation test cannot validate the underlying need. It can establish that the system behaves as specified, even if the specified outcome is not valuable to the stakeholder.",
        "Ca kiểm bản chạy đã đạt không xác nhận nhu cầu gốc. Nó có thể chứng minh phần mềm chạy đúng câu đã viết, dù kết quả đó không giúp người dùng.",
      ),
      practice: [
        t(
          "A requirement states ‘provide status quickly’. Name one verification gap and one validation question.",
          "Yêu cầu ghi ‘cung cấp trạng thái nhanh’. Nêu một chỗ thiếu khi kiểm và một câu xác nhận nhu cầu.",
        ),
        t(
          "Define a measurable time bound and start/end events. Then ask whose decision depends on status, which distinctions matter, and whether faster status actually lets them act.",
          "Định nghĩa giới hạn đo được cùng mốc đầu cuối. Rồi hỏi ai cần trạng thái để quyết việc gì, cần phân biệt điều nào và cập nhật nhanh hơn có thật sự giúp họ làm tiếp không.",
        ),
      ],
      check: [
        t(
          "A team proves the specified message appears in time. What is still unknown?",
          "Nhóm chứng minh thông báo hiện đúng hạn như mô tả. Còn chưa biết gì?",
        ),
        t(
          "Whether that message meets the actual stakeholder need.",
          "Thông báo đó có đúng nhu cầu thực tế hay không.",
        ),
        t(
          "Whether the tested message appeared in the measured run.",
          "Thông báo đã hiện ở lần đo không.",
        ),
        t(
          "Whether there was an agreed test specification.",
          "Có đặc tả ca kiểm đã thống nhất không.",
        ),
      ],
    }),
    ...validationModels,
    ...validationCriteria,
    ...validationModelDetails,
    ...validationTests,
    ...validationControls,
    ...validationRelease,
    validationWorkshop,
    ...validationSynthesis,
  ],
} as const;
