import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p, webCourseId } from "./model";

type Evidence = readonly [
  observation: Text,
  conclusion: Text,
  check: Text,
  misconception: Text,
];
const scenarios: readonly Evidence[] = [
  [
    p(
      "A public timetable shows the wrong room.",
      "Bảng giờ công khai ghi sai phòng.",
    ),
    p(
      "The immediate issue is data integrity.",
      "Vấn đề trực tiếp là tính toàn vẹn dữ liệu.",
    ),
    p(
      "Compare the published value with the approved record.",
      "So giá trị công khai với bản ghi đã duyệt.",
    ),
    p(
      "Public information cannot have integrity requirements.",
      "Thông tin công khai không cần tính toàn vẹn.",
    ),
  ],
  [
    p(
      "A private release approval note is made public.",
      "Ghi chú duyệt nội bộ bị công khai.",
    ),
    p(
      "Information reached an unintended audience.",
      "Thông tin đến nhóm không được dự kiến xem.",
    ),
    p(
      "Record the confirmed scope and involve the responsible owner.",
      "Ghi phạm vi đã xác nhận rồi báo người phụ trách.",
    ),
    p(
      "Publication is acceptable whenever the related timetable is public.",
      "Có thể công bố ghi chú nếu bảng giờ liên quan là công khai.",
    ),
  ],
  [
    p(
      "Visitors cannot read the directory during service hours.",
      "Người dùng không đọc được danh mục trong giờ dịch vụ.",
    ),
    p(
      "Availability is affected; the observation does not explain the cause.",
      "Tính sẵn sàng bị ảnh hưởng; quan sát chưa giải thích nguyên nhân.",
    ),
    p(
      "Confirm the affected period and visible service behavior.",
      "Xác nhận thời gian bị ảnh hưởng và hành vi quan sát được.",
    ),
    p(
      "An unavailable page proves intentional interference.",
      "Trang không dùng được chứng minh có người cố ý can thiệp.",
    ),
  ],
  [
    p(
      "A reader signs in successfully and requests release approval.",
      "Một người đọc đăng nhập thành công rồi yêu cầu duyệt phát hành.",
    ),
    p(
      "The identity is recognized, but an approval grant is still required.",
      "Danh tính đã được nhận nhưng vẫn cần quyền duyệt.",
    ),
    p(
      "Verify the role's grant for approving that resource.",
      "Kiểm quyền của vai trò đối với việc duyệt tài nguyên đó.",
    ),
    p(
      "Authentication grants all actions after sign-in.",
      "Xác thực cấp mọi quyền sau đăng nhập.",
    ),
  ],
  [
    p(
      "The documented editor can modify a draft but has no publishing grant.",
      "Người biên tập được sửa nháp nhưng không có quyền phát hành.",
    ),
    p(
      "Draft editing and release approval are separate permissions.",
      "Sửa nháp và duyệt phát hành là hai quyền riêng.",
    ),
    p(
      "Keep the publisher as the decision owner unless policy changes.",
      "Giữ người phát hành là người quyết định nếu quy định chưa đổi.",
    ),
    p(
      "The edit grant implies the approval grant.",
      "Quyền sửa bao gồm quyền duyệt.",
    ),
  ],
  [
    p(
      "The edit button is hidden for a reader, with no other evidence about authorization.",
      "Nút sửa ẩn với người đọc, chưa có bằng chứng khác về phân quyền.",
    ),
    p(
      "The evidence describes the UI, not the receiving application's decision.",
      "Bằng chứng mô tả giao diện, không mô tả quyết định của ứng dụng nhận.",
    ),
    p(
      "Review the application rule and its role acceptance checks.",
      "Rà soát quy tắc của ứng dụng và phép kiểm chấp nhận theo vai trò.",
    ),
    p(
      "A hidden button alone proves the operation is restricted.",
      "Chỉ ẩn nút là đủ chứng minh thao tác bị giới hạn.",
    ),
  ],
  [
    p(
      "A new operation has no documented permission grant.",
      "Thao tác mới chưa có tài liệu ghi ai được phép.",
    ),
    p(
      "It should not be enabled for every recognized user by default.",
      "Không nên mặc định bật cho mọi người đã xác thực.",
    ),
    p(
      "Specify who may perform it, on which resource, and under what conditions.",
      "Ghi rõ ai được làm, trên tài nguyên nào và trong điều kiện gì.",
    ),
    p(
      "Let every existing role use it until a denial is discovered.",
      "Cho mọi vai trò dùng đến khi phát hiện cần từ chối.",
    ),
  ],
  [
    p(
      "The renderer gets an ordinary room label for one list item.",
      "Bộ hiển thị nhận nhãn phòng thông thường cho một mục.",
    ),
    p(
      "The field belongs in a text context.",
      "Trường thuộc ngữ cảnh đầu ra chữ.",
    ),
    p(
      "Create the intended element and assign the label as text.",
      "Tạo phần tử mong muốn rồi gán nhãn dưới dạng chữ.",
    ),
    p(
      "Allow the field to decide the output element type.",
      "Cho trường dữ liệu quyết định loại phần tử đầu ra.",
    ),
  ],
  [
    p(
      "A new feature needs a link, not just a display name.",
      "Tính năng mới cần liên kết, không chỉ tên hiển thị.",
    ),
    p(
      "A destination has separate requirements from a text label.",
      "Đích liên kết có yêu cầu khác với nhãn chữ.",
    ),
    p(
      "Choose the approved destination separately from visible text.",
      "Chọn đích đã duyệt riêng khỏi chữ nhìn thấy.",
    ),
    p(
      "Every nonempty label is a valid navigation destination.",
      "Mọi nhãn không rỗng đều là địa chỉ điều hướng hợp lệ.",
    ),
  ],
  [
    p(
      "A build inventory names a version but not its source.",
      "Danh mục bản dựng nêu phiên bản nhưng không nêu nguồn.",
    ),
    p(
      "It does not fully identify the component's provenance.",
      "Danh mục chưa xác định rõ nguồn gốc thành phần.",
    ),
    p(
      "Record the deployed artifact and where the component came from.",
      "Ghi gói đã triển khai và nguồn của thành phần.",
    ),
    p(
      "The missing source does not matter as long as the page opens.",
      "Không cần biết nguồn nếu trang mở được.",
    ),
  ],
  [
    p(
      "A dependency update installs, but nobody has tested the directory.",
      "Cập nhật phụ thuộc cài được nhưng chưa ai kiểm danh mục.",
    ),
    p(
      "Installation and acceptance are different steps.",
      "Cài đặt và chấp nhận là hai bước riêng.",
    ),
    p(
      "Run representative feature checks and verify a rollback copy.",
      "Thử các chức năng đại diện và kiểm bản dùng để quay lại.",
    ),
    p(
      "Successful installation approves the release automatically.",
      "Cài thành công tự động duyệt phát hành.",
    ),
  ],
  [
    p(
      "A local test runtime is not served to visitors.",
      "Môi trường kiểm cục bộ không được gửi cho người dùng.",
    ),
    p(
      "Tooling used for tests differs from components in the delivered page.",
      "Công cụ kiểm khác thành phần trong trang được phân phối.",
    ),
    p(
      "Label test-only and deployed components separately.",
      "Ghi riêng thành phần chỉ dùng kiểm và thành phần triển khai.",
    ),
    p(
      "All tools used by maintainers are served to the public.",
      "Mọi công cụ nhóm bảo trì dùng đều được phục vụ công khai.",
    ),
  ],
  [
    p(
      "A service log includes a raw sign-in secret.",
      "Nhật ký dịch vụ có bí mật đăng nhập nguyên dạng.",
    ),
    p(
      "The log includes information that should not be recorded there.",
      "Nhật ký chứa thông tin không nên ghi vào đó.",
    ),
    p(
      "Follow the owner's sensitive-data handling process and remove the field from future logging.",
      "Làm theo quy trình xử lý dữ liệu nhạy cảm rồi bỏ trường này khỏi các lần ghi sau.",
    ),
    p(
      "Keep recording the secret to make later comparisons easier.",
      "Tiếp tục ghi bí mật để dễ đối chiếu sau này.",
    ),
  ],
  [
    p(
      "The log records a denied edit, then a preview with one row missing.",
      "Nhật ký ghi lần sửa bị từ chối, rồi bản xem trước thiếu một hàng.",
    ),
    p(
      "The two events establish observations, not an exact causal link.",
      "Hai sự kiện là hai quan sát, chưa xác định quan hệ nhân quả.",
    ),
    p(
      "Inspect the candidate content independently before assigning a cause.",
      "Kiểm riêng nội dung bản dự kiến trước khi gán nguyên nhân.",
    ),
    p(
      "The denied edit necessarily produced the missing row.",
      "Lần sửa bị từ chối chắc chắn làm mất hàng.",
    ),
  ],
  [
    p(
      "A handoff says only: 'something went wrong'.",
      "Bản bàn giao chỉ ghi: ‘đã có lỗi’.",
    ),
    p(
      "It does not communicate the observed impact or decision owner.",
      "Bản bàn giao chưa nêu tác động đã thấy hay người quyết định.",
    ),
    p(
      "State the affected build, evidence, remaining uncertainty and next owner.",
      "Nêu bản dựng, bằng chứng, điểm chưa rõ và người xử lý tiếp.",
    ),
    p(
      "Avoid references and timing so the handoff is shorter.",
      "Bỏ thời gian và mã tham chiếu để bàn giao ngắn hơn.",
    ),
  ],
  [
    p(
      "The backup exists, but no one has opened a restored copy.",
      "Có bản sao lưu nhưng chưa ai kiểm bản khôi phục.",
    ),
    p(
      "Backup presence is not restoration evidence.",
      "Có bản sao lưu không phải bằng chứng đã khôi phục được.",
    ),
    p(
      "Restore in a separate location and compare expected values.",
      "Khôi phục ở vị trí riêng rồi đối chiếu giá trị mong đợi.",
    ),
    p(
      "A recent backup filename is sufficient proof of recovery.",
      "Tên bản sao lưu gần đây đủ chứng minh phục hồi.",
    ),
  ],
  [
    p(
      "The restored file has the expected number of rows and a changed room.",
      "Tệp phục hồi đúng số hàng nhưng một phòng bị đổi.",
    ),
    p(
      "The approved content does not match despite the equal count.",
      "Nội dung không khớp bản duyệt dù số hàng bằng nhau.",
    ),
    p(
      "Hold the result and report the specific mismatched service ID.",
      "Tạm dừng và báo đúng mã dịch vụ bị lệch.",
    ),
    p(
      "Equal row counts prove every field matches.",
      "Số hàng bằng nhau chứng minh mọi trường khớp.",
    ),
  ],
  [
    p(
      "The restored file matches the service values but has an unapproved revision.",
      "Tệp phục hồi khớp dữ liệu dịch vụ nhưng có phiên bản chưa được duyệt.",
    ),
    p(
      "The content comparison passed but the revision condition did not.",
      "Dữ liệu khớp nhưng điều kiện phiên bản không đạt.",
    ),
    p(
      "Verify the approved revision independently before an owner decides.",
      "Đối chiếu riêng phiên bản đã duyệt trước khi người phụ trách quyết định.",
    ),
    p(
      "Approval revision can be ignored if the values look familiar.",
      "Bỏ qua phiên bản đã duyệt nếu giá trị trông quen.",
    ),
  ],
  [
    p(
      "The checker emits PASS for a local file.",
      "Công cụ báo PASS cho một tệp trên máy.",
    ),
    p(
      "The file meets the specific automated checks, not every release obligation.",
      "Tệp đạt các phép kiểm tự động cụ thể, không phải mọi yêu cầu phát hành.",
    ),
    p(
      "Include the output in the handoff for an authorized publisher.",
      "Đưa kết quả vào bàn giao cho người có quyền phát hành.",
    ),
    p(
      "The checker has independently authorized public release.",
      "Công cụ đã tự cấp quyền phát hành công khai.",
    ),
  ],
  [
    p(
      "The exercise asks for a correction in a restored practice copy.",
      "Bài yêu cầu sửa một bản phục hồi dùng để luyện tập.",
    ),
    p(
      "The approved baseline is a separate reference to preserve.",
      "Bản nền đã duyệt là tham chiếu riêng cần giữ nguyên.",
    ),
    p(
      "Edit the separate practice copy and compare again without changing the approval record.",
      "Sửa bản thực hành riêng và đối chiếu lại, không đổi hồ sơ duyệt.",
    ),
    p(
      "Modify the approval record to make the changed copy pass.",
      "Sửa hồ sơ duyệt để bản đã đổi đạt.",
    ),
  ],
];

const unrelated = p(
  "Check only the site's heading font.",
  "Chỉ kiểm phông chữ tiêu đề trang.",
);
const appearance = p(
  "Approve based on the color of the status indicator.",
  "Duyệt dựa vào màu dấu trạng thái.",
);
const id = webCourseId + "-defense";

export function defenseReview() {
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          {
            key: "interpret-defensive-evidence",
            cases: scenarios.map(([q, finding, , wrong]) =>
              one(
                p(
                  q[0] + " What can you conclude?",
                  q[1] + " Có thể kết luận gì?",
                ),
                finding,
                wrong,
                unrelated,
                appearance,
              ),
            ),
          },
        ],
        medium: [
          {
            key: "pair-defensive-check-and-finding",
            cases: scenarios.map(([q, finding, check, wrong]) =>
              both(
                p(
                  q[0] + " Select the finding and a direct check.",
                  q[1] + " Chọn kết luận và phép kiểm trực tiếp.",
                ),
                finding,
                check,
                wrong,
                unrelated,
              ),
            ),
          },
        ],
        hard: [
          {
            key: "audit-a-defense-handoff",
            cases: scenarios.map(([q, finding, check, wrong]) =>
              both(
                p(
                  `Evidence: ${q[0]} Proposed claim: “${wrong[0]}” Select the supported finding and follow-up.`,
                  `Bằng chứng: ${q[1]} Nhận định đề xuất: “${wrong[1]}” Chọn kết luận có căn cứ và bước tiếp theo.`,
                ),
                finding,
                check,
                wrong,
                appearance,
              ),
            ),
          },
        ],
        match: scenarios.slice(0, 10).map(([q, finding]) => [q, finding]),
        diagnose: scenarios.slice(10).map(([q, , check]) => [q, check]),
      }),
    ],
    "SECTION_REVIEW",
  );
}
