import { deepen, p, type ReadingExpansion } from "../reading-depth";

export const pythonDepth = {
  "financial-software-python-python-environment-concept": deepen(
    p(
      "Think of a notebook as a document containing code and saved output, not as the running program itself. Its kernel is the process that owns the variables you create. The Python interpreter inside that process determines which version of Python runs and which installed packages it can find.",
      "Hãy xem notebook là tài liệu chứa mã và kết quả đã lưu, không phải chương trình đang chạy. Nhân notebook là tiến trình giữ các biến bạn tạo. Trình thông dịch trong tiến trình đó quyết định phiên bản Python chạy và những thư viện đã cài mà mã tìm được.",
    ),
    p(
      "1. Identify the executable used by the terminal and by the notebook with `sys.executable` after importing `sys`.\n2. If the paths differ, select the intended project kernel. Run installation through that project's interpreter, not whichever `pip` the terminal finds first.\n3. Record the interpreter and dependency versions, restart the kernel, and run every cell from top to bottom.",
      "1. Xác định tệp thực thi của terminal và notebook bằng `sys.executable` sau khi nhập `sys`.\n2. Nếu đường dẫn khác nhau, chọn nhân của đúng dự án. Cài thư viện qua trình thông dịch của dự án, không dùng tùy tiện lệnh `pip` đầu tiên terminal tìm được.\n3. Ghi phiên bản Python và thư viện, khởi động lại nhân rồi chạy các ô từ trên xuống.",
    ),
    p(
      "Suppose a terminal reports the project interpreter but the notebook reports a base installation. A missing pandas import in the notebook is then unsurprising, even though the script works in the terminal. Switch the notebook to the project kernel, recheck the interpreter path, and rerun the import. Then load two synthetic fee rows, 40,000 and 60,000 VND. A fresh run should produce the independently checked total of **100,000 VND**.",
      "Giả sử terminal báo trình thông dịch của dự án nhưng notebook báo bản cài cơ sở. Khi đó notebook không nhập được pandas dù terminal chạy tốt là điều có thể giải thích. Chuyển notebook sang nhân dự án, kiểm lại đường dẫn rồi thử nhập lại. Sau đó đọc hai dòng phí mô phỏng, 40.000 và 60.000 đồng. Lượt chạy sạch phải cho tổng **100.000 đồng** đã đối chiếu độc lập.",
    ),
    p(
      "If the paths match but the total changes after restarting, the import is no longer the first suspect. Check whether a cell depends on a variable left over from an earlier run, changes a table in place, or reads a different copy of the file.",
      "Nếu đường dẫn trùng nhưng tổng đổi sau khi khởi động lại, lỗi nhập thư viện không còn là nghi vấn đầu tiên. Kiểm tra ô có phụ thuộc biến từ lượt cũ, sửa trực tiếp bảng hay đọc nhầm bản sao của tệp không.",
    ),
    p(
      "A notebook still shows 100,000 VND from yesterday. Today the two fees are 40,000 and 65,000 VND. Describe a test that separates saved output from a fresh result.",
      "Notebook vẫn hiện 100.000 đồng từ hôm qua. Hôm nay hai khoản phí là 40.000 và 65.000 đồng. Nêu phép kiểm tra phân biệt kết quả lưu cũ với kết quả mới.",
    ),
    p(
      "Confirm the input path, clear the old output, restart the correct kernel, and run every cell. The new total should be **105,000 VND**. If it remains 100,000, inspect the actual file loaded and the sequence of cells before investigating rounding.",
      "Xác nhận đường dẫn đầu vào, xóa kết quả lưu, khởi động lại đúng nhân và chạy mọi ô. Tổng mới phải là **105.000 đồng**. Nếu vẫn là 100.000, kiểm tra đúng tệp đã đọc và thứ tự các ô trước khi xét làm tròn.",
    ),
  ),
  "financial-software-python-python-money-types-concept": deepen(
    p(
      "A value has a Python type and a business unit. For example, both 125 thousand VND and 125 VND might be integers. Python will add them without complaint, but the calculation is only meaningful after they are expressed in the same unit.",
      "Một giá trị có kiểu Python và đơn vị nghiệp vụ. Chẳng hạn 125 nghìn đồng và 125 đồng đều có thể là số nguyên. Python cộng chúng mà không báo lỗi, nhưng phép cộng chỉ có nghĩa sau khi đưa về cùng đơn vị.",
    ),
    p(
      "Make a field dictionary with three entries for each amount: how it is stored, the unit in the source, and the unit used in the result. For a rate, distinguish a displayed percent such as 2.5 from its fraction 0.025. For decimal inputs, create `Decimal` from the original text instead of a binary float and round only at the step the business rule specifies.",
      "Lập từ điển trường với ba mục cho mỗi khoản: cách lưu, đơn vị nguồn và đơn vị kết quả. Với tỷ lệ, phân biệt phần trăm hiển thị như 2,5 với phần số 0,025. Với đầu vào thập phân, tạo `Decimal` từ chuỗi gốc thay vì số dấu phẩy động nhị phân và chỉ làm tròn ở bước quy tắc nghiệp vụ yêu cầu.",
    ),
    p(
      "For a 100,000 VND principal at 2.5% for one period: (1) divide 2.5 by 100 to get 0.025; (2) multiply by 100,000 VND to get **2,500 VND interest**; (3) add that interest only if the requested result is the ending balance, **102,500 VND**. Reporting 2,500 and reporting 102,500 answer different questions.",
      "Với gốc 100.000 đồng và lãi suất 2,5% một kỳ: (1) chia 2,5 cho 100 để được 0,025; (2) nhân 100.000 đồng để được **lãi 2.500 đồng**; (3) chỉ cộng lãi vào gốc nếu kết quả cần là số dư cuối kỳ, **102.500 đồng**. Báo 2.500 và báo 102.500 trả lời hai câu hỏi khác nhau.",
    ),
    p(
      "If the same principal arrives as 100 in a thousand-VND column, its interest is 2.5 thousand VND. The amount has not changed. The displayed number changes because the unit did.",
      "Nếu cùng vốn gốc đến dưới dạng 100 trong cột nghìn đồng, lãi là 2,5 nghìn đồng. Khoản tiền không đổi; con số hiển thị đổi vì đơn vị đổi.",
    ),
    p(
      "A ledger reports a 1,500 VND fee; an export reports a second fee of 2.75 thousand VND. Find the total in VND.",
      "Sổ ghi phí 1.500 đồng; tệp xuất ghi thêm phí 2,75 nghìn đồng. Tính tổng theo đồng.",
    ),
    p(
      "Convert 2.75 × 1,000 = 2,750 VND, then add 1,500 to obtain **4,250 VND**. Adding 2.75 to 1,500 directly mixes units.",
      "Đổi 2,75 × 1.000 = 2.750 đồng rồi cộng 1.500 để được **4.250 đồng**. Cộng trực tiếp 2,75 với 1.500 là trộn đơn vị.",
    ),
  ),
  "financial-software-python-python-operators-concept": deepen(
    p(
      "A predicate is a test with a true or false result. Keep the parts of a policy as separate predicates: an amount threshold is about the transaction, and active status is about the account. A Boolean expression combines them without losing that distinction.",
      "Một vị từ là phép kiểm tra có kết quả đúng hoặc sai. Giữ từng phần chính sách thành vị từ riêng: ngưỡng số tiền nói về giao dịch, trạng thái hoạt động nói về tài khoản. Biểu thức logic kết hợp chúng nhưng không làm mất khác biệt đó.",
    ),
    p(
      "Read the policy as three decisions: is the amount present and valid, is it at least 500,000 VND, and is the account active? Send missing or invalid amounts to review before any numeric comparison. The waiver applies only when the last two tests are both true.",
      "Đọc chính sách thành ba quyết định: số tiền có và hợp lệ không, có ít nhất 500.000 đồng không, và tài khoản có hoạt động không? Đưa số tiền thiếu hoặc sai sang rà soát trước khi so sánh số. Chỉ miễn phí khi cả hai phép thử cuối đúng.",
    ),
    p(
      "| Amount (VND) | Active? | Decision |\n| ---: | --- | --- |\n| 499,999 | Yes | No waiver: below threshold |\n| 500,000 | Yes | Waive: equality qualifies |\n| 500,000 | No | No waiver: account inactive |\n| Missing | Yes | Review: no valid amount |",
      "| Số tiền (đồng) | Hoạt động? | Quyết định |\n| ---: | --- | --- |\n| 499.999 | Có | Không miễn: dưới ngưỡng |\n| 500.000 | Có | Miễn: đúng ngưỡng vẫn đạt |\n| 500.000 | Không | Không miễn: tài khoản không hoạt động |\n| Thiếu | Có | Rà soát: chưa có số tiền hợp lệ |",
    ),
    p(
      "Changing `>=` to `>` changes the exact-threshold row only. Replacing `and` with `or` is much broader: it can admit accounts that satisfy just one of the two policy conditions.",
      "Đổi `>=` thành `>` chỉ làm đổi dòng đúng ngưỡng. Thay `and` bằng `or` rộng hơn nhiều: có thể cho qua tài khoản chỉ thỏa một trong hai điều kiện.",
    ),
    p(
      "An active account has a recorded amount of 0 VND. Should it enter the missing-data review or the normal below-threshold path?",
      "Tài khoản đang hoạt động có số tiền ghi nhận là 0 đồng. Đi vào luồng rà soát vì thiếu hay luồng bình thường dưới ngưỡng?",
    ),
    p(
      "Use the normal below-threshold path. Zero is present and valid under this example's rules; it fails the amount condition. A missing amount has no known value to compare.",
      "Dùng luồng bình thường dưới ngưỡng. Số 0 có mặt và hợp lệ theo quy tắc ví dụ; nó không thỏa điều kiện số tiền. Khoản thiếu không có giá trị đã biết để so sánh.",
    ),
  ),
  "financial-software-python-python-loops-concept": deepen(
    p(
      "The most useful collection follows the job it must perform. A list stores the original row order, a set can tell whether an identifier has been seen, and a dictionary holds one running summary per group. These jobs are separate; a set of amounts cannot determine which transactions are duplicates.",
      "Tập hợp hữu ích nhất tùy công việc. List giữ thứ tự dòng, set cho biết mã đã gặp chưa, và dict giữ một tổng hợp lũy kế mỗi nhóm. Các việc này tách biệt; set các số tiền không xác định được giao dịch nào trùng.",
    ),
    p(
      "Before looping, define the unique record key and the grouping key. Check transaction ID first and keep a separate exception record if it repeats. For each accepted row, add its amount to the group total and increment the group count. Do not overwrite the total with the last row's amount.",
      "Trước khi duyệt, định nghĩa khóa bản ghi duy nhất và khóa gộp. Kiểm mã giao dịch trước và ghi ngoại lệ riêng nếu lặp. Với mỗi dòng hợp lệ, cộng tiền vào tổng nhóm và tăng số lượt. Không ghi đè tổng bằng số tiền dòng cuối.",
    ),
    p(
      "Three import rows have IDs A17, A18 and A17, all on account A and all for 80,000 VND. A17 and A18 are two events; the last A17 is an exact retry in this example. The accepted count is **2** and the total is **160,000 VND**. Using unique amounts would incorrectly return just 80,000 VND; accepting every row would return 240,000 VND.",
      "Ba dòng nhập có mã A17, A18 và A17, đều của tài khoản A và đều 80.000 đồng. A17 và A18 là hai giao dịch; A17 cuối là lần nhập lại y hệt trong ví dụ. Số lượt hợp lệ là **2** và tổng **160.000 đồng**. Lấy tiền không trùng sẽ sai thành 80.000 đồng; nhận cả ba dòng cho 240.000 đồng.",
    ),
    p(
      "If the second A17 has a different amount, do not silently throw it away or count it twice. It might be a correction, an ID collision, or a broken import. Reconcile the version field or source receipt before updating the report.",
      "Nếu A17 thứ hai có số tiền khác, không âm thầm bỏ hay đếm hai lần. Đó có thể là điều chỉnh, trùng mã hoặc nhập lỗi. Đối chiếu trường phiên bản hoặc chứng từ gốc rồi mới cập nhật báo cáo.",
    ),
    p(
      "Rows B10 for 50,000 VND and B11 for 50,000 VND are followed by a repeat of B11. Which keys do you use, and what should the group report?",
      "Dòng B10 50.000 đồng và B11 50.000 đồng được theo sau bởi B11 lặp. Dùng khóa nào và báo số nhóm ra sao?",
    ),
    p(
      "Use transaction ID to flag the repeat, then group the two accepted rows by account B. Report **2 transactions, 100,000 VND**, and record the repeated B11 as a separate exception.",
      "Dùng mã giao dịch để đánh dấu dòng lặp, rồi gộp hai dòng hợp lệ theo tài khoản B. Báo **2 giao dịch, 100.000 đồng**, và ghi lần lặp B11 thành ngoại lệ riêng.",
    ),
  ),
  "financial-software-python-numpy-axes-concept": deepen(
    p(
      "An axis is a position in an array's shape. In a table shaped (3, 2), axis 0 indexes the three rows and axis 1 the two columns. Summing over one axis removes it from the result; the other axis describes what each output means.",
      "Trục là một vị trí trong hình dạng mảng. Với bảng hình dạng (3, 2), trục 0 đánh chỉ số ba hàng và trục 1 đánh chỉ số hai cột. Cộng theo một trục làm mất trục đó trong kết quả; trục còn lại cho biết ý nghĩa từng đầu ra.",
    ),
    p(
      "Name the dimensions before writing the operation. With dates as rows and assets as columns, use `sum(axis=0)` for one total per asset and `sum(axis=1)` for one total per date. Check the number and labels of the outputs rather than trusting the operation because it runs.",
      "Đặt tên các chiều trước khi viết thao tác. Với ngày trên hàng và tài sản trên cột, dùng `sum(axis=0)` để lấy tổng mỗi tài sản và `sum(axis=1)` để lấy tổng mỗi ngày. Kiểm số lượng và nhãn kết quả thay vì tin thao tác chỉ vì nó chạy.",
    ),
    p(
      "For three dates with two assets, take flows (2, 5), (3, 1), and (4, 2) in million VND. The asset totals are 2+3+4 = **9** and 5+1+2 = **8**; the date totals are **7, 4 and 6**. Both routes reconcile to 17 million VND but describe different entities.",
      "Trong ba ngày với hai tài sản, dòng tiền là (2, 5), (3, 1) và (4, 2) triệu đồng. Tổng mỗi tài sản là 2+3+4 = **9** và 5+1+2 = **8**; tổng mỗi ngày là **7, 4 và 6**. Cả hai cách đều đối soát thành 17 triệu đồng nhưng mô tả đơn vị khác nhau.",
    ),
    p(
      "A length-two vector can broadcast across the columns of that array, applying one offset per asset. To apply one offset per date instead, supply three rows and one column. A square table can make even the wrong orientation appear compatible; check a known cell.",
      "Vectơ dài hai có thể mở rộng theo các cột, áp một độ lệch mỗi tài sản. Nếu muốn một độ lệch mỗi ngày, dùng ba hàng một cột. Bảng vuông có thể khiến hướng sai vẫn tương thích; kiểm một ô đã biết.",
    ),
    p(
      "Add per-asset offsets (10, 20) to the three-date table above. What is the first row, and why isn't it (12, 15)?",
      "Cộng độ lệch theo tài sản (10, 20) vào bảng ba ngày trên. Hàng đầu là gì và vì sao không phải (12, 15)?",
    ),
    p(
      "The first row is **(12, 25)**: add 10 to the first asset and 20 to the second. (12, 15) would use the first asset's offset on both columns.",
      "Hàng đầu là **(12, 25)**: cộng 10 vào tài sản đầu và 20 vào tài sản thứ hai. (12, 15) là dùng độ lệch tài sản đầu cho cả hai cột.",
    ),
  ),
  "financial-software-python-pandas-load-join-concept": deepen(
    p(
      "A join attaches information by matching keys. It matches rows, not merely labels in a lookup cell, so two matching rows on the right contribute two rows to the result. For a financial ledger, that can inflate totals even though every match is valid syntactically.",
      "Phép nối gắn thông tin bằng cách khớp khóa. Nó khớp các dòng, không chỉ nhãn trong một ô tra cứu, nên hai dòng khớp bên phải tạo hai dòng kết quả. Với sổ tài chính, tổng có thể bị thổi phồng dù mọi ghép đều hợp lệ về cú pháp.",
    ),
    p(
      "Write down what a row means on both sides, then test the expected cardinality. If several transactions can share one branch but each branch should have one reference row, require a many-to-one merge. Keep the ledger on the left, record unmatched IDs, and reconcile row count and signed totals before and after.",
      "Ghi mỗi dòng đại diện gì ở hai phía rồi kiểm quan hệ mong muốn. Nếu nhiều giao dịch chung một chi nhánh và chi nhánh chỉ có một dòng tra, yêu cầu nối nhiều-một. Giữ sổ bên trái, ghi mã không khớp và đối soát số dòng cùng tổng có dấu trước và sau.",
    ),
    p(
      "A ledger has A=100 and B=200 thousand VND. In the lookup, A appears twice and B once. A naive join returns 100, 100 and 200, a total of **400** instead of **300 thousand VND**. Detect the repeated lookup key, check which record is valid at the transaction date, and then join with that rule.",
      "Sổ có A=100 và B=200 nghìn đồng. Bảng tra có A hai lần, B một. Nối ngay sẽ cho 100, 100, 200, tổng **400** thay vì **300 nghìn đồng**. Phát hiện khóa tra lặp, kiểm dòng nào có hiệu lực tại ngày giao dịch rồi nối theo quy tắc đó.",
    ),
    p(
      "If B has no lookup match, a left join can retain its 200 and expose a missing attribute. An inner join would drop it. Neither behavior justifies assuming the missing attribute has value zero.",
      "Nếu B không khớp, nối trái giữ 200 và cho thấy thiếu thuộc tính. Nối trong sẽ bỏ dòng đó. Không cách nào biện minh cho việc mặc định thuộc tính thiếu bằng 0.",
    ),
    p(
      "Three transactions all use branch C. There are two lookup rows for C, one current and one expired. What check prevents double counting?",
      "Ba giao dịch đều dùng chi nhánh C. Có hai dòng tra C, một hiện hành và một hết hiệu lực. Phép kiểm nào ngăn đếm đôi?",
    ),
    p(
      "Match using the effective date so each transaction has at most one valid lookup row, then assert the row counts still match and totals reconcile. Removing a duplicate arbitrarily can keep the wrong historical assignment.",
      "Ghép theo ngày hiệu lực để mỗi giao dịch có tối đa một dòng tra hợp lệ, rồi kiểm số dòng giữ nguyên và tổng khớp. Bỏ dòng lặp tùy ý có thể giữ sai thông tin lịch sử.",
    ),
  ),
} satisfies Record<string, ReadingExpansion>;
