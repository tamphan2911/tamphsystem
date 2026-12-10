import { desktopGuide, desktopImage } from "../desktop-setup";

const posit = "https://docs.posit.co/";
const installer = "https://docs.posit.co/ide/user/download.html";
const cran = "https://cran.r-project.org/bin/windows/base/";
const panes = "https://docs.posit.co/ide/user/ide/guide/ui/ui-panes.html";
const install = desktopImage(
  "rstudio-install",
  "Install R first from CRAN, install RStudio Desktop second, then run R.version.string in Console.",
  "Cài R từ CRAN trước, cài RStudio Desktop sau, rồi chạy R.version.string trong Console để kiểm tra.",
);
const console = desktopImage(
  "rstudio-console",
  "RStudio on first launch: the Console shows the R version and a > prompt.",
  "Khi vừa mở RStudio, ô Console hiện phiên bản R và dấu nhắc >.",
);
const layout = desktopImage(
  "rstudio-layout",
  "RStudio after running the script: code in Source, 102 printed in Console, prices in Environment, and the chart in Plots.",
  "Sau khi chạy mã: mã nằm ở Source, kết quả 102 ở Console, biến prices ở Environment và biểu đồ ở Plots.",
);
const project = desktopImage(
  "rstudio-project",
  "The project menu at the top right offers New Project and Open Project.",
  "Menu Project ở góc trên bên phải có mục New Project và Open Project.",
);
const run = `prices <- c(100, 102, 101, 105)
mean(prices)
plot(prices, type = "b", xlab = "Day", ylab = "Price")`;
const folder = `cat("Working directory:", getwd(), "\\n")
stopifnot(file.exists("first-r-script.R"))
stopifnot(dir.exists("data"))
writeLines("project ready", "data/setup-check.txt")
readLines("data/setup-check.txt")`;

export const rStudioDesktopGuides = [
  desktopGuide(
    "rstudio-install",
    ["Install R and RStudio Desktop", "Tải và cài R cùng RStudio Desktop"],
    20,
    `## Why are there two installers?

**R** is the program that actually runs R code. **RStudio Desktop** is the app in which you write scripts, see results, and manage files. Install R first so RStudio can find it. For the first exercises, you do not need any extra packages or Rtools.

## Install on Windows

1. Go to [CRAN: R for Windows, base installer](${cran}). Use its **Download R** link for Windows, open the resulting \`.exe\` from **Downloads**, choose an installer language, and use the suggested options. Let it finish.
2. Go to [Posit Docs](${posit}), open **RStudio IDE User Guide**, and choose the download link. You can also go straight to [Download RStudio](${installer}). Choose the **RStudio Desktop** installer matching your operating system, not RStudio Server, Posit Workbench, or Positron. Check the Windows version listed on the page against your computer. On macOS, follow the guide for the R build and RStudio installer that match your Mac.
3. Open the downloaded RStudio Desktop \`.exe\`, follow the wizard, and finish. From **Start**, open **RStudio** (not the app named **R**). The **Console** pane should show R startup messages and a \`>\` prompt. If RStudio cannot find R, first check that CRAN R really installed, close RStudio, and reopen it. If asked which copy of R to use, choose the one you just installed.

${install[0]}

${console[0]}

## Check your setup

Click next to \`>\` in **Console** (not **Terminal**). Type each command without the prompt symbol and press **Enter** after each:

\`\`\`r
R.version.string
2 + 3
\`\`\`

The first line reports your R version and the second prints \`[1] 5\`. The version need not match the screenshot. If you see a \`+\` prompt instead of \`>\`, R is waiting for more input. Press **Esc**, then retype the whole command.`,
    `## Vì sao cần hai bộ cài?

**R** là chương trình thực sự chạy mã. **RStudio Desktop** là ứng dụng để em soạn tệp mã, xem kết quả và quản lý tệp bài làm. Cài R trước để RStudio tìm được bản R trên máy. Các bài đầu chỉ dùng chức năng có sẵn của R, chưa cần cài gói bổ sung hay Rtools.

## Cài trên Windows từng bước

1. Mở [trang CRAN cung cấp bộ cài R cho Windows](${cran}). Bấm **Download R** dành cho Windows, vào **Downloads** mở tệp \`.exe\` vừa tải, chọn ngôn ngữ của bộ cài rồi giữ các lựa chọn đề xuất. Chờ đến khi cài xong.
2. Mở [Posit Docs](${posit}), vào **RStudio IDE User Guide** rồi chọn liên kết tải, hoặc vào thẳng trang [Download RStudio](${installer}). Chọn bộ cài **RStudio Desktop** cho đúng hệ điều hành. Không chọn RStudio Server, Posit Workbench hay Positron. Đối chiếu phiên bản Windows mà trang tải yêu cầu với máy của em. Nếu dùng Mac, chọn bản R và bộ cài RStudio phù hợp theo hướng dẫn của trang.
3. Mở tệp \`.exe\` của RStudio Desktop, làm theo hướng dẫn đến khi hoàn tất. Trong **Start**, tìm và mở **RStudio**, không mở nhầm ứng dụng tên **R**. Ô **Console** sẽ hiện thông tin khởi động và dấu nhắc \`>\`. Nếu RStudio báo không tìm thấy R, kiểm tra lại bước cài R từ CRAN, đóng rồi mở lại RStudio. Nếu được hỏi chọn bản R, chọn bản em vừa cài.

${install[1]}

${console[1]}

## Tự kiểm tra

Bấm cạnh dấu \`>\` trong ô **Console**, không phải thẻ **Terminal**. Gõ từng lệnh dưới đây, không gõ kèm dấu nhắc, rồi nhấn **Enter** sau mỗi dòng:

\`\`\`r
R.version.string
2 + 3
\`\`\`

Dòng đầu cho biết phiên bản R của máy; dòng thứ hai phải in \`[1] 5\`. Số phiên bản có thể khác hình minh họa. Nếu dấu nhắc chuyển thành \`+\`, R đang chờ em gõ nốt câu lệnh. Bấm **Esc** để quay lại dấu \`>\`, rồi gõ lại trọn câu lệnh.`,
  ),
  desktopGuide(
    "rstudio-interface",
    [
      "Use the RStudio panes and run your first script",
      "Làm quen các ô của RStudio và chạy tệp mã đầu tiên",
    ],
    22,
    `## The four panes

Open **File → New File → R Script**. This makes **Source** appear if RStudio was only showing the Console on the left. The default layout below may be rearranged; find each pane by its tab name. See the [Posit pane guide](${panes}) for other layouts.

${layout[0]}

| Pane | What it does |
| --- | --- |
| **Source** (upper left) | Write and save instructions in a reusable \`.R\` file. **Run** executes the selected lines or current line; **Source** runs the entire script. |
| **Console** (lower left) | Run R commands directly and see printed output or errors. Typing here does not add the command to your script. The neighboring **Terminal** is for system commands, not this exercise. |
| **Environment** (upper right) | See variables already created in the current R session. A name being visible here does not mean it is saved in the script. |
| **Files / Plots / Packages / Help** (lower right) | Find files, see the chart in **Plots**, view installed packages, or read help. |

## Practice and verify

1. Paste this into **Source** and save it as \`first-r-script.R\` in your own Documents or course folder. If you already have the project from the next guide, save directly in it.

\`\`\`r
${run}
\`\`\`

2. Put the cursor on the first line and press **Ctrl+Enter** (on Mac, **Cmd+Enter**) or click **Run**. Check for \`prices\` in **Environment**. Run line two; Console should print \`[1] 102\`. Run the third line and look for four connected points in **Plots**.
3. Change the last price from \`105\` to \`109\`. To make the average print when you use the **Source** button, change the second line to \`print(mean(prices))\`. Save, then click **Source**. Check that Console now prints \`[1] 103\` and the final point is at \`109\`. Close the script and reopen the saved file to confirm the changes were written to disk.`,
    `## Bốn ô chính trong RStudio

Chọn **File → New File → R Script**. Nếu bên trái trước đó chỉ có Console, thao tác này sẽ mở thêm ô **Source**. Hình dưới đây dùng bố cục mặc định. Nếu máy em sắp xếp khác, hãy tìm theo tên thẻ. [Hướng dẫn các ô của Posit](${panes}) có thêm hình để đối chiếu.

${layout[1]}

| Ô | Dùng để làm gì? |
| --- | --- |
| **Source** (trên trái) | Soạn và lưu mã thành tệp \`.R\` để dùng lại. Nút **Run** chạy phần đang bôi đen hoặc dòng hiện tại; nút **Source** chạy cả tệp. |
| **Console** (dưới trái) | Gõ lệnh R để thử nhanh, xem kết quả in ra hoặc đọc lỗi. Lệnh gõ ở đây không tự được chép vào tệp mã. Thẻ **Terminal** bên cạnh dùng cho lệnh hệ điều hành, không dùng cho bài này. |
| **Environment** (trên phải) | Xem những biến đã được tạo trong phiên R đang mở. Tên biến xuất hiện ở đây không có nghĩa mã tạo biến đã được lưu vào tệp. |
| **Files / Plots / Packages / Help** (dưới phải) | Lần lượt dùng để xem tệp, xem biểu đồ, xem các gói đã cài và tra cứu trợ giúp. |

## Thực hành và đối chiếu

1. Dán đoạn mã dưới đây vào ô **Source**. Lưu với tên \`first-r-script.R\` trong **Documents** hoặc thư mục của khóa học. Nếu đã tạo project theo buổi kế tiếp, lưu thẳng vào thư mục project đó.

\`\`\`r
${run}
\`\`\`

2. Đặt con trỏ ở dòng đầu rồi nhấn **Ctrl+Enter** (trên Mac, **Cmd+Enter**) hoặc bấm **Run**. Nhìn ô **Environment** để tìm biến \`prices\`. Chạy dòng thứ hai: Console phải in \`[1] 102\`. Chạy dòng thứ ba rồi mở thẻ **Plots**: em sẽ thấy bốn điểm nối với nhau.
3. Đổi giá cuối từ \`105\` thành \`109\`. Để khi chạy cả tệp bằng nút **Source** vẫn in giá trị trung bình, sửa dòng hai thành \`print(mean(prices))\`. Lưu rồi bấm **Source**. Console phải in \`[1] 103\` và điểm cuối trên biểu đồ phải ở mức \`109\`. Đóng rồi mở lại đúng tệp để chắc chắn phần đã sửa được lưu trên máy.`,
  ),
  desktopGuide(
    "rstudio-project",
    [
      "Create an RStudio project and verify its working folder",
      "Tạo project RStudio và kiểm tra đúng thư mục làm việc",
    ],
    19,
    `## A script is not a project

A \`.R\` file holds code. An \`.Rproj\` file tells RStudio which folder to open as a project. When you open the project, RStudio starts in that project's directory. Relative paths then work from the project folder even if your instructor keeps their copy on another drive.

## Set up the folder

1. Check **File Explorer → This PC**. We will create a project named \`R-for-Finance\` under \`D:/Learn\` if that drive exists. Use **Documents** if there is no D: drive. Create the parent folder first if needed; you do not have to move the R or RStudio installation.
2. In RStudio choose **File → New Project** (or use the project menu at the top right). Select **New Directory → New Project**, enter \`R-for-Finance\`, and use **Browse** to select the parent folder. Click **Create Project**, and check that the project name appears at the top right. If you already organized the files in an existing folder, use **Existing Directory** instead.
3. Use File Explorer to copy \`first-r-script.R\` into the project folder if it is not there already. In the same folder create an empty subfolder named \`data\`. Reopen the script from the project folder so you do not continue editing the old copy.

${project[0]}

## Practice and verify

Open the \`R-for-Finance.Rproj\` file again. Enter these commands in **Console** in your own demo project:

\`\`\`r
${folder}
\`\`\`

The first line prints the project path; the next two checks should produce no error. The last line prints \`"project ready"\`. Look for \`setup-check.txt\` inside the project's **data** folder in File Explorer. If a check fails, compare \`getwd()\` with the folder that actually contains the \`.Rproj\` and check the spelling of the file and folder names. Keep the script and the data together instead of putting an absolute drive path into the script.`,
    `## Tệp mã và project khác nhau thế nào?

Tệp \`.R\` chứa mã. Tệp \`.Rproj\` cho RStudio biết thư mục nào là thư mục của project. Khi em mở project, RStudio dùng thư mục đó làm nơi bắt đầu tìm tệp. Vì thế, đường dẫn tương đối như \`data/setup-check.txt\` vẫn có thể dùng trên máy giảng viên dù bản của giảng viên nằm ở ổ khác.

## Tạo project và sắp xếp tệp

1. Mở **File Explorer → This PC** để xem máy có ổ D: không. Ví dụ này tạo project \`R-for-Finance\` bên trong \`D:/Learn\`. Nếu máy không có ổ D:, chọn **Documents**. Tạo thư mục cha trước nếu chưa có. Không cần chuyển chỗ cài R hoặc RStudio.
2. Trong RStudio, chọn **File → New Project**, hoặc mở menu Project ở góc trên bên phải. Chọn **New Directory → New Project**. Gõ tên \`R-for-Finance\`, bấm **Browse** để chọn thư mục cha rồi bấm **Create Project**. Kiểm tra tên project đã xuất hiện ở góc trên bên phải. Nếu đã để các tệp bài tập trong một thư mục riêng và muốn dùng đúng thư mục đó, chọn **Existing Directory** thay vì tạo thư mục mới.
3. Dùng File Explorer chép \`first-r-script.R\` vào thư mục project nếu tệp chưa có ở đó. Tạo thêm thư mục con tên \`data\`. Mở lại bản của tệp mã nằm trong project để không vô tình sửa bản cũ.

${project[1]}

## Thực hành và đối chiếu

Mở lại tệp \`R-for-Finance.Rproj\`. Trong **Console**, chạy lần lượt các lệnh sau ngay trong project thực hành của em:

\`\`\`r
${folder}
\`\`\`

Dòng đầu in vị trí project. Hai dòng kiểm tra kế tiếp không được báo lỗi. Dòng cuối in \`"project ready"\`. Mở File Explorer và tìm \`setup-check.txt\` trong thư mục **data** của project. Nếu có lỗi, so đường dẫn do \`getwd()\` in ra với nơi chứa tệp \`.Rproj\`, rồi kiểm tra tên tệp và tên thư mục. Giữ mã và dữ liệu cùng trong project thay vì ghi cố định tên ổ đĩa vào mã.`,
  ),
];
