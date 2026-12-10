import { desktopGuide, desktopImage } from "../desktop-setup";

const navigator = "https://www.anaconda.com/products/navigator";
const installer =
  "https://docs.conda.io/projects/conda/en/stable/user-guide/install/windows.html";
const basics =
  "https://jupyter-notebook.readthedocs.io/en/stable/examples/Notebook/Notebook%20Basics.html";
const home = desktopImage(
  "navigator-home",
  "Anaconda Navigator: Home on the left and the environment selector showing base (root).",
  "Trong Anaconda Navigator, chọn Home bên trái. Hộp chọn môi trường đang hiển thị base (root).",
);
const launch = desktopImage(
  "navigator-notebook",
  "Find the Notebook tile and click its Launch button, not the one under JupyterLab.",
  "Tìm ô Notebook và bấm Launch ngay trong ô đó, không bấm nhầm Launch của JupyterLab.",
);
const terminal = desktopImage(
  "navigator-terminal",
  "Environments: the green arrow beside base (root) opens the menu containing Open Terminal.",
  "Trong Environments, bấm mũi tên xanh cạnh base (root), rồi chọn Open Terminal.",
);
const tree = desktopImage(
  "jupyter-tree",
  "Jupyter's file page: open New and select Python 3 (ipykernel) to make a notebook.",
  "Ở trang danh sách tệp của Jupyter, mở New rồi chọn Python 3 (ipykernel) để tạo notebook.",
);
const editor = desktopImage(
  "jupyter-editor",
  "Notebook editor: name, menu and toolbar above a rendered Markdown heading, a code cell and its output.",
  "Trong vùng soạn thảo: tên tệp, thanh menu và thanh công cụ ở trên; bên dưới là tiêu đề Markdown, ô mã và kết quả.",
);
const installSteps = desktopImage(
  "anaconda-install",
  "Windows installation route: Anaconda Distribution installer, Just Me, then finish and open Navigator from Start.",
  "Các bước cài trên Windows: tải bộ cài Anaconda Distribution, chọn Just Me, hoàn tất rồi mở Navigator từ Start.",
);
const cmd = String.raw`mkdir "D:\Learn\Python"
cd /d "D:\Learn\Python"
cd
jupyter notebook`;
const ps = String.raw`New-Item -ItemType Directory -Force -Path 'D:\Learn\Python'
Set-Location -LiteralPath 'D:\Learn\Python'
Get-Location
jupyter notebook`;
const root = String.raw`jupyter notebook --notebook-dir="D:\Learn\Python"`;
const folder = String.raw`D:\Learn\Python`;
const py = `opening_balance = 100
deposit = 25
closing_balance = opening_balance + deposit
print(closing_balance)`;

export const pythonDesktopGuides = [
  desktopGuide(
    "anaconda-install",
    [
      "Download and install Anaconda Navigator",
      "Tải và cài đặt Anaconda Navigator",
    ],
    18,
    `## What are you installing?

**Anaconda Distribution** is an installer bundle. It includes Python, the \`conda\` tools for managing packages and environments, and **Anaconda Navigator**, the desktop app you will use to launch Jupyter Notebook. An environment is a particular installation of Python and its packages. Start with the included **base (root)** environment for these lessons; you do not need a second Python installation or a paid cloud notebook.

## Install on Windows

1. Open the [official Anaconda Navigator page](${navigator}). Find **Get Navigator** or the download link and choose **Anaconda Distribution / Python Packages**, not Miniconda or a cloud workspace.
2. Choose the graphical Windows installer (an \`.exe\`). In Windows, **Settings → System → About → System type** tells you which architecture you have. Choose the matching option offered by Anaconda. Follow [Anaconda's Windows installation guide](${installer}) if the download page or installer labels change.
3. Open the downloaded installer from **Downloads**. Read the license and, on your own computer, choose **Just Me** if the installer asks who will use it. Keep the suggested install folder. Leave **Add Anaconda to my PATH environment variable** unchecked if offered; you will open tools from Navigator.
4. Finish the installation. Open the Windows **Start** menu, search for **Anaconda Navigator**, and open that result. The first launch can take a moment. If you use macOS, choose the installer for your Mac's chip, open the graphical installer, and look in **Applications** instead of Start.

${installSteps[0]}

${home[0]}

## Check your setup

Close and reopen Navigator from Start. On **Home**, check that the environment selector shows **base (root)**. Click **Environments** and find the same environment. If Start only shows a plain Python app or IDLE, that does not verify this setup: check that the Distribution installer finished and that you opened **Anaconda Navigator**.`,
    `## Em sẽ cài những gì?

**Anaconda Distribution** là bộ cài có sẵn Python, công cụ \`conda\` để quản lý thư viện và môi trường, cùng với **Anaconda Navigator**, ứng dụng có giao diện để mở Jupyter Notebook. Hiểu đơn giản, mỗi môi trường có một bản Python và một bộ thư viện riêng. Những buổi đầu chỉ dùng môi trường có sẵn là **base (root)**. Em không cần cài thêm Python riêng hay dùng dịch vụ notebook trực tuyến có thu phí.

## Cài trên Windows từng bước

1. Mở [trang Anaconda Navigator chính thức](${navigator}). Tìm mục **Get Navigator** hoặc nút tải. Chọn **Anaconda Distribution / Python Packages**, không chọn Miniconda hay môi trường làm việc trên đám mây.
2. Chọn bộ cài Windows có giao diện, tức tệp đuôi \`.exe\`. Để biết máy dùng kiến trúc nào, vào **Settings → System → About → System type** rồi chọn bản tương ứng mà Anaconda cung cấp. Nếu trang tải hoặc tên nút đã đổi, xem [hướng dẫn cài trên Windows](${installer}).
3. Mở tệp vừa tải trong thư mục **Downloads**. Đọc điều khoản. Nếu đây là máy cá nhân và màn hình hỏi cài cho ai, chọn **Just Me**. Giữ thư mục cài đặt đề xuất. Nếu thấy mục **Add Anaconda to my PATH environment variable**, cứ để trống; trong khóa này em mở công cụ từ Navigator.
4. Khi cài xong, mở **Start**, gõ **Anaconda Navigator** rồi chọn đúng ứng dụng. Lần mở đầu có thể hơi lâu. Nếu dùng Mac, chọn bộ cài đúng loại chip, mở bộ cài có giao diện rồi tìm Navigator trong **Applications** thay vì Start.

${installSteps[1]}

${home[1]}

## Tự kiểm tra

Đóng Navigator rồi mở lại từ Start. Ở **Home**, nhìn hộp chọn môi trường và kiểm tra có **base (root)**. Bấm **Environments** bên trái và tìm lại môi trường đó. Nếu Start chỉ hiện Python hoặc IDLE thì chưa xác nhận được: hãy kiểm tra bộ cài Distribution đã chạy xong và em đã mở đúng **Anaconda Navigator**.`,
  ),
  desktopGuide(
    "jupyter-launch",
    [
      "Launch Jupyter Notebook from Navigator",
      "Mở Jupyter Notebook từ Anaconda Navigator",
    ],
    14,
    `## Open a local notebook

1. In Navigator, click **Home** and select **base (root)**. Scroll the app list until you see **Notebook**. It may be below **JupyterLab** or next to it; this guide uses **Notebook**.
2. Click **Launch** on **Notebook**. If its button says **Install**, select it in the same environment, wait for it to finish, and then click **Launch**.
3. Wait for a browser tab. You should see a Jupyter file list with a **New** button. A local address normally starts with \`http://localhost:\` or \`http://127.0.0.1:\`; \`8888\` is a common port, not a requirement. If the tab does not open, try launching from the terminal in the next guide to see the address Jupyter actually printed. Use it on your own machine only: do not send anyone a URL containing a token.

${launch[0]}

${tree[0]}

## What actually runs the code?

The **browser** displays the file list, editor, and results. A **Jupyter server** on your computer handles requests and saves notebook files; a separate **Python kernel** executes code and remembers variables while it is running. A local notebook can run simple code without an internet connection once installed. If an **Anaconda Assistant** panel takes up part of the page, close it with **×**; it is not needed for the exercise. Closing the browser tab alone need not stop the server or kernel. If you started Jupyter in a terminal, save first and stop that instance with **Ctrl+C** in that same terminal, confirming if asked.

## Check your setup

From the local file list, choose **New → Python 3 (ipykernel)**. If **New** shows a **Notebook** entry instead, select it and choose that Python kernel when prompted. Run \`print("Jupyter is ready")\` with **Shift+Enter**. Check that the text appears below the cell; merely seeing the page does not prove the kernel ran. Use [Jupyter Notebook Basics](${basics}) to compare menu labels if your version looks different.`,
    `## Mở Notebook chạy trên máy của em

1. Trong Navigator, vào **Home** và chọn **base (root)**. Cuộn danh sách ứng dụng để tìm ô **Notebook**. Ô này có thể nằm dưới hoặc bên cạnh **JupyterLab**. Buổi này dùng **Notebook**, không phải JupyterLab.
2. Bấm **Launch** trong ô **Notebook**. Nếu nút hiện **Install**, cài Notebook vào đúng môi trường đang chọn, đợi xong rồi bấm **Launch**.
3. Chờ một thẻ trình duyệt mở ra. Em sẽ thấy danh sách tệp Jupyter và nút **New**. Địa chỉ chạy trên máy thường bắt đầu bằng \`http://localhost:\` hoặc \`http://127.0.0.1:\`; số cổng thường là \`8888\` nhưng có thể khác. Nếu trình duyệt không tự mở, làm theo buổi kế tiếp để khởi động bằng terminal và xem địa chỉ Jupyter in ra. Chỉ dùng địa chỉ đó trên máy của em, không gửi đường dẫn có chứa token cho người khác.

${launch[1]}

${tree[1]}

## Trình duyệt có trực tiếp chạy Python không?

Không. **Trình duyệt** chỉ để xem danh sách tệp, soạn bài và đọc kết quả. **Máy chủ Jupyter** chạy ngay trên máy em, nhận yêu cầu và lưu tệp. Khi em chạy một ô mã, **kernel Python** mới là tiến trình thực thi mã; nó còn giữ các biến đã tạo khi vẫn đang chạy. Sau khi cài xong, em có thể chạy mã đơn giản mà không cần Internet. Nếu bảng **Anaconda Assistant** chiếm một phần màn hình, bấm **×** để đóng; bài này không dùng đến nó. Đóng thẻ trình duyệt chưa chắc đã tắt Jupyter. Nếu đã mở Jupyter bằng terminal, hãy lưu bài rồi bấm **Ctrl+C** trong đúng cửa sổ terminal đó và xác nhận nếu được hỏi.

## Tự kiểm tra

Ở trang danh sách tệp, chọn **New → Python 3 (ipykernel)**. Nếu menu **New** hiện mục **Notebook**, chọn mục đó rồi chọn kernel Python khi được hỏi. Gõ \`print("Jupyter is ready")\` vào ô mã rồi bấm **Shift+Enter**. Dòng chữ phải hiện ngay dưới ô. Chỉ mở được trang chưa có nghĩa Python đã chạy. Có thể đối chiếu tên nút với [hướng dẫn Notebook Basics](${basics}) nếu phiên bản của em hơi khác.`,
  ),
  desktopGuide(
    "jupyter-windows-folders",
    [
      "Open Jupyter in a folder on D: or another drive",
      "Mở Jupyter ở thư mục trên ổ D: hoặc ổ khác",
    ],
    18,
    `## Find out where Notebook starts

On Windows, Navigator often starts Notebook in your user folder on \`C:\`, not at the top of the entire C: drive. The exact starting directory depends on settings. The root breadcrumb in Jupyter means the top folder for that server, so you might not be able to click up to another drive. You can leave Anaconda installed on C: and save your work elsewhere.

## Start from the folder you want

1. Open **File Explorer → This PC** and check which drives actually exist. We use \`${folder}\` as an example. Replace it with an existing drive and a folder you own if there is no D: drive; a folder under Documents works too. If you already have a notebook open, save it first.
2. In Navigator, choose **Environments**. Select **base (root)** or the environment in which you installed Notebook, click the green arrow beside it, and select **Open Terminal**.

${terminal[0]}

3. If the prompt looks like \`(base) C:\\...>\`, use these **Command Prompt** commands, one line at a time. If the folder already exists, skip the first line. The \`/d\` in \`cd /d\` changes both drive and folder; the line with just \`cd\` prints the current folder. Do not start Jupyter until it prints the folder you intended.

\`\`\`bat
${cmd}
\`\`\`

If the prompt instead begins with **PS** (PowerShell), use these lines. Do not use \`cd /d\` there.

\`\`\`powershell
${ps}
\`\`\`

4. Wait for the new browser tab and leave the terminal running. If a configuration still opens an old folder, stop this instance in that terminal and restart with an explicit root (works in either shell):

\`\`\`bat
${root}
\`\`\`

If \`jupyter\` is not recognized, return to Navigator and check that **Notebook** is installed in the same environment you opened. If another server is running, the new instance may use a different port. Use the new tab, not the older tab.

## Check your setup

Create a notebook at the top of this file list, name it \`drive-check.ipynb\`, and save it. In a code cell run \`from pathlib import Path; print(Path.cwd())\`. The printed path should match your chosen folder when you created the notebook at the root. Verify the actual saved file in the same folder using Windows File Explorer. If it is not there, compare the terminal's working folder and check that you saved the new notebook in the new server tab.`,
    `## Vì sao ban đầu em thường thấy ổ C:?

Trên Windows, khi mở Notebook từ Navigator, Jupyter thường bắt đầu ở thư mục của tài khoản Windows trên ổ \`C:\`, chứ không nhất thiết ở ngay gốc ổ C:. Vị trí cụ thể còn tùy thiết lập. Nút quay lên trong danh sách tệp chỉ cho lên đến thư mục gốc mà phiên Jupyter đó đang dùng, nên em có thể không thấy ổ D:. Không cần chuyển chỗ cài Anaconda: phần mềm có thể nằm ở C: còn tệp bài tập nằm ở ổ khác.

## Khởi động Jupyter ngay trong thư mục bài tập

1. Mở **File Explorer → This PC** để xem máy có những ổ nào. Ở đây dùng ví dụ \`${folder}\`. Nếu không có ổ D:, thay toàn bộ đường dẫn bằng thư mục em có quyền ghi trên ổ đang có, chẳng hạn một thư mục con trong **Documents**. Nếu đang làm dở notebook, lưu bài trước.
2. Trong Navigator, bấm **Environments**. Chọn **base (root)** hoặc đúng môi trường đã cài Notebook. Bấm mũi tên xanh cạnh tên môi trường và chọn **Open Terminal**.

${terminal[1]}

3. Nếu đầu dòng trông như \`(base) C:\\...>\`, em đang dùng **Command Prompt**. Gõ từng dòng dưới đây, bấm Enter sau mỗi dòng. Nếu thư mục đã có thì bỏ qua dòng đầu. Lệnh \`cd /d\` đổi cả ổ đĩa lẫn thư mục. Dòng chỉ có \`cd\` sẽ in thư mục hiện tại; kiểm tra đúng chỗ rồi mới chạy dòng cuối.

\`\`\`bat
${cmd}
\`\`\`

Nếu đầu dòng có **PS**, đó là **PowerShell**. Dùng các lệnh sau, không dùng \`cd /d\` trong PowerShell.

\`\`\`powershell
${ps}
\`\`\`

4. Chờ thẻ mới trong trình duyệt và giữ cửa sổ terminal mở. Nếu Jupyter vẫn hiện thư mục cũ do thiết lập riêng, dừng đúng phiên vừa mở bằng **Ctrl+C**, rồi chạy lại với đường dẫn gốc được ghi rõ. Lệnh này dùng được trong cả hai loại terminal:

\`\`\`bat
${root}
\`\`\`

Nếu báo không nhận ra lệnh \`jupyter\`, quay lại Navigator và kiểm tra đã cài **Notebook** trong đúng môi trường em vừa mở. Nếu một phiên Jupyter khác vẫn chạy, phiên mới có thể dùng cổng khác. Hãy làm bài ở thẻ mới, không dùng lại thẻ cũ.

## Tự kiểm tra

Tạo notebook ngay ở trang danh sách tệp hiện tại, đặt tên \`drive-check.ipynb\` rồi lưu. Trong một ô mã, chạy \`from pathlib import Path; print(Path.cwd())\`. Đường dẫn in ra phải trùng với thư mục em đã chọn nếu notebook nằm ngay ở thư mục gốc của phiên Jupyter. Cuối cùng, mở Windows File Explorer để tìm đúng tệp đó. Không thấy tệp thì xem lại terminal đang đứng ở đâu và kiểm tra em đã lưu trong thẻ mới chưa.`,
  ),
  desktopGuide(
    "jupyter-interface",
    [
      "Use the Notebook interface and check your first file",
      "Làm quen giao diện Jupyter và kiểm tra notebook đầu tiên",
    ],
    22,
    `## From the file list to the editor

1. In the file list, the breadcrumb shows your location under Jupyter's root. Click a folder to open it, or use **New → Python 3 (ipykernel)** to make a file in the current folder. On versions that show **Notebook** first, select it and then choose the Python kernel.
2. Click the notebook name at the top and rename it \`first-notebook.ipynb\`. Use the disk icon, **File → Save Notebook**, or **Ctrl+S** to save. A notebook stores Markdown, code, and any outputs that are present when saved.

${editor[0]}

## Read the screen

| Where | What to do there |
| --- | --- |
| Menu and toolbar at the top | **File** saves the notebook; **Run** runs cells; **Kernel** controls the Python process. Use **+** to add a cell, the triangle to run it, and the cell-type dropdown to switch between **Code** and **Markdown**. |
| Notebook body | A Markdown cell renders text and headings. A Code cell sends Python to the kernel; its output appears below. A number beside a cell is an execution count, not a line number. |
| Selected cell | Click inside or press **Enter** to edit. Press **Esc** to leave editing and select the whole cell. **Shift+Enter** runs or renders the current cell and advances. |

## Practice and verify

1. Change the first cell to **Markdown**, type \`# My first notebook\` and run it. You should see a heading, not the literal hash mark.
2. Add a **Code** cell underneath and run:

\`\`\`python
${py}
\`\`\`

3. The output should be \`125\`. Change \`deposit\` to \`50\`, rerun, and check that the output changes to \`150\`. Save, return to the file list, and reopen your file. Then use **Kernel → Restart Kernel** followed by **Run → Run All Cells** (or the combined restart-and-run-all command if offered). The saved results might still be visible after a restart; only rerunning proves the notebook works from a clean kernel. The final output must still be \`150\`.

If you see \`NameError\` later in the course, check whether you ran the cell that creates the variable. Cells can be executed out of order; saving the notebook does not save the kernel's live memory.`,
    `## Từ danh sách tệp đến trang soạn bài

1. Dòng đường dẫn phía trên danh sách tệp cho biết em đang ở thư mục nào trong phiên Jupyter. Bấm tên thư mục để mở hoặc chọn **New → Python 3 (ipykernel)** để tạo tệp ngay tại đó. Nếu menu hiện **Notebook** trước, chọn mục đó rồi chọn kernel Python.
2. Bấm tên notebook ở đầu trang và đổi thành \`first-notebook.ipynb\`. Bấm biểu tượng đĩa mềm, chọn **File → Save Notebook** hoặc dùng **Ctrl+S** để lưu. Tệp notebook lưu cả phần ghi chú Markdown, mã và những kết quả đang hiện lúc lưu.

${editor[1]}

## Nhìn vào đâu để thao tác?

| Vị trí | Dùng để làm gì? |
| --- | --- |
| Thanh menu và thanh công cụ ở trên | **File** để lưu bài; **Run** để chạy ô; **Kernel** để điều khiển tiến trình Python. Nút **+** thêm ô, nút hình tam giác chạy ô, hộp chọn loại ô cho phép đổi giữa **Code** và **Markdown**. |
| Phần nội dung của notebook | Ô **Markdown** dùng để viết tiêu đề và ghi chú. Ô **Code** gửi mã cho Python chạy; kết quả nằm ngay bên dưới. Số cạnh ô mã cho biết lượt thực thi, không phải số dòng. |
| Ô đang chọn | Bấm vào trong ô hoặc nhấn **Enter** để sửa nội dung. Nhấn **Esc** để thoát chế độ gõ và chọn cả ô. **Shift+Enter** chạy ô mã hoặc hiển thị Markdown, rồi chuyển sang ô tiếp theo. |

## Thực hành và đối chiếu

1. Đổi ô đầu thành **Markdown**, gõ \`# My first notebook\` rồi chạy. Em phải thấy một dòng tiêu đề, không còn dấu thăng ở đầu dòng.
2. Thêm một ô **Code** bên dưới và chạy đoạn mã:

\`\`\`python
${py}
\`\`\`

3. Kết quả ban đầu là \`125\`. Đổi \`deposit\` thành \`50\`, chạy lại rồi kiểm tra kết quả đã thành \`150\`. Lưu bài, quay về danh sách tệp và mở lại đúng notebook vừa lưu. Chọn **Kernel → Restart Kernel** rồi **Run → Run All Cells** (hoặc lệnh gộp khởi động lại và chạy toàn bộ nếu có). Kết quả cũ có thể vẫn hiện sau khi khởi động lại; phải chạy lại mới biết tệp có làm việc được từ đầu hay không. Kết quả cuối vẫn phải là \`150\`.

Khi gặp \`NameError\` ở các buổi sau, hãy xem em đã chạy ô tạo biến chưa. Jupyter cho chạy các ô không theo thứ tự, còn thao tác lưu tệp không lưu các biến đang có trong bộ nhớ của kernel.`,
  ),
];
