import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const taskSpillCode = `from statistics import median

# Same stage attempt; task status, shuffle read MiB, disk spill MiB, duration ms.
tasks = [
    (0, "SUCCESS", 200, 0, 1300),
    (1, "SUCCESS", 224, 0, 1400),
    (2, "SUCCESS", 208, 96, 5100),
    (3, "SUCCESS", 216, 0, 1500),
    (4, "FAILED", 250, 180, 6400),
]
accepted = [row for row in tasks if row[1] == "SUCCESS"]
read_median = median(row[2] for row in accepted)
duration_median = median(row[4] for row in accepted)
print(f"successful={len(accepted)},median_read={read_median:g} MiB,median_time={duration_median:g} ms")
for ident, _, read, disk, ms in accepted:
    label = "inspect-spill" if disk > 0 and ms > 2 * duration_median else "peer"
    print(f"task {ident}: read={read},disk_spill={disk},time={ms},{label}")
print("failed attempts:", sum(status == "FAILED" for _, status, *_ in tasks))`;

export const taskSpillOutput = `successful=4,median_read=212 MiB,median_time=1450 ms
task 0: read=200,disk_spill=0,time=1300,peer
task 1: read=224,disk_spill=0,time=1400,peer
task 2: read=208,disk_spill=96,time=5100,inspect-spill
task 3: read=216,disk_spill=0,time=1500,peer
failed attempts: 1`;

export const readingTaskSpill = note(
  "separate-shuffle-traffic-from-task-spill",
  b(
    "Read task spill separately from shuffle traffic",
    "Đọc lượng ghi tạm ra đĩa riêng với lượng dữ liệu trao đổi",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Shuffle read records data fetched from upstream work. Disk spill records bytes written to disk by spillable processing when it cannot keep everything needed in memory. A task can read substantial shuffle data and never spill; a task with ordinary shuffle read can spill. Compare within the same stage attempt and verify the workload before tuning.",
          "Lượng đọc sau trao đổi cho biết tác vụ nhận bao nhiêu dữ liệu từ bước trước. Lượng ghi tạm ra đĩa cho biết tác vụ đã ghi bao nhiêu byte khi không thể giữ hết dữ liệu xử lý cần thiết trong bộ nhớ. Đọc nhiều không nhất thiết phải ghi tạm; lượng đọc bình thường vẫn có thể đi cùng ghi tạm. Hãy so trong cùng một lượt chạy giai đoạn và xác minh tải trước khi chỉnh cấu hình.",
        )[lang],
        method: b(
          "The embedded task table is synthetic, not a benchmark. It models successful tasks and one failed attempt from the same stage attempt, with no speculative duplicates. Zero spill here is measured zero. Compare median read and duration only across successful peers; report the failed attempt separately. The two-times-median flag is a lab rule for investigation, not a universal threshold.",
          "Bảng tác vụ giả lập, không phải số đo tốc độ. Bảng mô phỏng các tác vụ thành công và một lượt lỗi trong cùng giai đoạn, không có bản chạy dự phòng trùng. Ở đây số 0 là giá trị ghi tạm đo được. Tính trung vị lượng đọc và thời gian trên các tác vụ thành công; báo riêng lượt lỗi. Mốc gấp hai trung vị chỉ để chọn ca cần xem trong bài, không phải ngưỡng chung.",
        )[lang],
        worked: [
          pythonFence(taskSpillCode),
          outputFence(taskSpillOutput),
          b(
            "Task 2 reads 208 MiB, near the 212 MiB median, but spills 96 MiB and takes 5,100 ms. Task 1 reads more without disk spill. Check the task timeline, executor pressure and aggregations that materialize large values; this table alone cannot identify the cause. The failed attempt may also matter for cost but must not be counted like a successful peer.",
            "Tác vụ 2 đọc 208 MiB, gần trung vị 212 MiB, nhưng ghi tạm 96 MiB và mất 5.100 ms. Tác vụ 1 đọc nhiều hơn mà không ghi tạm. Hãy kiểm tra diễn biến tác vụ, áp lực trên executor và các phép tổng hợp phải giữ giá trị lớn; riêng bảng này chưa xác định được nguyên nhân. Lượt lỗi có thể phát sinh chi phí nhưng không được tính như một tác vụ thành công.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "High bytes alone do not diagnose pressure",
          "Nhiều byte chưa đủ để chẩn đoán áp lực",
        ),
        variation: b(
          "Raise task 1's read count substantially but leave its measured disk spill at zero. Do not infer spill from the higher read count. In the real Spark UI also inspect missing metrics explicitly, keep memory spill separate from disk spill, and check data and output parity before adopting a fix.",
          "Tăng mạnh lượng đọc của tác vụ 1 nhưng giữ lượng ghi tạm đo được bằng 0. Không suy ra có ghi tạm chỉ vì đọc nhiều. Trên Spark UI thật, kiểm tra riêng chỉ số bị thiếu, tách chỉ số spill bộ nhớ khỏi spill đĩa và đối chiếu dữ liệu, kết quả trước khi áp dụng cách sửa.",
        )[lang],
        practice: [
          b(
            "Set task 2's disk spill to zero while keeping its duration. Which observation should remain in the diagnosis?",
            "Đặt lượng ghi tạm của tác vụ 2 về 0, giữ nguyên thời gian. Nhận xét nào vẫn đúng để chẩn đoán?",
          ),
          b(
            "Task 2 is still slow relative to its peers. The spill-based flag disappears; examine other runtime signals rather than assigning the delay to spill.",
            "Tác vụ 2 vẫn chậm so với nhóm. Cờ dựa trên ghi tạm biến mất; cần xem tín hiệu chạy khác thay vì quy chậm trễ cho ghi tạm.",
          ),
        ],
        further: b(
          "[Source](https://spark.apache.org/docs/3.5.10/monitoring.html#executor-task-metrics): Find diskBytesSpilled and shuffleReadMetrics in the Spark task-metrics table. In your diagnosis, keep shuffle bytes fetched to disk separate from bytes spilled by a task.",
          "[Source](https://spark.apache.org/docs/3.5.10/monitoring.html#executor-task-metrics): Tra diskBytesSpilled và shuffleReadMetrics trong bảng chỉ số tác vụ Spark (tiếng Anh). Khi chẩn đoán, tách dữ liệu trao đổi được tải xuống đĩa khỏi dữ liệu tác vụ phải ghi tạm ra đĩa.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Which observed task offers direct evidence of disk spill here?",
    "Tác vụ nào có bằng chứng trực tiếp đã ghi tạm ra đĩa?",
  ),
  [
    b(
      "Task 2, because its disk spill counter is positive.",
      "Tác vụ 2, vì chỉ số ghi tạm ra đĩa dương.",
    ),
    b(
      "Task 1, because it has the largest successful shuffle read.",
      "Tác vụ 1, vì đọc sau trao đổi nhiều nhất trong nhóm thành công.",
    ),
    b(
      "All successful tasks, because every task reads shuffled data.",
      "Mọi tác vụ thành công, vì tất cả đều đọc dữ liệu sau trao đổi.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
