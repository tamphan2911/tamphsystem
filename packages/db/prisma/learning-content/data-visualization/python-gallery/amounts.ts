import { p, recipe } from "./model";

export const amounts = [
  recipe(
    "ranked-bars",
    p(
      "Ranked bars: show the volume of work",
      "Cột xếp hạng: so khối lượng công việc",
    ),
    "visualizing-amounts",
    "barplot",
    p(
      "A bar represents its value by length from a shared baseline. Start magnitude bars at zero. Sort by the measured value when the question is ranking; keep a natural order for months, grades, or process steps. Horizontal bars leave room for long group names.",
      "Cột biểu diễn giá trị bằng độ dài từ một mốc chung. Khi so độ lớn, bắt đầu ở 0. Nếu câu hỏi là xếp hạng, sắp theo giá trị; nếu là tháng, bậc hay công đoạn, giữ thứ tự tự nhiên. Cột ngang dễ ghi tên nhóm dài.",
    ),
    p(
      "The four fictional branches report weekly resolved tickets. Read the longest bar as highest volume, not best performance: the chart has no denominator for requests received or staff hours.",
      "Bốn chi nhánh mô phỏng báo số phiếu đã xử lý trong tuần. Cột dài nhất là khối lượng lớn nhất, không phải chất lượng cao nhất: hình chưa có mẫu số yêu cầu nhận hoặc giờ nhân sự.",
    ),
    [
      p("Central", "Trung tâm"),
      p("North", "Miền Bắc"),
      p("South", "Miền Nam"),
      p("Coastal", "Ven biển"),
      p("Resolved tickets", "Phiếu đã xử lý"),
      p("Weekly workload by branch", "Khối lượng theo chi nhánh"),
    ],
    `def draw(values):
    order = np.argsort(values)[::-1]
    fig, ax = plt.subplots(figsize=(7, 3.8), layout="constrained")
    bars = ax.barh(np.array(labels[:4])[order], np.array(values)[order], color="#21766e")
    ax.invert_yaxis()
    ax.bar_label(bars, padding=4)
    ax.set(xlim=(0, max(values)*1.19), xlabel=labels[4], title=labels[5])
    return fig, ax, order`,
    ["[108, 76, 132, 91]", "[108, 76, 132, 91]", "[108, 76, 132, 145]"],
    p(
      "Keep the dataset order and change the final branch to 145. Redraw; verify the order is recomputed and write a caption that avoids a productivity claim.",
      "Giữ thứ tự dữ liệu và đổi chi nhánh cuối lên 145. Vẽ lại; kiểm tra thứ tự tự cập nhật và viết chú thích không suy diễn năng suất.",
    ),
    p(
      "The coastal branch moves to first (145), followed by South (132). Counts alone say nothing about output per staff hour.",
      "Chi nhánh ven biển lên đầu (145), tiếp theo là Miền Nam (132). Chỉ số đếm không cho biết năng suất theo giờ.",
    ),
    "assert order.tolist() == [3, 2, 0, 1] and ax.get_xlim()[0] == 0",
  ),
  recipe(
    "grouped-bars",
    p(
      "Grouped bars: compare two series on one scale",
      "Cột ghép: so hai dãy trên cùng thang",
    ),
    "visualizing-amounts",
    "barplot",
    p(
      "Grouped bars support comparison within a category when the series share a unit. Unlike stacked segments, both bars line up at zero. When categories or series multiply, move to small multiples rather than shrinking labels or relying solely on color.",
      "Cột ghép cho phép so trong từng nhóm khi các dãy cùng đơn vị. Khác cột chồng, hai cột đều xuất phát từ 0. Khi quá nhiều nhóm hoặc dãy, tách ô biểu đồ thay vì thu nhãn hoặc chỉ dựa vào màu.",
    ),
    p(
      "Orders handled by desk and online teams are simulated. Hatching distinguishes the second series without relying on color; the bars are counts, so the graph cannot rank channel success rates.",
      "Số đơn xử lý tại quầy và trực tuyến là số mô phỏng. Nét gạch phân biệt dãy thứ hai mà không cần dựa vào màu. Đây là số đếm, không xếp được tỷ lệ thành công của kênh.",
    ),
    [
      p("North", "Miền Bắc"),
      p("Central", "Trung tâm"),
      p("South", "Miền Nam"),
      p("Desk", "Tại quầy"),
      p("Online", "Trực tuyến"),
      p("Handled orders", "Đơn đã xử lý"),
      p("Compare channels within each branch", "So kênh trong từng chi nhánh"),
    ],
    `def draw(online_south):
    x = np.arange(3)
    desk = np.array([52, 39, 48])
    online = np.array([43, 62, online_south])
    fig, ax = plt.subplots(figsize=(7, 4), layout="constrained")
    ax.bar(x-.18, desk, .36, label=labels[3], color="#21766e")
    ax.bar(x+.18, online, .36, label=labels[4], color="#a64f20", hatch="//")
    ax.set(xticks=x, xticklabels=labels[:3], ylim=(0, max(desk.max(),online.max())*1.27), ylabel=labels[5], title=labels[6])
    ax.legend(frameon=False, ncols=2)
    return fig, ax, online-desk`,
    ["57", "57", "45"],
    p(
      "Set the last online count to 45 and identify which branches now have online volume below desk volume.",
      "Đặt số trực tuyến cuối thành 45 và xác định chi nhánh nào có số trực tuyến thấp hơn tại quầy.",
    ),
    p(
      "North and South have gaps of −9 and −3. Central remains at +23, all in orders.",
      "Miền Bắc và Miền Nam chênh −9 và −3. Trung tâm vẫn +23, đơn vị là đơn hàng.",
    ),
    "assert order.tolist() == [-9, 23, -3] and ax.get_ylim()[0] == 0",
  ),
  recipe(
    "paired-dots",
    p("Dumbbell chart: show paired rates", "Biểu đồ hai đầu: so các cặp tỷ lệ"),
    "visualizing-amounts",
    "lollipop-plot",
    p(
      "Two positions on the same numerical axis can show how far a group moved. Connect only paired measurements of the same group; the segment measures a difference, not a continuous trajectory. A dot axis can show a narrower range if it remains explicit and common.",
      "Hai vị trí trên cùng trục số cho biết một nhóm thay đổi bao nhiêu. Chỉ nối hai số đo của cùng nhóm; đoạn nối là chênh lệch, không phải đường diễn biến liên tục. Trục chấm có thể thu hẹp nếu ghi rõ giới hạn và dùng chung.",
    ),
    p(
      "Simulated branch on-time percentages use the same definition in both weeks. The segment is measured in percentage points, not relative percent. Two snapshots do not show what happened between them.",
      "Tỷ lệ đúng hạn mô phỏng dùng cùng định nghĩa hai tuần. Đo đoạn nối theo điểm phần trăm, không phải phần trăm tương đối. Hai mốc không cho biết diễn biến ở giữa.",
    ),
    [
      p("North", "Miền Bắc"),
      p("Central", "Trung tâm"),
      p("South", "Miền Nam"),
      p("Week 1", "Tuần 1"),
      p("Week 2", "Tuần 2"),
      p("On time (%)", "Đúng hạn (%)"),
      p("Paired changes by branch", "Thay đổi theo từng chi nhánh"),
    ],
    `def draw(south):
    before = np.array([81, 88, 93])
    after = np.array([89, 87, south])
    fig, ax = plt.subplots(figsize=(7, 3.8), layout="constrained")
    y = np.arange(3)
    ax.hlines(y, np.minimum(before, after), np.maximum(before, after), color="#708187")
    ax.scatter(before, y, marker="o", s=60, color="#21766e", label=labels[3])
    ax.scatter(after, y, marker="D", s=46, color="#a64f20", label=labels[4])
    ax.set(yticks=y, yticklabels=labels[:3], xlim=(78, 100), xlabel=labels[5], title=labels[6])
    ax.legend(frameon=False)
    return fig, ax, after-before`,
    ["95", "95", "90"],
    p(
      "Change South's second week to 90 and report which two branches fell. Interpret the largest change in points.",
      "Đổi tuần hai của Miền Nam thành 90 rồi báo hai nơi giảm. Diễn giải thay đổi lớn nhất theo điểm phần trăm.",
    ),
    p(
      "Central fell by one point and South by three; North rose by eight, the largest absolute movement.",
      "Trung tâm giảm một điểm và Miền Nam giảm ba; Miền Bắc tăng tám, là thay đổi tuyệt đối lớn nhất.",
    ),
    "assert order.tolist() == [8, -1, -3]",
  ),
  recipe(
    "amount-heatmap",
    p(
      "Annotated heatmap: inspect a table by position and color",
      "Bản đồ nhiệt có số: đọc bảng qua vị trí và màu",
    ),
    "visualizing-amounts",
    "heatmap",
    p(
      "A heatmap uses two categorical positions and a color scale for values. Sequential color is for ordered amounts, not arbitrary group labels. Use one scale for the entire matrix and print exact values when small numeric differences matter.",
      "Bản đồ nhiệt dùng hai chiều phân loại và thang màu cho giá trị. Thang màu tuần tự hợp với mức độ có thứ tự, không dùng để đặt tên nhóm tùy ý. Dùng một thang cho cả ma trận và ghi số nếu chênh nhỏ cần đọc chính xác.",
    ),
    p(
      "The fictional counts represent a branch by service slot. Dark cells highlight high load, but exact comparisons still use the labels and common scale.",
      "Số đếm mô phỏng theo chi nhánh và ca. Ô đậm gợi ý tải lớn; khi cần so chính xác, đọc số in và dùng chung thang.",
    ),
    [
      p("Monday", "Thứ Hai"),
      p("Tuesday", "Thứ Ba"),
      p("Wednesday", "Thứ Tư"),
      p("Desk", "Tại quầy"),
      p("Online", "Trực tuyến"),
      p("Tickets", "Số phiếu"),
      p("Workload by day and channel", "Tải theo ngày và kênh"),
    ],
    `def draw(online_wed):
    data = np.array([[20, 41, 28], [36, 19, online_wed]])
    fig, ax = plt.subplots(figsize=(7, 3.5), layout="constrained")
    im = ax.imshow(data, cmap="YlGnBu", vmin=0, vmax=60)
    for (i, j), value in np.ndenumerate(data):
        ax.text(j, i, value, ha="center", va="center", color="white" if value >= 36 else "#162e36")
    ax.set(xticks=range(3), xticklabels=labels[:3], yticks=range(2), yticklabels=labels[3:5], title=labels[6])
    fig.colorbar(im, ax=ax, label=labels[5])
    return fig, ax, tuple(np.unravel_index(data.argmax(), data.shape))`,
    ["48", "48", "25"],
    p(
      "Change Wednesday online to 25. Identify the new maximum and retain the color scale at 0–60 so the before/after pictures remain comparable.",
      "Đổi trực tuyến ngày thứ Tư thành 25. Tìm ô lớn nhất mới và giữ thang 0–60 để hai hình trước sau vẫn so được.",
    ),
    p(
      "Desk on Tuesday becomes the largest cell at 41. Changing the data does not require rescaling the colors.",
      "Ô tại quầy ngày thứ Ba lớn nhất với 41. Đổi giá trị không đòi hỏi tự đổi thang màu.",
    ),
    "assert order == (0, 1) and ax.images[0].get_clim() == (0, 60)",
  ),
  recipe(
    "log-dot",
    p(
      "Log-scale dot plot: make ratios readable",
      "Biểu đồ chấm log: đọc tỷ số",
    ),
    "coordinate-systems-axes",
    "lollipop-plot",
    p(
      "On a logarithmic axis, equal steps represent equal ratios. Use it when the intended comparison is multiplicative or spans orders of magnitude. A log scale cannot place zero at a finite position; mark zeros separately and never silently add a constant to amounts.",
      "Trên trục log, các đoạn bằng nhau biểu thị cùng tỷ số. Dùng khi cần so theo bội số hoặc dữ liệu trải qua nhiều bậc. Trục log không có vị trí hữu hạn cho số 0; ghi riêng số 0 và không âm thầm cộng hằng số.",
    ),
    p(
      "Illustrative transaction amounts are positive and use millions of VND. The gap from 1 to 10 occupies the same distance as from 10 to 100, not the same number of millions.",
      "Giá trị giao dịch minh họa luôn dương, tính theo triệu đồng. Đoạn từ 1 đến 10 dài bằng 10 đến 100, không phải cùng chênh lệch số triệu.",
    ),
    [
      p("A", "A"),
      p("B", "B"),
      p("C", "C"),
      p("D", "D"),
      p("Amount (million VND, log scale)", "Giá trị (triệu đồng, thang log)"),
      p("Equal ratios occupy equal distances", "Cùng tỷ số cho cùng độ dài"),
    ],
    `def draw(values):
    y = np.arange(len(values))
    values = np.array(values)
    fig, ax = plt.subplots(figsize=(7, 3.8), layout="constrained")
    positive = values > 0
    ax.scatter(values[positive], y[positive], color="#21766e", s=55)
    for i in y[~positive]:
        ax.text(.02, i, f"{values[i]}", transform=ax.get_yaxis_transform(), va="center", color="#a64f20")
    ax.set(xscale="log", xlim=(.7, 1800), ylim=(-.5, 3.5), yticks=y, yticklabels=labels[:4], xlabel=labels[4], title=labels[5])
    ax.grid(axis="x", alpha=.25)
    return fig, ax, int(positive.sum())`,
    ["[1, 10, 100, 1000]", "[1, 10, 100, 1000]", "[0, 10, 100, 1000]"],
    p(
      "Set A to zero without replacing the other values. Keep its row and annotate it, instead of passing it to the log axis.",
      "Đặt A bằng 0, giữ các giá trị khác. Giữ hàng A và ghi chú thay vì đưa số 0 lên trục log.",
    ),
    p(
      "The three positive values stay on the log axis. A is an annotated zero, not a missing value and not a dot representing one.",
      "Ba giá trị dương còn trên trục log. A được ghi 0, không phải thiếu và không phải chấm tại 1.",
    ),
    "assert order == 3 and ax.get_xscale() == 'log' and ax.texts[0].get_text() == '0'",
  ),
  recipe(
    "waterfall",
    p(
      "Waterfall: reconcile a starting and ending balance",
      "Biểu đồ thác nước: đối chiếu số dư đầu và cuối",
    ),
    "visualizing-amounts",
    "barplot",
    p(
      "A waterfall is an applied extension of the bar chart. Intermediate bars float between the old and new running totals to show changes, while the opening and closing totals use an absolute baseline. Put true directional changes in order and write the ending reconciliation before plotting.",
      "Biểu đồ thác nước mở rộng cột thường. Cột giữa nằm giữa mức trước và sau để biểu diễn thay đổi; cột đầu và cuối dùng mốc tuyệt đối. Sắp thay đổi thật theo trình tự và đối chiếu số cuối trước khi vẽ.",
    ),
    p(
      "The simulated cash reconciliation is in million VND. A downward bar starts at the new lower balance and reaches the old balance; its length, not its top coordinate, is the cash outflow.",
      "Đối chiếu tiền mô phỏng tính theo triệu đồng. Cột giảm trải từ mức mới thấp hơn lên mức cũ; độ dài, không phải tọa độ đỉnh, là số tiền chi.",
    ),
    [
      p("Opening", "Đầu kỳ"),
      p("Collections", "Thu tiền"),
      p("Payroll", "Lương"),
      p("Other", "Chi khác"),
      p("Closing", "Cuối kỳ"),
      p("Cash (million VND)", "Tiền (triệu đồng)"),
      p("Reconcile the cash movement", "Đối chiếu biến động tiền"),
    ],
    `def draw(other):
    changes = np.array([65, -42, other])
    running = np.r_[120, 120 + np.cumsum(changes)]
    fig, ax = plt.subplots(figsize=(7, 4), layout="constrained")
    bottoms = np.r_[0, np.minimum(running[:-1], running[1:]), 0]
    heights = np.r_[running[0], abs(changes), running[-1]]
    color = ["#263f50", "#21766e", "#a64f20", "#a64f20" if other < 0 else "#21766e", "#263f50"]
    ax.bar(range(5), heights, bottom=bottoms, color=color, width=.65)
    ax.set(xticks=range(5), xticklabels=labels[:5], ylabel=labels[5], title=labels[6])
    return fig, ax, int(running[-1])`,
    ["-18", "-18", "-27"],
    p(
      "Set other cash outflow to 27. Reconcile the closing value and confirm the ending column starts at zero.",
      "Đặt chi khác là 27. Đối chiếu số cuối và xác nhận cột cuối bắt đầu từ 0.",
    ),
    p(
      "120 + 65 − 42 − 27 = 116. The outflow bar floats from 116 to 143; the closing bar rises from 0 to 116.",
      "120 + 65 − 42 − 27 = 116. Cột chi nổi từ 116 đến 143; cột cuối từ 0 đến 116.",
    ),
    "assert order == 116 and ax.patches[-1].get_y() == 0",
  ),
];
