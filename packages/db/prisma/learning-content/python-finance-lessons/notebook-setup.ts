import { py } from "./shared";
import { companionLink, companionPath, introCompanion } from "../coding-companions";

export const firstNotebook =
  "/course-materials/practice/introduction-to-python-in-finance/first-python-notebook.ipynb";

export const firstNotebookCompanion = introCompanion("first-balance");

const checkSteps = [
  "1. Run the input cell and then the calculation cell. Record the result.\n2. Change only the deposit from 150 to 200. Rerun the input cell before rerunning the calculation.\n3. Restart the kernel and run all cells from the top. The second result should survive a restart. If an import fails, check the interpreter path printed by **sys.executable**.",
  "1. Chạy ô gán đầu vào rồi chạy ô tính. Ghi lại kết quả.\n2. Chỉ đổi khoản nộp từ 150 thành 200. Chạy lại ô gán trước khi chạy lại ô tính.\n3. Khởi động lại kernel rồi chạy mọi ô từ đầu. Kết quả thứ hai phải giữ nguyên sau khi khởi động lại. Nếu lệnh nhập thư viện báo lỗi, kiểm tra đường dẫn Python do **sys.executable** in ra.",
] as const;

const setupAnswer = [
  "The original notebook prints **1350**. After setting the deposit to 200 and rerunning both cells, it prints **1400**. If you rerun only the calculation, the kernel still has the old deposit. The reference notebook verifies both values.",
  "Ban đầu notebook in **1350**. Sau khi đổi khoản nộp thành 200 và chạy lại cả hai ô, notebook in **1400**. Nếu chỉ chạy lại ô tính, kernel vẫn giữ khoản nộp cũ. Notebook lời giải kiểm tra cả hai kết quả.",
] as const;

export function localizeFirstNotebook(body: string, lang: 0 | 1) {
  if (!body.includes(firstNotebook)) return body;
  const heading = lang ? "## Chạy và kiểm tra lại notebook" : "## Run and rerun the notebook";
  const nextHeading = lang ? "## Dùng VS Code nếu đã quen" : "## VS Code alternative";
  const start = body.indexOf(heading);
  const end = body.indexOf(nextHeading);
  if (start < 0 || end <= start) return body;
  // Avoid replacing instructor-written setup steps whose exercise no longer matches.
  const original = body.slice(start, end);
  if (!original.includes("**1350**") || !original.includes("**1400**")) return body;
  return [
    body.slice(0, start).replace(firstNotebook, companionPath(firstNotebookCompanion, lang)).trimEnd(),
    heading,
    "::reading-figure intro-code-setup",
    checkSteps[lang],
    "::reading-answer",
    setupAnswer[lang],
    companionLink(firstNotebookCompanion, lang, true),
    "::end-reading-answer",
    body.slice(end),
  ].join("\n\n");
}

export const pythonSetupTitles = [
  "Set up Jupyter Notebook, VS Code and PyCharm",
  "Cài đặt Jupyter Notebook, VS Code và PyCharm",
] as const;

const script = py(
  "opening_balance = 1200\ndeposit = 150\nprint(opening_balance + deposit)",
);

export const pythonSetupBody = [
  [
    "## Jupyter Notebook is the main workspace",
    "A notebook (.ipynb) combines explanations in Markdown cells, Python in code cells, and the output of each run. Anaconda Navigator manages environments and launches the notebook application. An environment contains a Python version and its packages; the kernel is the running Python process that executes your cells. The notebook opens in your browser but runs on your computer, separately from Learning Hub.",
    "## Install and launch with Anaconda Navigator",
    "1. Follow the [Anaconda installation guide](https://www.anaconda.com/docs/getting-started/installation) for your operating system and architecture. Install Anaconda Distribution and open Anaconda Navigator.\n2. In **Environments**, create **learn-python** with Python 3.12. In **Home**, select that environment. On the **Jupyter Notebook** tile, choose **Install** if needed, then **Launch**. If the application is not listed, install **notebook** and **ipykernel** in that environment using Navigator. Or activate the environment in a terminal, run **conda install notebook ipykernel**, then **jupyter notebook**.\n3. Download [First Python notebook](" +
      firstNotebook +
      ") to your course folder. Open it from the Jupyter file view and choose the Python kernel from the environment you launched. Run the first code cell and check the version and executable path. No additional dataset or package is needed.",
    "## Run and rerun the notebook",
    "1. Read the Markdown prompt and run the two calculation cells in order. The first sets the values; the second prints **1350**.\n2. Change the deposit from 150 to 200. Run the value cell again before rerunning the calculation. The result is **1400**. Editing a cell alone does not update the kernel or output.\n3. Restart the kernel and run all cells from the top. Confirm **1400**, then save. This catches code that works only because an old variable still exists. If an import fails, check the kernel and the path printed by **sys.executable** before reinstalling packages.",
    "## VS Code alternative",
    "Install the **Python** and **Jupyter** extensions in desktop VS Code, then open the same .ipynb file. Use **Select Kernel** to choose **learn-python** and rerun the notebook. For a .py file, select the corresponding interpreter through **Python: Select Interpreter**. The [VS Code Jupyter guide](https://code.visualstudio.com/docs/datascience/jupyter-notebooks) shows the kernel picker.",
    "## PyCharm and standalone scripts",
    "For a .py project, open the course folder in PyCharm and [select the existing interpreter](https://www.jetbrains.com/help/pycharm/configuring-python-interpreter.html) from **learn-python**. Create **first_balance.py** with the code below. Running the current file shows **1350**. A script runs from the beginning rather than reusing notebook state.",
    script,
    "Use Jupyter for local practice and the **Learning Hub editor** for graded browser exercises. For the final Tkinter interface, run the .py file as a desktop script. First test Tk with **python -m tkinter** in the selected environment. The calculation can be tested without opening the interface.",
  ].join("\n\n"),
  [
    "## Môi trường học chính: Jupyter Notebook",
    "Một notebook (.ipynb) chứa lời giải thích trong ô Markdown, mã Python trong ô mã và kết quả từng lần chạy. Anaconda Navigator dùng để quản lý môi trường và mở ứng dụng Notebook. Mỗi môi trường có một phiên bản Python và các thư viện; kernel là tiến trình Python đang chạy để thực hiện mã trong các ô. Notebook mở trong trình duyệt nhưng Python chạy trên máy bạn, tách biệt với Learning Hub.",
    "## Cài và mở bằng Anaconda Navigator",
    "1. Dùng [hướng dẫn cài Anaconda](https://www.anaconda.com/docs/getting-started/installation) phù hợp với hệ điều hành và loại bộ xử lý. Cài Anaconda Distribution rồi mở Anaconda Navigator.\n2. Trong **Environments**, tạo **learn-python** với Python 3.12. Về **Home**, chọn môi trường đó. Tìm ô **Jupyter Notebook**, bấm **Install** nếu chưa có rồi bấm **Launch**. Nếu không thấy ứng dụng, cài **notebook** và **ipykernel** vào đúng môi trường trong Navigator. Bạn cũng có thể kích hoạt môi trường trong cửa sổ dòng lệnh, chạy **conda install notebook ipykernel** rồi **jupyter notebook**.\n3. Tải [notebook Python đầu tiên](" +
      firstNotebook +
      ") vào thư mục làm bài. Mở tệp từ danh sách tệp của Jupyter rồi chọn kernel Python thuộc môi trường vừa mở. Chạy ô mã đầu để xem phiên bản và đường dẫn trình thông dịch. Notebook này không cần tệp dữ liệu hay thư viện bổ sung.",
    "## Chạy và kiểm tra lại notebook",
    "1. Đọc ô Markdown rồi chạy hai ô tính toán theo thứ tự. Ô đầu gán giá trị; ô sau in **1350**.\n2. Đổi tiền nộp từ 150 thành 200. Chạy lại ô gán giá trị rồi ô tính. Kết quả mới là **1400**. Chỉ sửa nội dung ô chưa đổi giá trị kernel đang giữ hay kết quả cũ.\n3. Khởi động lại kernel rồi chạy mọi ô từ đầu. Kiểm tra vẫn ra **1400** rồi lưu. Cách này phát hiện notebook chỉ chạy được vì còn biến cũ. Nếu không nhập được thư viện, kiểm tra kernel và đường dẫn do **sys.executable** in ra trước khi cài lại.",
    "## Dùng VS Code nếu đã quen",
    "Cài hai phần mở rộng **Python** và **Jupyter** trong VS Code trên máy, rồi mở cùng tệp .ipynb. Dùng **Select Kernel** để chọn **learn-python**, sau đó chạy lại notebook. Với tệp .py, dùng **Python: Select Interpreter** để chọn trình thông dịch tương ứng. [Hướng dẫn Jupyter trong VS Code](https://code.visualstudio.com/docs/datascience/jupyter-notebooks) minh họa cách chọn kernel.",
    "## Dùng PyCharm để chạy tệp .py",
    "Khi làm dự án .py, có thể mở thư mục bài học trong PyCharm và [chọn trình thông dịch đã có](https://www.jetbrains.com/help/pycharm/configuring-python-interpreter.html) trong **learn-python**. Tạo tệp **first_balance.py** với mã dưới đây rồi chạy tệp đó. Khung Run phải hiện **1350**. Tệp lệnh chạy từ đầu, không dùng lại trạng thái trong notebook.",
    script,
    "Dùng Jupyter để thực hành trên máy và **trình soạn thảo Learning Hub** cho bài chấm trên web. Với giao diện Tkinter cuối khóa, chạy tệp .py trên máy. Trước hết thử **python -m tkinter** với môi trường đã chọn. Có thể kiểm tra hàm tính mà không cần mở cửa sổ.",
  ].join("\n\n"),
] as const;

export const pythonNotebookWorkflow = [
  "Use Jupyter Notebook as the main local workspace for Python. From Anaconda Navigator, launch Jupyter Notebook in the course environment and choose its Python kernel. Restart the kernel and run all cells before relying on the results. Install the packages named by the activity into that same environment. Use the Learning Hub editor for browser-graded tasks; exercises that need Spark, desktop windows or a terminal still require their stated runtime.",
  "Dùng Jupyter Notebook làm môi trường chính khi thực hành Python trên máy. Trong Anaconda Navigator, mở Jupyter Notebook bằng môi trường của khóa học và chọn đúng kernel Python. Khởi động lại kernel rồi chạy mọi ô từ đầu trước khi dùng kết quả. Cài các thư viện được ghi trong bài vào chính môi trường đó. Dùng trình soạn thảo Learning Hub cho bài chấm trên web; bài cần Spark, cửa sổ đồ họa hay dòng lệnh vẫn phải chạy theo yêu cầu riêng.",
] as const;
