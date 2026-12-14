import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import { pythonFinanceCourseId, pythonFinanceReadings } from "./python-finance-readings";

export const financeOrientationId = pythonFinanceCourseId + "-python-python-brief";

export function financeOrientationNotebookPath(lang: 0 | 1, solution: boolean) {
  return `/course-materials/practice/financial-software-python/trade-fee-orientation${solution ? "-solution" : ""}-${lang ? "vi" : "en"}.ipynb`;
}

export const financeOrientationQuestion = p(
  "In Jupyter Notebook, run both code cells from top to bottom. Confirm the worked result, then change only `fee_percent` to `'0'` in the first cell. Restart the kernel and run all cells again. Record both versions of the net proceeds and identify which fee remains.",
  "Mở tệp bằng Jupyter Notebook và chạy hai ô mã từ trên xuống. Kiểm tra kết quả có khớp ví dụ không, rồi chỉ sửa `fee_percent` thành `'0'` trong ô đầu. Khởi động lại kernel, chạy lại tất cả các ô. Ghi số tiền thu ròng trước và sau khi đổi, rồi xác định khoản phí nào còn lại.",
);

export const financeOrientationAnswer = p(
  "Gross stays at VND 500,000. With the initial 0.2% rate, deduct VND 1,000 in proportional fees and VND 1,000 in fixed fees to get VND 498,000. At 0%, only the fixed VND 1,000 remains, so the net is VND 499,000. A clean rerun should return the same result.",
  "Thu gộp vẫn là 500.000 đồng. Với mức 0,2% ban đầu, trừ 1.000 đồng phí tỷ lệ và 1.000 đồng phí cố định thì thu ròng 498.000 đồng. Khi mức phí tỷ lệ về 0%, chỉ còn phí cố định 1.000 đồng, nên thu ròng là 499.000 đồng. Chạy lại từ kernel mới phải ra cùng kết quả.",
);

export function financeOrientationDepth(lang: 0 | 1) {
  const guide = pythonFinanceReadings.find(({ href }) => href.endsWith("python-finance-workflow.pdf"))!;
  const roadmap = p(
    "The interpreter executes Python; an environment determines which interpreter and installed packages are available; a notebook kernel is the running process that holds variables and runs cells. Start by verifying the selected kernel, not by assuming a successful import proves the notebook is in the right environment. Once the runtime is known, set the money units and fee convention. Then trace a single trade before iterating over the ledger and reconcile the result from a clean kernel.",
    "Trình thông dịch chạy Python; môi trường xác định dùng trình thông dịch và các gói nào; kernel của notebook là tiến trình đang giữ biến và chạy từng ô. Trước hết kiểm đúng kernel, không coi nhập được thư viện là bằng chứng đã chọn đúng môi trường. Khi rõ môi trường, chốt đơn vị tiền và quy ước phí. Sau đó theo dõi một giao dịch trước khi lặp qua cả sổ, rồi đối chiếu bằng một lần chạy kernel sạch.",
  );
  const example = p(
    "For an illustrative sale of 20 shares at VND 25,000, gross proceeds are VND 500,000. With a 0.2% fee and a fixed VND 1,000 fee, proportional fees are VND 1,000 and net proceeds are VND 498,000. Passing 0.2 instead of 0.002 to a function that expects a fraction would charge 20%, even if the Python environment were correct.",
    "Ví dụ bán 20 cổ phiếu giá 25.000 đồng, thu gộp 500.000 đồng. Phí tỷ lệ 0,2% cho 1.000 đồng, cộng phí cố định 1.000 thì thu ròng 498.000 đồng. Truyền 0,2 thay vì 0,002 cho hàm nhận tỷ lệ dạng phần đơn vị sẽ tính tới 20%, kể cả khi môi trường Python đúng.",
  );
  const attempt = (i: 0 | 1, solution: boolean) => {
    const body = solution ? financeOrientationAnswer : financeOrientationQuestion;
    const label = solution
      ? p("Download the solution notebook", "Tải notebook lời giải")
      : p("Download the practice notebook", "Tải notebook thực hành");
    return `${body[i]}\n\n[${label[i]}](${financeOrientationNotebookPath(i, solution)})`;
  };
  return [
    lang ? "## Trình tự học: môi trường, đơn vị, kết quả" : "## Study sequence: environment, units, result",
    roadmap[lang],
    (lang
      ? "| Bước | Bằng chứng cần kiểm |\n| --- | --- |\n| Môi trường | Đường dẫn Python và gói cần dùng |\n| Dữ liệu | Giá theo đồng hay nghìn đồng; phí theo % hay phần đơn vị |\n| Kết quả | Một giao dịch, trường hợp biên, rồi cả sổ chạy lại từ đầu |"
      : "| Step | Evidence to verify |\n| --- | --- |\n| Runtime | Interpreter path and the required packages |\n| Data contract | Price in VND or thousand VND; fee as percent or fraction |\n| Output | One normal record, a boundary, then a clean full run |"),
    p("## Worked example", "## Ví dụ có lời giải")[lang],
    example[lang],
    p(
      "[Read Chapter 1: Help and documentation in IPython](https://jakevdp.github.io/PythonDataScienceHandbook/01.01-help-and-documentation.html) then [download the course workflow guide (English PDF)](" + guide.href + "). The guide is an original companion, not a textbook excerpt.",
      "[Đọc chương 1: Tra cứu trong IPython](https://jakevdp.github.io/PythonDataScienceHandbook/01.01-help-and-documentation.html), rồi [tải hướng dẫn quy trình của khóa (PDF tiếng Anh)](" + guide.href + "). Hướng dẫn do khóa biên soạn, không phải bản trích giáo trình.",
    )[lang],
    independentPractice(
      [p(attempt(0, false), attempt(1, false)), p(attempt(0, true), attempt(1, true))],
      lang,
    ),
  ].join("\n\n");
}
