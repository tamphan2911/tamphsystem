const root = "/course-materials/practice/financial-software-python";
export const pythonKernelSession =
  "financial-software-python-python-environment-worked";
export const pythonKernelTitle = [
  "Worked example: Which Python is my notebook using?",
  "Ví dụ thực hành: Notebook đang dùng Python nào?",
] as const;
export const kernelCode = [
  'import sys\nfrom importlib.util import find_spec\n\nprint("Python:", sys.executable)\nprint("Version:", sys.version.split()[0])',
  'spec = find_spec("pandas")\nprint("pandas:", spec.origin if spec is not None else "not found")',
] as const;

export const kernelNotes = [
  [
    "## 1. Identify the notebook kernel\nRun the cell and record the path after `Python:`. That is the Python interpreter that actually runs this notebook, not necessarily the Python from your terminal.",
    "## 1. Xác định Python đang chạy notebook\nChạy ô mã và ghi lại đường dẫn sau `Python:`. Đây là Python thực sự chạy notebook, có thể khác Python trong cửa sổ dòng lệnh.",
  ],
  [
    "## 2. Check whether this kernel can find pandas\nThe code checks whether pandas can be located without importing it. A path shows where Python found it; `not found` means this kernel did not locate it. A path does not rule out a separate error when importing the package.",
    "## 2. Kiểm tra notebook có tìm thấy pandas không\nĐoạn mã kiểm tra vị trí của pandas mà chưa nạp thư viện. Nếu có đường dẫn, Python đã tìm thấy pandas ở đó; `not found` nghĩa là kernel này chưa tìm thấy. Dù có đường dẫn, việc nạp thư viện vẫn có thể lỗi vì lý do khác.",
  ],
] as const;

const terminalLine = 'python -c "import sys; print(sys.executable)"';
export const kernelCompare = [
  `## 3. Compare with your terminal\nOpen the terminal where your finance project normally runs and enter \`${terminalLine}\`. If your system uses \`python3\`, use that instead. Record the terminal path, the notebook path, and whether the notebook found pandas. Then restart the notebook kernel and run all cells again. If both paths match, do not change them to force a mismatch; use the sample below to practice diagnosing one.`,
  `## 3. Đối chiếu với cửa sổ dòng lệnh\nMở cửa sổ dòng lệnh bạn thường dùng cho dự án rồi nhập \`${terminalLine}\`. Nếu máy dùng lệnh \`python3\`, hãy thay \`python\` bằng \`python3\`. Ghi lại đường dẫn ở cửa sổ dòng lệnh, đường dẫn ở notebook và kết quả tìm pandas. Sau đó khởi động lại kernel và chạy toàn bộ các ô. Nếu hai đường dẫn trùng nhau, hãy giữ nguyên và dùng tình huống mẫu bên dưới để luyện cách chẩn đoán.`,
] as const;

export const kernelSolution = [
  "The terminal uses `finance`, but the notebook uses `base`. They are different environments. In this sample, select the `finance` kernel if it is available; otherwise launch Jupyter Notebook from the `finance` environment in Anaconda Navigator. Re-run the two cells and verify the interpreter path before testing `import pandas`. If the original paths matched, this comparison alone does not establish the cause of an import error. Read the actual error before changing anything.",
  "Cửa sổ dòng lệnh dùng môi trường `finance`, còn notebook dùng `base`. Đây là hai môi trường khác nhau. Trong ví dụ này, hãy chọn kernel `finance` nếu đã có. Nếu chưa có, mở Jupyter Notebook từ môi trường `finance` trong Anaconda Navigator. Chạy lại hai ô và kiểm tra đường dẫn Python trước khi thử `import pandas`. Nếu hai đường dẫn vốn đã trùng nhau, phép so sánh này chưa chỉ ra nguyên nhân lỗi. Hãy đọc thông báo lỗi trước khi thay đổi môi trường.",
] as const;

export const kernelCheckExplanation = [
  "Copying the last cell's displayed result does not reproduce it. A clean kernel has none of the variables from the scratch cell. Put the necessary inputs or definitions in the notebook above the cell that uses them, restart the kernel, and run the notebook from top to bottom.",
  "Chép kết quả đang hiển thị không giúp người khác tính lại. Khi vừa khởi động, kernel chưa có các biến tạo trong ô nháp. Hãy đưa dữ liệu hoặc định nghĩa cần thiết vào notebook, đặt trước ô sử dụng chúng, rồi khởi động lại kernel và chạy từ trên xuống.",
] as const;

export function pythonKernelBody(lang: 0 | 1) {
  const file = `${root}/diagnose-kernel-${lang ? "vi" : "en"}.ipynb`;
  return [
    lang
      ? "## Tình huống\n\nBạn mở notebook của nhóm để tính toán trên dữ liệu tài chính. Ở cửa sổ dòng lệnh, `import pandas` chạy được; trong notebook, bước đó báo không tìm thấy pandas. Trước khi cài lại, hãy kiểm tra notebook và cửa sổ dòng lệnh có dùng cùng một Python không. Bài này không cần cài pandas."
      : "## The case\n\nYou open your team's finance notebook. `import pandas` works in the terminal but the notebook says it cannot find pandas. Before reinstalling anything, check whether the notebook and terminal are using the same Python. You do not need pandas installed for this exercise.",
    lang
      ? `Mở [notebook thực hành (tiếng Việt)](${file}) trong Jupyter Notebook. Chạy hai ô mã theo thứ tự; nếu chưa mở được tệp, bạn có thể chép mã bên dưới vào hai ô riêng.`
      : `Open the [practice notebook (English)](${file}) in Jupyter Notebook. Run the two cells in order. If you cannot open the file yet, copy the code below into two separate cells.`,
    ...kernelNotes.flatMap((notes, i) => [
      notes[lang],
      `\`\`\`python\n${kernelCode[i]}\n\`\`\``,
    ]),
    kernelCompare[lang],
    lang
      ? "**Dữ liệu mẫu để đối chiếu:** Cửa sổ dòng lệnh in đường dẫn `.../envs/finance/python.exe`; notebook in `.../anaconda3/python.exe` (môi trường `base`) và dòng `pandas: not found`. Hãy viết hai câu: Hai kết quả cho thấy điều gì? Bạn sẽ làm gì trước khi cài lại pandas?"
      : "**Sample to interpret:** The terminal reports `.../envs/finance/python.exe`; the notebook reports `.../anaconda3/python.exe` (the `base` environment) and `pandas: not found`. Write two sentences: What do the results show? What would you do before reinstalling pandas?",
    "::reading-answer",
    kernelSolution[lang],
    "::end-reading-answer",
  ].join("\n\n");
}
