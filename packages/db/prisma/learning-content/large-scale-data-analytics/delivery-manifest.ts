import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const deliveryManifestCode = `from collections import defaultdict
import csv
from hashlib import sha256
from io import StringIO

def digest(payload):
    return sha256(payload.encode("utf-8")).hexdigest()

EXPECTED = {
    "scanner-1": (2, digest("id,seconds\\n01,60\\n02,45\\n")),
    "scanner-2": (1, digest("id,seconds\\n03,20\\n")),
    "partner": (1, digest("id,seconds\\n04,15\\n")),
    "empty": (0, digest("id,seconds\\n")),
}
RECEIVED = [
    ("scanner-1", "id,seconds\\n01,60\\n02,45\\n"),
    ("scanner-1", "id,seconds\\n01,60\\n02,45\\n"),
    ("scanner-2", "id,seconds\\n03,21\\n"),
    ("empty", "id,seconds\\n"),
    ("unlisted", "id,seconds\\n05,10\\n"),
]

def audit(expected, deliveries):
    received = defaultdict(list)
    for name, payload in deliveries:
        received[name].append(payload)
    verified = 0
    for name in sorted(expected.keys() | received.keys()):
        copies = received[name]
        if name not in expected:
            status = "UNEXPECTED"
        elif not copies:
            status = "MISSING"
        elif len(set(copies)) > 1:
            status = "CONFLICT"
        else:
            payload = copies[0]
            row_count, expected_hash = expected[name]
            records = csv.DictReader(StringIO(payload))
            count = sum(1 for _ in records)
            if count != row_count:
                status = "COUNT_MISMATCH"
            elif digest(payload) != expected_hash:
                status = "DIGEST_MISMATCH"
            else:
                status = "OK"
                verified += 1
        print(f"{name}:{status};copies={len(copies)}")
    print(f"verified:{verified}/{len(expected)}")
    publish = verified == len(expected) and expected.keys() == received.keys()
    print("decision:" + ("PUBLISH" if publish else "HOLD"))

audit(EXPECTED, RECEIVED)`;

export const deliveryManifestOutput = `empty:OK;copies=1
partner:MISSING;copies=0
scanner-1:OK;copies=2
scanner-2:DIGEST_MISMATCH;copies=1
unlisted:UNEXPECTED;copies=1
verified:2/4
decision:HOLD`;

export const readingDeliveryManifest = note(
  "verify-expected-deliveries-before-intake",
  b(
    "Check expected files before validating their rows",
    "Đối chiếu tệp phải nhận trước khi kiểm tra từng dòng",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A clean intake report can still be incomplete. Compare what arrived with an independently supplied manifest of expected file IDs, row counts and byte digests. Receiving a verified empty file is not the same as receiving nothing.",
          "Bảng tiếp nhận không có lỗi vẫn có thể thiếu dữ liệu. Hãy so tệp nhận được với bảng kê do nguồn cung cấp riêng, gồm mã tệp dự kiến, số dòng và dấu vân tay byte. Nhận tệp rỗng đã kiểm tra khác với không nhận tệp nào.",
        )[lang],
        method: b(
          "Run the embedded synthetic inputs using Python 3.12; no files are needed. The expected digests in the fixture are computed from the sender's independent reference payloads, not from the received copies. In this lab, each payload is an exact UTF-8 CSV string and the header is not a data row. Multiple byte-identical copies of the same ID count as one verified file. Distinct copies for a single ID are a conflict even if one matches. Any unexpected ID blocks publication under this policy.",
          "Chạy dữ liệu mô phỏng có sẵn bằng Python 3.12, không cần tải tệp. Dấu vân tay dự kiến tính từ nội dung tham chiếu độc lập của bên gửi, không lấy từ bản vừa nhận. Trong bài, mỗi nội dung là chuỗi CSV UTF-8 đúng từng byte và dòng tiêu đề không tính vào dữ liệu. Các bản cùng mã giống hệt nhau chỉ tính một tệp đã kiểm tra. Cùng mã nhưng khác nội dung là mâu thuẫn, dù có một bản khớp. Theo quy tắc này, mã tệp ngoài bảng kê chặn công bố.",
        )[lang],
        worked: [
          pythonFence(deliveryManifestCode),
          outputFence(deliveryManifestOutput),
          b(
            "The empty file verifies with zero rows. The scanner-1 retry does not increase the count of verified files. Scanner-2 has the correct number of rows but different bytes; partner never arrived. Exactly two of the four expected files verify. Presence is not verification, and an unexpected file cannot stand in for the missing one.",
            "Tệp rỗng qua kiểm tra với không dòng dữ liệu. Bản gửi lại scanner-1 không làm tăng số tệp đã kiểm tra. Scanner-2 đủ số dòng nhưng sai nội dung byte; tệp đối tác chưa đến. Chỉ hai trong bốn tệp dự kiến đạt kiểm tra. Có tệp chưa chắc tệp đạt, và tệp ngoài danh sách không thay được tệp còn thiếu.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "This is a completeness check, not a signature or a guarantee the sender's manifest is itself accurate. On a real feed, agree on how to authenticate the manifest and exact byte conventions before comparing checksums. Validate schema and business rules in a separate step afterward.",
          "Đây là kiểm tra đủ tệp, không phải chữ ký hay bảo đảm bảng kê bên gửi đúng. Với nguồn thật, thống nhất cách xác thực bảng kê và quy ước byte trước khi so dấu vân tay. Sau đó vẫn phải kiểm tra lược đồ và quy tắc nghiệp vụ riêng.",
        )[lang],
        practice: [
          b(
            "Change the received scanner-2 value from 21 to 20, add the missing partner payload, and remove the unlisted file. Does the duplicate scanner-1 still block publication?",
            "Đổi giá trị nhận được của scanner-2 từ 21 thành 20, thêm tệp đối tác còn thiếu và bỏ tệp ngoài danh sách. Bản gửi lặp scanner-1 còn chặn công bố không?",
          ),
          b(
            "All four expected files now verify. The two identical scanner-1 copies still count as one file, so the policy publishes.",
            "Cả bốn tệp dự kiến đều qua kiểm tra. Hai bản scanner-1 giống hệt vẫn chỉ tính một tệp, nên lô được công bố.",
          ),
        ],
        further: b(
          "See [Python hashlib](https://docs.python.org/3.12/library/hashlib.html) for byte input and hexadecimal digests.",
          "Xem [hashlib của Python](https://docs.python.org/3.12/library/hashlib.html) để tra đầu vào byte và dấu vân tay hệ thập lục phân.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "If the correct number of files appears, why might the batch still be incomplete?",
    "Dù có đúng tổng số tệp, vì sao lô vẫn có thể thiếu?",
  ),
  [
    b(
      "One expected ID may be missing while another was repeated or unexpected.",
      "Có thể thiếu một mã dự kiến trong khi một mã khác bị lặp hoặc nằm ngoài danh sách.",
    ),
    b(
      "Every file has necessarily failed to parse.",
      "Chắc chắn không tệp nào đọc được.",
    ),
    b(
      "A verified empty file always counts as missing.",
      "Tệp rỗng đã kiểm tra luôn tính là thiếu.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
