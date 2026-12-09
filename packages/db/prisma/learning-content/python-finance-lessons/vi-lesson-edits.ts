type Section = (code: string) => string;
const sections = {
  "setup-first-program": (code) => `## Viết chương trình tính số dư

Tài khoản có 1.200 nghìn đồng đầu kỳ và được nộp thêm 150 nghìn đồng. Hãy đặt tên cho từng đầu vào để biết số nào là tiền có sẵn, số nào là tiền nộp thêm. Chương trình tính số dư rồi in kết quả.

${code}

Python tính biểu thức bên phải dấu \`=\` trước, rồi gán kết quả cho \`ending_balance\`. Lệnh \`print\` in \`1350\` ra khung kết quả. Sau khi sửa mã, bạn phải chạy lại để thấy kết quả mới.

## Thử hai lần chạy

Đổi khoản nộp thành 0, sau đó thử 200. In cả số dư đầu kỳ và cuối kỳ trên hai dòng. Hai lần chạy phải giữ nguyên dòng đầu là \`1200\`, còn dòng thứ hai lần lượt là \`1200\` và \`1400\`.`,
  "numbers-type-choices": (code) => `## Chọn kiểu theo ý nghĩa của dữ liệu

- \`int\`: Số nguyên, chẳng hạn số cổ phiếu trong lệnh mua.
- \`float\`: Số gần đúng, thích hợp cho nhiều tỷ lệ và ước tính.
- \`str\`: Chuỗi, chẳng hạn mã chứng khoán hoặc mã tài khoản.
- \`bool\`: Giá trị \`True\` hoặc \`False\`, chẳng hạn giao dịch đã thanh toán hay chưa.

${code}

Kết quả là \`0071 int\`. Nếu gọi \`int("0071")\`, Python trả \`71\` và mất hai số 0 đầu. Chuỗi có toàn chữ số vẫn có thể là mã, không phải số lượng.

## Đặt tên kèm đơn vị

Dùng tên như \`price_cents\` và \`rate_decimal\` để tránh nhầm cent với đô la, hoặc nhầm 5 với tỷ lệ 0,05. Nếu cần ghi lại lý do chọn đơn vị, viết chú thích bắt đầu bằng \`#\` bên ngoài chuỗi.

Hãy thêm \`print(type("True"), type(True))\` rồi chạy. Dòng này phân biệt chuỗi có bốn ký tự với giá trị logic.`,
  "numbers-operators-and-units": (
    code,
  ) => `## Đổi lãi suất phần trăm trước khi tính

Nếu người dùng nhập 8 để chỉ 8%, chia cho 100 để được tỷ lệ 0,08. Gốc 500 nghìn đồng sinh 40 nghìn đồng tiền lãi sau một kỳ; cuối kỳ có 540 nghìn đồng.

${code}

Dòng in thứ hai cho kết quả xấp xỉ 583,2 nghìn đồng sau hai kỳ với lãi nhập gốc. Python tính \`1 + rate\` trong ngoặc trước, sau đó lũy thừa với \`** 2\`, rồi nhân tiền gốc. Số \`float\` có thể hiện thêm vài chữ số ở cuối; đừng coi đó là số tiền chính xác đến từng chữ số.

## Chia thành lô

Với 17 cổ phiếu và lô 5 cổ phiếu, \`17 // 5\` cho 3 lô đủ, \`17 % 5\` cho 2 cổ phiếu lẻ. \`17 / 5\` cho 3,4, không phải số lô đủ để đặt lệnh. Chạy cả ba rồi thử 15 cổ phiếu để kiểm tra trường hợp chia hết. Thử thêm \`rate_percent = 0\`: cả hai số dư phải bằng tiền gốc.`,
  "numbers-keyboard-and-output": (code) => `## Nhập chuỗi rồi chuyển sang số

\`input()\` trả chuỗi, kể cả khi người dùng gõ chữ số. Vì vậy \`"3" + "2"\` cho \`"32"\`, không phải 5. Trong ví dụ, số cổ phiếu phải là số nguyên; giá mỗi cổ phiếu là số có thể có phần lẻ.

${code}

Trong ô **Dữ liệu đầu vào** của trình chạy, nhập \`4\` ở dòng đầu và \`32.50\` ở dòng sau (dùng dấu chấm thập phân). Khi chạy bằng dòng lệnh, nhập từng giá trị rồi nhấn Enter. Kết quả là \`Trade total: 130.00\`.

## Định dạng khi in

Trong chuỗi f, \`{amount:.2f}\` hiển thị hai chữ số sau dấu chấm nhưng không thay đổi biến \`amount\`. Khi cần tính chính xác theo cent, dùng số cent nguyên hoặc tạo \`Decimal\` từ chuỗi; định dạng hai chữ số không làm phép tính \`float\` trở nên chính xác tuyệt đối.

Chạy lại với \`0\` cổ phiếu, rồi thử \`4.5\` ở dòng đầu. Trường hợp thứ hai báo \`ValueError\` vì \`int("4.5")\` không tự làm tròn.`,
  "numbers-classify-errors": () => `## Đọc lỗi từ trường hợp nhỏ nhất

Khi kết quả không đúng, ghi lại đầu vào và chạy lại một ví dụ ngắn. Nếu Python báo lỗi, đọc dòng cuối cùng để biết loại lỗi rồi tìm dòng mã liên quan.

- \`print(total\` thiếu dấu ngoặc đóng: \`SyntaxError\`.
- \`float("unknown")\` không đổi được chuỗi đó thành số: \`ValueError\`.
- \`450 + "25"\` cộng hai kiểu không tương thích: \`TypeError\`.
- \`450 * 8\` vẫn chạy, nhưng sai nếu 8 nghĩa là 8%. Đây là lỗi trong cách tính, không phải lỗi cú pháp.

## Lần ngược từ kết quả sai

Gốc là 1.000 và lãi suất nhập vào là 5%. Chương trình in \`6000.00\` thay vì \`1050.00\`. Hãy viết hai dòng Python để chạy lần lượt công thức dùng \`1 + 5\` và công thức dùng \`1 + 5 / 100\`. Sau khi sửa, thử cả mức 5% và 0%. Nếu chỉ thử 0%, bạn sẽ không phát hiện lỗi quên chia cho 100.`,
  "control-boolean-tests": (code) => `## Viết điều kiện kiểm tra giao dịch

Giao dịch từ 1.000 nghìn đồng trở lên cần xem lại. Biểu thức \`amount >= 1000\` cho \`False\` ở 999, \`True\` ở 1.000 và 1.001. Trường hợp đúng ngưỡng giúp phân biệt \`>=\` với \`>\`.

${code}

Dấu hai chấm mở khối của \`if\`; câu lệnh thụt lề chỉ chạy khi điều kiện đúng. Dòng cuối không thụt lề nên luôn chạy. Dùng \`=\` để gán giá trị, \`==\` để so sánh bằng và \`!=\` để so sánh khác.

Trước khi chạy với \`amount = 999\`, đoán xem còn mấy dòng in. Sau đó đổi thành \`1000\` và so kết quả: chỉ lần thứ hai mới in thêm thông báo cần xem lại giao dịch.`,
  "control-if-else": (code) => `## Chọn đúng một nhánh

Tài khoản có 150 nghìn đồng. Ví dụ giả sử yêu cầu rút là số dương. Nếu số tiền rút không vượt số dư, chương trình trừ tiền; nếu không, chương trình từ chối và giữ nguyên số dư.

${code}

![Sơ đồ kiểm tra số dư: rút đúng số dư vẫn được chấp nhận. Nếu rút nhiều hơn số dư thì giữ nguyên số dư.](/course-materials/python-finance/withdrawal.svg)

Rút 150 cho \`Approved 0\`; rút 151 cho \`Declined 150\`. Với ví dụ này, dùng \`<=\` để nhận cả trường hợp đúng ngưỡng. Khi viết chương trình nhận dữ liệu thật, phải kiểm tra thêm yêu cầu dương trước khi trừ tiền.

Chạy với yêu cầu 100. Sau đó chuyển lệnh \`print\` vào trong \`else\` và chạy lại: lần rút hợp lệ không còn in kết quả. Vì muốn báo kết quả cho cả hai nhánh, hãy đặt lệnh in bên ngoài.`,
  "functions-define-and-call": (code) => `## Tách phép tính khỏi lệnh in

Hai báo cáo cùng cần tính số tiền thu được khi bán cổ phiếu. Thay vì viết phép tính hai lần, đặt tên \`net_proceeds\` cho hàm và dùng đối số khác nhau ở mỗi lần gọi.

${code}

Khi đọc \`def\`, Python chỉ định nghĩa hàm. Câu lệnh \`net_proceeds(3, 20, 2)\` mới thực hiện phép tính với ba đối số, tương ứng với các tham số \`shares\`, \`price\`, \`fee\`. Hai lần gọi trả 58 và 100; lệnh cuối in \`58 100\`.

Thử thay \`return\` bằng \`print\`. Hai số vẫn xuất hiện, nhưng \`first\` và \`second\` đều là \`None\`; không thể dùng chúng để tính tổng. Khôi phục \`return\`, rồi thử \`net_proceeds(0, 20, 2)\`. Theo công thức hiện tại kết quả là −2. Nếu nghiệp vụ quy định không bán thì không thu phí, cần bổ sung quy tắc đó và kiểm thử riêng.`,
  "functions-trace-function": (code) => `## Theo dõi lời gọi hàm

Mô tả đầu vào, đơn vị và giá trị trả về trước khi viết hàm. Ở đây \`annual_interest\` nhận tiền gốc và lãi suất năm theo phần trăm, rồi trả **riêng tiền lãi một năm**, cùng đơn vị với tiền gốc.

${code}

![Sơ đồ lời gọi: annual_interest nhận 800 và 5, gọi rate_to_decimal(5), nhận 0,05 rồi trả 40.](/course-materials/python-finance/function-call.svg)

Khi tới \`rate_to_decimal(percent)\`, hàm ngoài chờ hàm đổi tỷ lệ trả kết quả \`0.05\`. Giá trị đó được gán cho \`rate\` trong \`annual_interest\`. Hàm ngoài trả \`40.0\` cho lệnh in; nó không cộng tiền gốc.

Viết và chạy \`assert annual_interest(800, 0) == 0\` và \`assert annual_interest(0, 5) == 0\`. Hai trường hợp này kiểm tra lãi suất bằng 0 và vốn bằng 0. Với kết quả \`float\` có sai số nhỏ, dùng \`math.isclose\` với sai số cho phép phù hợp, thay vì so sánh bằng tuyệt đối.`,
  "functions-scope-defaults": (
    code,
  ) => `## Biến bên trong hàm và giá trị mặc định

Biến \`gross\` được tạo trong hàm và chỉ dùng được ở đó. Nếu bên gọi cần giá trị này, hãy trả về bằng \`return\`, không đọc trực tiếp biến bên trong hàm.

${code}

Hai lần gọi in \`40\` và \`42\`. Lần đầu bỏ qua phí nên dùng mặc định \`fee=0\`. Lần hai truyền đối số theo tên để thấy rõ \`2\` là tiền phí, không phải số cổ phiếu hay giá.

Dùng tham số thay cho biến toàn cục khi phí thay đổi theo giao dịch. Số 0 là mặc định phù hợp ở đây. Nếu cần tham số danh sách không bắt buộc, dùng mặc định \`None\` rồi tạo danh sách mới trong hàm; một danh sách đặt trực tiếp trong phần định nghĩa sẽ được dùng chung qua các lần gọi.

Chạy \`assert trade_total(4, 10) == trade_total(4, 10, fee=0)\`, rồi thử phí 3 để xem giá trị mặc định có bị dùng nhầm không.`,
  "strings-normalize-and-inspect": (
    code,
  ) => `## Chuẩn hóa nhãn trước khi áp dụng quy tắc

Hai nhãn có thể cùng mô tả một khoản phí nhưng khác chữ hoa và khoảng trắng. Giữ nhãn gốc để đối chiếu, rồi tạo chuỗi riêng dùng cho việc phân loại.

${code}

\`strip()\` bỏ khoảng trắng ở hai đầu, không đụng tới khoảng trắng giữa các từ. \`lower()\` và \`upper()\` trả chuỗi mới. Dùng \`startswith(...)\` và \`endswith(...)\` để kiểm tra phần đầu hoặc cuối. Ví dụ in \`fee: monthly service\` rồi hai dòng \`True\`.

\`find(":")\` trả vị trí đầu tiên của dấu hai chấm, hoặc \`-1\` nếu không có. Đừng viết \`if label.find(":"):\`: vị trí 0 bị coi là sai còn −1 lại được coi là đúng. Khi chỉ cần biết có dấu hay không, dùng \`":" in label\`.

Hãy chạy lại với \`"   "\`, \`" Fee: "\` và \`" : service "\`. Dấu hai chấm không đủ để kết luận nhãn hợp lệ: thử dùng \`partition(":")\` và yêu cầu phần trước lẫn phần sau đều có nội dung sau khi bỏ khoảng trắng.`,
  "lists-slicing-and-sorting": (
    code,
  ) => `## Tạo bản dùng để sắp xếp, giữ dữ liệu gốc

${code}

Ba khoản gần nhất là \`[20, -7, 50]\`. \`sorted(recent)\` trả danh sách mới \`[-7, 20, 50]\`. Ngược lại, \`recent.sort()\` sửa chính danh sách \`recent\` và trả \`None\`. \`recent.reverse()\` chỉ đảo thứ tự hiện có, không xếp từ nhỏ đến lớn.

\`flows[:3]\` **lấy ba phần tử đầu**. \`flows[::2]\` lấy phần tử ở chỉ số 0, 2, 4, v.v. Trên dữ liệu này, hai kết quả là \`[30, -18, 20]\` và \`[30, 20, 50]\`. Phép cắt tạo danh sách bên ngoài mới nhưng vẫn dùng chung các danh sách con nếu có. Gán \`working = flows\` không tạo bản sao.

In hai lát cắt rồi in lại \`flows\` để kiểm tra không đổi dữ liệu gốc. Khi tính số dư từng bước, không xếp lại các khoản theo giá trị: tổng cuối có thể giữ nguyên nhưng thời điểm số dư xuống thấp sẽ khác.`,
  "files-files-and-formats":
    () => `## Chọn cách lưu để lần chạy sau đọc lại được

Nhật ký văn bản phù hợp cho ghi chú theo trình tự. CSV phù hợp khi mỗi giao dịch là một dòng và các dòng cùng dùng một bộ cột. JSON thích hợp khi một giao dịch hoặc một cấu hình chứa nhiều nhóm dữ liệu lồng nhau.

Đường dẫn tương đối như \`"transactions.csv"\` được tính từ thư mục làm việc hiện tại, không nhất thiết là thư mục chứa tệp Python. Khi không tìm thấy tệp, chạy \`from pathlib import Path; print(Path.cwd())\` để xem Python đang tìm ở đâu. Trong trình chạy trên web, tệp được tạo trong môi trường của trình chạy, không xuất hiện trực tiếp trên máy bạn.

Dùng \`with open(...) as file:\` để tệp được đóng khi rời khối lệnh. Đặt \`encoding="utf-8"\` khi làm việc với dữ liệu UTF-8. Với cột tính theo cent, lưu \`120525\` thay vì chuỗi hiển thị \`"1,205.25"\`; chuỗi có dấu tách hàng nghìn khó dùng trực tiếp để tính.

Tự thử với một tệp riêng: chọn một dòng có tên tiếng Việt có dấu, ghi bằng UTF-8 rồi đọc lại bằng Python. Kiểm tra chuỗi đọc được bằng \`assert\`, không chỉ nhìn kết quả trên màn hình.`,
  "files-sample-ledger": () => `## Tệp mẫu để luyện đối chiếu giao dịch

Tệp tải xuống có ba cột: \`id\` là mã giao dịch, \`memo\` là ghi chú, \`amount_cents\` là số tiền có dấu tính bằng cent nguyên. Số âm là khoản chi; các số 0 trong mã và dấu phẩy bên trong ghi chú đều phải được giữ nguyên.

1. Mở tệp dạng văn bản. Tìm dòng có ghi chú \`"Lunch, client"\` và quan sát cách CSV dùng dấu ngoặc kép.
2. Đọc tệp bằng \`csv.DictReader\`, kiểm tra mã thiếu hoặc trùng, rồi đổi riêng cột \`amount_cents\` sang \`int\`.
3. Dùng Python in số giao dịch, tổng thu, tổng chi (ghi theo độ lớn dương) và tổng thu trừ tổng chi. Giữ tệp nguồn không đổi.

**Đối chiếu khi đã chạy:** 5 giao dịch; tổng thu 15.500 cent, tổng chi 5.350 cent, dòng tiền ròng 10.150 cent. Bài “Đọc tệp CSV và đối chiếu tổng thu chi” dùng chính tệp này để kiểm tra từng bước.`,
  "tkinter-layout-controls": (code) => `## Bố trí nhãn, ô nhập và nút bấm

Mỗi ô nhập cần một nhãn rõ nghĩa; nếu ô dùng để nhập tiền hoặc lãi suất, ghi đơn vị cạnh nhãn. Đặt kết quả dưới nút để người dùng nhìn thấy ngay sau khi bấm. Hình dưới minh họa bố cục dự kiến, không phải cửa sổ đang chạy. Ví dụ mã mới chỉ nối một ô nhập với một nhãn kết quả.

![Phác thảo máy tính tiết kiệm: các ô tiền gốc và lãi suất có nhãn, nút tính và nhãn kết quả.](/course-materials/python-finance/calculator-layout.svg)

${code}

Tạo \`Entry\` trước rồi mới gọi \`grid()\` để đặt ô vào hàng, cột. Nếu viết \`principal_entry = ttk.Entry(root).grid(...)\`, biến nhận \`None\` vì \`grid()\` không trả về ô nhập. Khi đó chương trình không gọi được \`.get()\` trên biến này.

Chạy trên máy, nhập \`1000\` và bấm **Calculate**. Nhãn sẽ hiện đúng chuỗi \`1000\`; ở bước này nút chưa tính lãi. Thử chuyển hàng của nhãn kết quả rồi chạy lại để thấy tác dụng của \`grid\`.`,
  "tkinter-callback-and-validation": (
    code,
  ) => `## Chỉ gọi hàm khi người dùng bấm nút

Truyền \`command=on_calculate\` khi tạo nút. Viết \`command=on_calculate()\` sẽ gọi hàm ngay lúc khởi tạo giao diện. Khi bấm nút, hàm xử lý lấy chuỗi trong ô nhập, chuyển sang số rồi cập nhật nhãn kết quả hoặc thông báo lỗi.

${code}

Mã trên chạy được khi chưa có cửa sổ: lần đầu in \`Ending balance: 1,050.00\`, lần hai in \`Enter numeric values.\` Trong giao diện, có thể gọi \`result.set(balance_text(principal_entry.get(), rate_entry.get()))\` để cập nhật nhãn.

Thử thêm lãi suất \`"NaN"\` và \`"-1"\`. Trường hợp đầu được nhận dạng là giá trị không hữu hạn, trường hợp sau là số âm. Hai thông báo giúp người dùng biết phải sửa gì. Ví dụ chỉ tính cho một năm và không nhận số âm; đó là giả định của bài tập, không phải quy tắc cho mọi sản phẩm tài chính.`,
} satisfies Record<string, Section>;

const titles: Readonly<Record<string, string>> = {
  "numbers-type-choices": "Chọn kiểu cho số tiền, số lượng và mã giao dịch",
  "numbers-keyboard-and-output":
    "Đọc dữ liệu nhập, chuyển kiểu và định dạng kết quả",
  "functions-define-and-call": "Định nghĩa hàm, truyền đối số và trả kết quả",
  "functions-trace-function": "Theo dõi lời gọi hàm và kiểm thử giá trị trả về",
  "functions-scope-defaults": "Phạm vi của biến và tham số mặc định",
  "lists-slicing-and-sorting":
    "Lấy một phần danh sách và sắp xếp mà không đổi thứ tự gốc",
  "files-files-and-formats": "Chọn định dạng lưu dữ liệu giao dịch",
  "files-sample-ledger": "Tệp mẫu: sổ giao dịch với số tiền có dấu",
  "tkinter-layout-controls": "Bố trí nhãn, ô nhập và nút bấm",
  "tkinter-callback-and-validation": "Kiểm tra dữ liệu khi người dùng bấm nút",
};

export function viInheritedLesson(key: string, content: string) {
  const build = (sections as Record<string, Section>)[key];
  if (!build) return;
  const code = /^```python\n[\s\S]*?^```$/m.exec(content)?.[0] ?? "";
  return { titleVi: titles[key], contentVi: build(code) };
}
