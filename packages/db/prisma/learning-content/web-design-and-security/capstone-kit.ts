import { webDesignCapstoneId } from "../../../../../apps/web/sites/learn/lib/projectRules";
import { node, p, type ReadingFigure } from "../lesson-figures/model";

const figure = "directory-capstone-structure";
export const directoryKitRoot = "/course-materials/practice/web-design-and-security";
export const directoryCapstoneFigures: Record<string, ReadingFigure> = {
  [figure]: {
    kind: "flow",
    title: p("How the local directory is organized", "Cấu trúc danh mục cục bộ"),
    caption: p("The static table remains usable when scripts are disabled. A passing restore check is evidence for the publisher, not approval.", "Bảng tĩnh vẫn đọc được khi tắt JavaScript. Kiểm tra phục hồi đạt là bằng chứng để người có quyền xem xét, không phải quyết định phát hành."),
    steps: [
      node(p("HTML and hours", "HTML và giờ mở cửa"), p("The form calls a shared hours function.", "Biểu mẫu gọi hàm kiểm tra giờ dùng chung.")),
      node(p("Local notices", "Thông báo cục bộ"), p("JSON and XML feed the same list; check empty and missing files separately.", "JSON và XML cập nhật cùng một danh sách; kiểm tra riêng tệp rỗng và tệp thiếu.")),
      node(p("Verify a restored copy", "Kiểm tra bản phục hồi"), p("Compare the revision, IDs and approved values before handing off.", "So phiên bản, mã dịch vụ và các giá trị đã duyệt trước khi bàn giao.")),
    ],
    inline: true,
    target: { id: webDesignCapstoneId },
  },
};

export function renderDirectoryCapstone(id: string, body: string, lang: 0 | 1) {
  if (id !== webDesignCapstoneId || !body.includes("quiet-study") || body.includes("directory-capstone-starter-")) return body;
  const file = (type: string) => directoryKitRoot + "/directory-capstone-" + type + "-" + (lang ? "vi" : "en") + ".zip";
  return [
    "::reading-figure " + figure,
    lang
      ? "[Tải bộ tệp khởi đầu](" + file("starter") + "). Giải nén vào thư mục riêng và làm theo README. Chỉ chạy trên máy; không dùng dữ liệu thật."
      : "[Download the starter bundle](" + file("starter") + "). Extract it into a separate folder and follow the README. Use only local files and synthetic data.",
    body,
    "::reading-answer",
    lang
      ? "Phòng C4 phải có cùng nội dung ở bảng, biểu mẫu và hai tệp thông báo. Lúc 09:00 đóng, 10:00 mở, 14:00 đóng. Bản C5 phải bị giữ lại; bản phục hồi C4 có thể đạt kiểm tra nội dung nhưng không thay cho quyết định phát hành. Xem các bước tái kiểm tra trong README."
      : "The table, form and both notice formats should agree on room C4. The service is closed at 09:00, open at 10:00 and closed at 14:00. The C5 candidate must be held; a restored C4 copy can pass content checks without authorizing publication. See the verification steps in the README.",
    (lang ? "[Tải bộ tệp lời giải]" : "[Download the reference bundle]") + "(" + file("solution") + ")",
    "::end-reading-answer",
  ].join("\n\n");
}

export const directoryKitReadme = p(
  `# Campus directory capstone
Use this folder locally; there are no real records. Open directory.html and notices.html through a local server: run \`python -m http.server 8765 --bind 127.0.0.1\` in this folder, then open http://127.0.0.1:8765/directory.html. The existing HTML is the fallback when JavaScript is disabled.

1. Edit the table, option and shared hours module. Run \`node verify-capstone.mjs\`. The starter deliberately reports which checks still fail. In the browser, use Tab at widths of 320 and 960 CSS pixels, then check 09:00, 10:00 and 14:00 through the form.
2. Edit both notice formats. On notices.html, choose JSON then XML and use Load notices. Compare the ordered list. Temporarily replace a data file with its corresponding empty fixture, then temporarily rename the file so it is missing. Restore it and verify retry. Disable JavaScript and check that the room listing remains.
3. Save changes only in this extracted copy. Extend the approval and snapshot to approved-016; build the C5 candidate and the C4 restored copy. Run the Node check again. Inspect the denied edit in the fictional evidence separately from the wrong-room candidate. A viewer reads; an editor changes a draft; the publisher decides whether to release.
`,
  `# Bài tổng hợp danh mục dịch vụ
Chỉ dùng tệp giả lập trên máy. Mở dòng lệnh trong thư mục này, chạy \`python -m http.server 8765 --bind 127.0.0.1\`, rồi mở http://127.0.0.1:8765/directory.html. Khi tắt JavaScript, nội dung HTML vẫn đọc được.

1. Cập nhật bảng, lựa chọn và mô-đun giờ dùng chung. Chạy \`node verify-capstone.mjs\`. Tệp khởi đầu sẽ báo phép kiểm nào còn chưa đạt. Trong trình duyệt, dùng Tab ở chiều rộng 320 và 960 pixel CSS rồi thử 09:00, 10:00, 14:00 qua biểu mẫu.
2. Sửa cả hai định dạng thông báo. Trên notices.html, lần lượt chọn JSON và XML rồi bấm nút tải để so thứ tự. Tạm dùng tệp rỗng tương ứng; sau đó đổi tên tệp dữ liệu để kiểm tra trường hợp thiếu. Khôi phục tệp và thử tải lại. Tắt JavaScript để kiểm tra bảng phòng vẫn đọc được.
3. Chỉ sửa bản vừa giải nén. Cập nhật hồ sơ duyệt và bản sao lên approved-016, tạo bản dự kiến sai phòng C5 và bản phục hồi đúng phòng C4. Chạy lại trình kiểm tra Node. Phân biệt lần sửa bị từ chối trong nhật ký với phòng ghi sai. Người xem chỉ đọc, người biên tập sửa bản nháp, người phát hành quyết định công bố.
`,
);

export const directoryKitCheck = `import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { serviceStatus } from "./directory-hours.mjs";

const open = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
const test = (label, check) => {
  try { check(); console.log("PASS", label); }
  catch (error) { console.error("TODO", label, error.message); process.exitCode = 1; }
};
test("weekday opening-hour boundaries", () => {
  assert.deepEqual([9, 10, 14].map(h => serviceStatus("quiet-study", h)), ["closed", "open", "closed"]);
});
test("visible fallback and form option", () => {
  const html = open("directory.html");
  assert.match(html, /<th scope="row">[^<]+<\\/th><td>C4<\\/td><td>10:00[^<]+14:00<\\/td>/);
  assert.match(html, /<option value="quiet-study">/);
});
test("published notice position and both labels", () => {
  const list = JSON.parse(open("directory-notices.json"));
  assert.equal(list.length, 3);
  assert.deepEqual(list[2], { label: { en: "Quiet study: use the east stairs", vi: "Phòng học yên tĩnh: đi cầu thang phía đông" }, room: "C4" });
  const xml = open("directory-notices.xml");
  assert.match(xml, /<notice room="C4">[\\s\\S]*Quiet study: use the east stairs[\\s\\S]*Phòng học yên tĩnh: đi cầu thang phía đông[\\s\\S]*<\\/notice>\\s*<\\/notices>/);
});
test("candidate C5 is held and recovered C4 matches approved values", () => {
  const checked = spawnSync(process.execPath, ["check-directory-restore.mjs", "directory-restore-evidence.json", "directory-candidate.json"], { encoding: "utf8" });
  assert.equal(checked.status, 1);
  const result = JSON.parse(checked.stdout);
  assert.equal(result.revisionMatches, true);
  assert.deepEqual(result.missingOrChanged, ["quiet-study"]);
  const recovered = JSON.parse(execFileSync(process.execPath, ["check-directory-restore.mjs", "directory-restore-evidence.json", "directory-restored.json"], { encoding: "utf8" }));
  assert.equal(recovered.decision, "PASS");
});
`;
