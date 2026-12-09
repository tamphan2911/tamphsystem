import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b } from "./contract";

const layers = b(
  `| Layer | What it decides |
| --- | --- |
| HDFS file blocks | Where bytes of the file are stored and replicated |
| Spark scan partitions | Which portions of the input tasks are assigned to read |
| Spark shuffle partitions | How intermediate records are redistributed by a key |
| Parquet row groups | Which row ranges have associated column segments and metadata |`,
  `| Lớp | Lớp này quyết định gì? |
| --- | --- |
| Khối tệp HDFS | Các byte của tệp lưu ở đâu và tạo bản sao ở đâu |
| Phân vùng đọc của Spark | Tác vụ được giao đọc phần đầu vào nào |
| Phân vùng trao đổi của Spark | Bản ghi trung gian được phân lại theo khóa như thế nào |
| Nhóm dòng Parquet | Khoảng dòng nào có phần dữ liệu theo cột và siêu dữ liệu tương ứng |`,
);

export const readingHdfs = note(
  "storage-blocks-and-spark-tasks",
  b(
    "Separate storage blocks from Spark tasks",
    "Phân biệt khối lưu trữ với tác vụ Spark",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A team moves its shipment archive from one disk to HDFS, the Hadoop Distributed File System. That changes how bytes are stored and read, not how the delivery metric is defined. HDFS manages files; Spark plans and runs computations. Spark in local mode can read a regular file on one computer without a running HDFS cluster.",
          "Một nhóm chuyển kho vận đơn từ một ổ đĩa sang HDFS, hệ thống tệp phân tán của Hadoop. Việc này đổi cách lưu và đọc byte, không đổi cách định nghĩa chỉ tiêu giao hàng. HDFS quản lý tệp; Spark lập kế hoạch và chạy phép tính. Ở chế độ cục bộ, Spark đọc được tệp thường trên một máy mà không cần cụm HDFS.",
        )[lang],
        method: b(
          "The HDFS NameNode keeps file names and block metadata. DataNodes read and write the actual block data. A file's blocks can be replicated across servers. A Spark executor instead runs tasks; an executor is not automatically a DataNode. Spark can use other storage systems, and HDFS can serve programs that do not use Spark.",
          "NameNode của HDFS quản lý tên tệp và siêu dữ liệu về khối. Các DataNode đọc, ghi dữ liệu thực của khối. Khối của một tệp có thể có bản sao ở nhiều máy. Tiến trình thực thi Spark thì chạy tác vụ; nó không mặc nhiên là DataNode. Spark dùng được kho lưu trữ khác, còn HDFS phục vụ được cả chương trình không dùng Spark.",
        )[lang],
        worked: [
          b(
            "An operations archive stores one Parquet file under hub=NORTH. Its bytes span several HDFS blocks. When the analyst requests NORTH only, that directory label can help Spark skip other hubs. Spark may read the NORTH file through separate scan tasks; a later group-by can redistribute results again. None of those three boundaries is necessarily the same.",
            "Kho vận hành lưu một tệp Parquet dưới thư mục hub=NORTH. Các byte của tệp trải trên nhiều khối HDFS. Khi chỉ lấy NORTH, nhãn thư mục giúp Spark bỏ qua điểm khác. Spark có thể giao nhiều tác vụ đọc tệp NORTH; bước nhóm sau đó có thể phân lại kết quả thêm lần nữa. Ba cách chia này không nhất thiết trùng nhau.",
          )[lang],
          layers[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Replication does not repair source values",
          "Nhân bản không sửa giá trị sai trong tệp",
        ),
        variation: b(
          "If a DataNode fails and a healthy replica is available, clients may still read the stored block. If the same file originally records a wrong shipment hub, every replica carries that mistake. Verify source meaning with the manifest and check plan behavior with the Spark plan; neither substitutes for the other.",
          "Nếu một DataNode hỏng nhưng còn bản sao tốt, máy khách vẫn có thể đọc khối đã lưu. Nếu tệp gốc ghi sai điểm của vận đơn thì mọi bản sao đều chứa lỗi đó. Đối chiếu nghiệp vụ với danh sách điều phối và xem Spark thực hiện bằng kế hoạch chạy; hai phép kiểm tra không thay thế nhau.",
        )[lang],
        practice: [
          b(
            "A coworker proposes doubling HDFS replication to fix a slow group-by on a dominant hub key. Separate the failure they are addressing from the symptom observed in the job. What would you inspect first?",
            "Đồng nghiệp đề xuất tăng gấp đôi số bản sao HDFS để sửa phép nhóm chạy chậm do một điểm chiếm đa số. Hãy tách vấn đề mà tăng bản sao giải quyết khỏi dấu hiệu trong tác vụ. Bạn sẽ kiểm tra gì trước?",
          ),
          b(
            "Replication primarily changes availability and storage cost. A skewed shuffle is a computation issue. Examine record counts and run time per task, then verify whether one key dominates before changing the layout or query.",
            "Nhân bản chủ yếu đổi mức độ sẵn sàng và chi phí lưu trữ. Trao đổi dữ liệu bị lệch là vấn đề tính toán. Xem số dòng và thời gian mỗi tác vụ, rồi kiểm tra có một khóa chiếm đa số không trước khi đổi bố trí hay truy vấn.",
          ),
        ],
        further: b(
          "Source: [Apache Hadoop HDFS architecture](https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html). Focus on NameNode, DataNodes and replication.",
          "Source (tiếng Anh): [Kiến trúc HDFS của Apache Hadoop](https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html). Đọc phần về NameNode, DataNode và bản sao.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Which quantity primarily describes where the file bytes live?",
    "Thông tin nào chủ yếu mô tả nơi lưu các byte của tệp?",
  ),
  [
    b(
      "The HDFS block locations and replicas.",
      "Vị trí các khối HDFS và bản sao.",
    ),
    b(
      "The Spark shuffle partition count.",
      "Số phân vùng trao đổi trong Spark.",
    ),
    b(
      "The number of hub rows in the final report.",
      "Số dòng theo điểm trong báo cáo cuối.",
    ),
  ],
  { correct: 0, minutes: 24 },
);
