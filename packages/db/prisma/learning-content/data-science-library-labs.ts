import type { Text } from "./coding-companions";

type LibraryLab = {
  title: Text;
  labels: Text;
  task: Text;
  answer: Text;
  setup: string;
  solve: string;
  output: string;
  packages: string;
};

export const scienceLibraryLabs = {
  welcome: {
    title: ["Count orders and known buyers", "Đếm đơn và đếm khách đã biết"],
    labels: ["Each element corresponds to an order. A missing buyer ID is `None`.", "Mỗi phần tử ứng với một đơn. Mã khách bị thiếu được ghi là `None`."],
    task: ["Use the supplied batch. Write code to count orders and distinct known buyers. Test both assertions, then explain the missing ID.", "Dùng lô dữ liệu đã cho. Viết mã đếm đơn và đếm số mã khách khác nhau đã biết. Chạy hai lệnh kiểm tra rồi giải thích ý nghĩa của mã còn thiếu."],
    answer: ["There are 5 orders and 3 known buyers. To verify a fourth buyer recover the missing ID and confirm that it differs from the other three.", "Có 5 đơn và 3 khách đã xác định. Muốn xác nhận khách thứ tư, phải tìm lại mã thiếu và đối chiếu để biết mã đó không trùng ba mã còn lại."],
    setup: "buyers = [4, 8, 4, 9, None]",
    solve: "known_buyers = {buyer for buyer in buyers if buyer is not None}\nassert len(buyers) == 5\nassert len(known_buyers) == 3\nprint(len(buyers), len(known_buyers))",
    output: "5 3", packages: "",
  },
  numpy: {
    title: ["Use a mask, then report the count and total", "Dùng mặt nạ rồi báo số lượng và tổng"],
    labels: ["The first two readings are 10 and 20. The third is their sum. The inclusive band is [10, 30].", "Hai số đo đầu là 10 và 20. Số thứ ba là tổng của chúng. Khoảng chọn là [10, 30], lấy cả hai cận."],
    task: ["Inspect the shape, create a Boolean mask and print the number and sum of selected values. Repeat after changing 20 to 21; explain why one value is excluded.", "Kiểm tra hình dạng, tạo mặt nạ Boolean rồi in số lượng và tổng các giá trị được chọn. Đổi 20 thành 21 và chạy lại; giải thích vì sao một giá trị bị loại."],
    answer: ["All three are kept initially, so the total is 60. After the change, the derived value is 31 and falls outside the band; there are two selected values with total 31.", "Ban đầu giữ cả ba số, tổng là 60. Sau khi đổi, giá trị dẫn xuất là 31, nằm ngoài khoảng; còn hai số được giữ, tổng là 31."],
    setup: "import numpy as np\n\nfirst = 10\nsecond = 20\nthreshold = 10",
    solve: "def summarize(first, second, threshold):\n    values = np.array([first, second, first + second])\n    assert values.shape == (3,)\n    keep = (values >= threshold) & (values <= threshold + 20)\n    selected = values[keep]\n    return int(selected.size), int(selected.sum())\n\nregular = summarize(first, second, threshold)\nvariation = summarize(first, second + 1, threshold)\nassert regular == (3, 60)\nassert variation == (2, 31)\nprint(*regular)\nprint(*variation)",
    output: "3 60\n2 31", packages: "NumPy",
  },
  pandas: {
    title: ["Group usable amounts and explain a missing value", "Tổng hợp số tiền dùng được và giải thích dữ liệu thiếu"],
    labels: ["Each row is a transaction. A negative marker signals missing; zero is a recorded value.", "Mỗi dòng là một giao dịch. Số đánh dấu âm biểu thị dữ liệu thiếu; số 0 là giá trị đã ghi nhận."],
    task: ["First group the original records and compare `size()` and `count()` after masking the negative marker. Then compute the North–South total difference. Repeat after the missing North amount is recovered as 10.", "Nhóm các bản ghi gốc rồi so `size()` và `count()` sau khi chuyển mã âm thành giá trị thiếu. Tính hiệu tổng Bắc trừ tổng Nam. Làm lại khi số tiền còn thiếu của nhóm Bắc được khôi phục là 10."],
    answer: ["North starts with 2 rows, 1 usable record and total 18; South has total 22, so the difference is −4. Recovering 10 raises North to 28 and changes the difference to 6. North's row count stays fixed.", "Ban đầu Bắc có 2 dòng, 1 giá trị dùng được và tổng 18. Nam có tổng 22 nên hiệu là −4. Khi khôi phục 10, tổng Bắc thành 28 và hiệu thành 6. Số dòng Bắc không đổi."],
    setup: "import pandas as pd\n\nrows = pd.DataFrame({'group': ['N', 'S', 'N'], 'amount': [18, 22, -1]})",
    solve: "def report(source):\n    amounts = source['amount'].where(source['amount'].ge(0))\n    groups = source.assign(usable=amounts).groupby('group')['usable']\n    totals = groups.sum(min_count=1)\n    return int(groups.size().loc['N']), int(groups.count().loc['N']), int(totals.loc['N'] - totals.loc['S'])\n\nregular = report(rows)\nupdated = rows.copy()\nupdated.loc[2, 'amount'] = 10\nrecovered = report(updated)\nassert regular == (2, 1, -4)\nassert recovered == (2, 2, 6)\nprint(*regular)\nprint(*recovered)",
    output: "2 1 -4\n2 2 6", packages: "pandas",
  },
  audit: {
    title: ["Audit a rate change and plot comparable periods", "Kiểm tra tỷ lệ thay đổi và vẽ các kỳ có thể so sánh"],
    labels: ["The periods have the same success definition but different eligible counts. The course data are synthetic.", "Hai kỳ dùng cùng định nghĩa thành công nhưng số đủ điều kiện khác nhau. Số liệu thực hành là giả định."],
    task: ["Validate the counts, compute rates by period and plot them with a percent axis. Print the percentage-point change and whether the numerator rose. Repeat with the second denominator set to 100.", "Kiểm tra số đếm, tính tỷ lệ từng kỳ rồi vẽ với trục phần trăm. In mức chênh tính theo điểm phần trăm và cho biết tử số có tăng không. Làm lại khi mẫu số kỳ sau là 100."],
    answer: ["The rate moves from 20% to 25%, a 5-point increase although the numerator is unchanged. Matching denominators gives 20% in both periods. A rate change may reflect a compositional or eligibility change, not a process improvement.", "Tỷ lệ từ 20% lên 25%, tăng 5 điểm phần trăm dù tử số không đổi. Khi hai mẫu số bằng nhau, cả hai tỷ lệ là 20%. Tỷ lệ có thể đổi do thành phần hoặc điều kiện vào mẫu chứ chưa chắc quy trình tốt lên."],
    setup: "import matplotlib.pyplot as plt\n\nperiod = [1, 2]\nsuccesses = [20, 20]\neligible = [100, 80]",
    solve: "def rates_per_cent(successes, eligible):\n    assert all(0 <= s <= n and n > 0 for s, n in zip(successes, eligible, strict=True))\n    return [100 * s / n for s, n in zip(successes, eligible, strict=True)]\n\nrates = rates_per_cent(successes, eligible)\nmatched = rates_per_cent(successes, [eligible[0], eligible[0]])\nfig, ax = plt.subplots()\nax.plot(period, rates, marker='o')\nax.set(xlabel=period_label, ylabel=rate_label, xticks=period, ylim=(0, 30))\nplt.show()\nassert rates == [20.0, 25.0]\nassert matched == [20.0, 20.0]\nprint(rates[1] - rates[0], successes[1] > successes[0])\nprint(matched[1] - matched[0])",
    output: "5.0 False\n0.0", packages: "Matplotlib",
  },
} satisfies Record<string, LibraryLab>;

export type ScienceLibraryKey = keyof typeof scienceLibraryLabs;
export const scienceLibraryPlan = (key: ScienceLibraryKey) => ({ course: "python-data-science", stem: `masterclass-${key}`, base: "ipynb" });
