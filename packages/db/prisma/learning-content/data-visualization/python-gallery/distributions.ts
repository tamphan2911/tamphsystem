import { p, recipe } from "./model";

const waits = `desk = np.array([4, 5, 5, 6, 7, 10, 11, 14, 18, 20, 37, 48])
online = np.array([2, 4, 6, 8, 10, 12, 12, 13, 14, 15, 16, 17, 19, 21, 23, 27, 32, 39])`;
const names = [
  p("Desk", "Tại quầy"),
  p("Online", "Trực tuyến"),
  p("Waiting time (minutes)", "Thời gian chờ (phút)"),
];
export const distributions = [
  recipe(
    "density-histogram",
    p(
      "Histogram and density: check the area, not only height",
      "Histogram và mật độ: đọc diện tích, không chỉ chiều cao",
    ),
    "histograms-density-plots",
    "histogram",
    p(
      "Count histograms compare equal-width bins by height. For unequal widths, calculate percentage divided by width; a bar's area is then the percentage of records in that interval. Use common edges when comparing groups. The last bin in NumPy includes its right edge.",
      "Histogram số đếm so các lớp cùng độ rộng qua chiều cao. Nếu lớp rộng khác nhau, lấy phần trăm chia độ rộng; diện tích cột khi đó là phần trăm quan sát trong lớp. Dùng chung ranh giới khi so nhóm. Lớp cuối của NumPy tính cả cạnh phải.",
    ),
    p(
      "These simulated waits use bins that cover all observations. The height unit is percentage points per minute, and both sets of bar areas sum to 100%. Rebinning changes the picture but not the waits.",
      "Thời gian chờ mô phỏng dùng các khoảng phủ đủ quan sát. Chiều cao có đơn vị điểm phần trăm mỗi phút, tổng diện tích mỗi nhóm bằng 100%. Đổi khoảng làm hình đổi chứ không làm đổi thời gian chờ.",
    ),
    [
      ...names,
      p("Density (% per minute)", "Mật độ (% mỗi phút)"),
      p("Compare shapes on common bins", "So hình dạng trên cùng khoảng"),
    ],
    waits +
      `
def draw(edges):
    fig, axes = plt.subplots(1, 2, figsize=(8, 3.8), sharex=True, sharey=True, layout="constrained")
    areas = []
    for ax, sample, name, color in zip(axes, (desk, online), labels[:2], ("#21766e", "#a64f20")):
        counts, _ = np.histogram(sample, edges)
        assert counts.sum() == len(sample)
        height = 100 * counts / len(sample) / np.diff(edges)
        ax.stairs(height, edges, fill=True, color=color, alpha=.75)
        ax.set(title=f"{name}: n={len(sample)}", xlabel=labels[2])
        areas.append(float(height @ np.diff(edges)))
    axes[0].set_ylabel(labels[3])
    fig.suptitle(labels[4])
    return fig, axes, areas`,
    ["[0, 10, 20, 35, 50]", "[0, 10, 20, 35, 50]", "[0, 5, 15, 25, 50]"],
    p(
      "Use edges 0, 5, 15, 25, 50 for both groups, verify both areas, then explain why changing the bins cannot change an exact threshold count.",
      "Dùng mốc 0, 5, 15, 25, 50 cho cả hai nhóm, kiểm tra diện tích rồi giải thích vì sao đổi lớp không thể làm đổi số đếm đúng tại ngưỡng.",
    ),
    p(
      "Both total areas are 100%. The new intervals shift visible peaks, but threshold counts come from original observations, not bar heights.",
      "Tổng diện tích mỗi nhóm vẫn 100%. Đổi khoảng làm đỉnh nhìn khác, nhưng số đếm tại ngưỡng tính từ quan sát gốc chứ không phải chiều cao.",
    ),
    "np.testing.assert_allclose(order, [100, 100])\nassert len(ax) == 2 and ax[0].get_shared_y_axes().joined(*ax)\nassert np.array_equal(ax[0].patches[0].get_data().edges, [0, 5, 15, 25, 50])",
  ),
  recipe(
    "ecdf",
    p(
      "ECDF: read an exact service-level threshold",
      "ECDF: đọc tỷ lệ tại một ngưỡng dịch vụ",
    ),
    "ecdf-qq",
    "histogram",
    p(
      "The empirical cumulative distribution at x is the share of observed values at or below x. A tie produces a larger step; the value at the threshold includes equality. Each group uses its own recorded sample size, so missing waits must not enter as zeros.",
      "Hàm phân bố tích lũy thực nghiệm tại x là tỷ lệ số đo không vượt x. Giá trị trùng làm bậc nhảy lớn hơn; tại ngưỡng phải tính cả bằng. Mỗi nhóm dùng số lượt ghi nhận riêng, không điền 0 cho lượt thiếu.",
    ),
    p(
      "Pick a threshold, read each right-continuous step, and verify its value from the observed counts. A curve above the other at one threshold is not necessarily above it everywhere.",
      "Chọn ngưỡng, đọc mức sau bậc nhảy tại đó và đối chiếu bằng số đếm. Một đường cao hơn ở một ngưỡng chưa chắc cao hơn ở mọi ngưỡng.",
    ),
    [
      ...names,
      p("Recorded waits at or below (%)", "Lượt đã ghi không vượt ngưỡng (%)"),
      p("Read the whole cumulative curve", "Đọc toàn bộ đường tích lũy"),
    ],
    waits +
      `
def draw(threshold):
    fig, ax = plt.subplots(figsize=(7, 4), layout="constrained")
    for sample, name, color, style in zip((desk, online), labels[:2], ("#21766e", "#a64f20"), ("-", "--")):
        x, occurrences = np.unique(sample, return_counts=True)
        ax.step(np.r_[0, x, 50], np.r_[0, 100*occurrences.cumsum()/len(sample), 100], where="post", color=color, linestyle=style, label=name)
    ax.axvline(threshold, color="#64727a", ls=":")
    ax.set(xlim=(0, 50), ylim=(0, 104), xlabel=labels[2], ylabel=labels[3], title=labels[4])
    ax.legend(frameon=False, loc="lower right")
    return fig, ax, tuple(int((x <= threshold).sum()) for x in (desk, online))`,
    ["20", "20", "12"],
    p(
      "Move the threshold to 12 minutes. Report the two inclusive numerators and fractions, and explain why online's tie at 12 matters.",
      "Chuyển ngưỡng về 12 phút. Báo tử số và tỷ lệ có tính bằng ngưỡng cho hai nhóm; giải thích vì sao hai lượt trực tuyến đúng 12 có ý nghĩa.",
    ),
    p(
      "Desk: 7/12. Online: 7/18. Both observations exactly 12 are included online, so the step there jumps by 2/18.",
      "Tại quầy: 7/12. Trực tuyến: 7/18. Cả hai lượt đúng 12 được tính nên đường trực tuyến nhảy 2/18 tại đó.",
    ),
    "assert order == (7, 7) and all(line.get_drawstyle() == 'steps-post' for line in ax.lines[:2])",
  ),
  recipe(
    "qq-plot",
    p(
      "Q–Q plot: compare corresponding quantiles",
      "Đồ thị Q–Q: so các phân vị tương ứng",
    ),
    "ecdf-qq",
    "histogram",
    p(
      "A two-sample Q–Q plot uses the same probabilities to compute one quantile from each distribution. On equally scaled axes the 45-degree line means the quantiles match. A trend away from the line can reflect a shift in center, spread, or tails; do not interpret the axes as cumulative percentages.",
      "Đồ thị Q–Q hai mẫu dùng cùng dãy xác suất để tính phân vị của mỗi phân bố. Với hai trục cùng thang, đường 45 độ biểu thị phân vị bằng nhau. Lệch khỏi đường có thể do khác trung tâm, độ phân tán hay đuôi; hai trục không phải phần trăm tích lũy.",
    ),
    p(
      "The 5th through 95th percentile of waits are compared with linear interpolation. The right tail can diverge even if some central quantiles are close. These differences describe the simulated samples only.",
      "So từ phân vị 5 đến 95 bằng nội suy tuyến tính. Đuôi phải có thể lệch dù các phân vị giữa gần nhau. Chênh lệch chỉ mô tả hai mẫu mô phỏng.",
    ),
    [
      ...names,
      p("Desk quantile (minutes)", "Phân vị tại quầy (phút)"),
      p("Online quantile (minutes)", "Phân vị trực tuyến (phút)"),
      p("Compare matched quantiles", "So phân vị tại cùng xác suất"),
    ],
    waits +
      `
def draw(extra_wait):
    sample = np.r_[online, extra_wait]
    q = np.linspace(.05, .95, 19)
    x, y = np.quantile(desk, q), np.quantile(sample, q)
    limit = max(x.max(), y.max()) * 1.08
    fig, ax = plt.subplots(figsize=(5.5, 4.6), layout="constrained")
    ax.plot([0, limit], [0, limit], color="#68747d", ls="--")
    ax.scatter(x, y, c=q, cmap="viridis", vmin=0, vmax=1, s=42)
    ax.set(xlim=(0,limit), ylim=(0,limit), aspect="equal", xlabel=labels[3], ylabel=labels[4], title=labels[5])
    return fig, ax, float(y[-1])`,
    ["[]", "[]", "[55, 64]"],
    p(
      "Add two long online waits, 55 and 64 minutes, on a copy. Compare the upper quantile and keep the identity line and equal axis units.",
      "Thêm hai lượt trực tuyến 55 và 64 phút vào bản sao. So phân vị trên, giữ đường bằng nhau và cùng đơn vị hai trục.",
    ),
    p(
      "The online 95th percentile rises from about 33.05 to 55.45 minutes; the desk quantiles have not changed. The 95th percentile is not the maximum.",
      "Phân vị 95 trực tuyến tăng từ khoảng 33,05 lên 55,45 phút; các phân vị tại quầy không đổi. Phân vị 95 không phải giá trị lớn nhất.",
    ),
    "assert np.isclose(order, 55.45) and ax.get_xlim() == ax.get_ylim()",
  ),
  recipe(
    "box-and-strip",
    p(
      "Box plot with raw points: make sparse samples visible",
      "Biểu đồ hộp kèm điểm: nhìn rõ mẫu ít quan sát",
    ),
    "boxplots-violins",
    "boxplot",
    p(
      "A box spans the middle 50% of observations, and the line inside marks the median. With the 1.5-IQR convention, whiskers end at observed points within the fences; values beyond a whisker can be genuine. A strip layer shows sample size and ties obscured by a compact summary.",
      "Hộp chứa 50% quan sát ở giữa, vạch trong hộp là trung vị. Theo quy ước 1,5 IQR, râu kết thúc ở quan sát còn nằm trong hàng rào; điểm ngoài râu vẫn có thể thật. Lớp điểm cho thấy cỡ mẫu và giá trị trùng mà hộp có thể che.",
    ),
    p(
      "The two box plots share a scale. Deterministic offsets spread overlapping dots across each row without changing their measured waiting times.",
      "Hai hộp dùng chung thang. Dịch nhẹ điểm trong từng hàng bằng quy tắc cố định để đỡ chồng, không thay đổi thời gian chờ đo được.",
    ),
    [...names, p("One dot per recorded wait", "Một chấm mỗi lượt đã ghi")],
    waits +
      `
def draw(extra):
    data = [np.r_[desk, extra], online]
    fig, ax = plt.subplots(figsize=(7, 3.8), layout="constrained")
    ax.boxplot(data, orientation="horizontal", showfliers=False, widths=.5)
    for i,(sample,c) in enumerate(zip(data, ("#21766e", "#a64f20")), 1):
        ax.scatter(sample, i+np.linspace(-.15,.15,len(sample)), color=c, alpha=.75, s=22, zorder=3)
    ax.set(yticks=[1,2], yticklabels=[f"{label} (n={len(x)})" for label,x in zip(labels,data)], xlabel=labels[2], title=labels[3])
    return fig, ax, tuple(len(x) for x in data)`,
    ["[]", "[]", "[60]"],
    p(
      "Add a verified 60-minute desk wait, not a missing wait. Show it as a point, update the sample size, and compare the median with the maximum.",
      "Thêm một lượt tại quầy 60 phút đã xác minh, không phải lượt thiếu. Vẽ thành chấm, cập nhật cỡ mẫu và so trung vị với giá trị lớn nhất.",
    ),
    p(
      "Desk now has 13 waits and a median of 11. The maximum moves to 60; inspect the source before ever excluding it.",
      "Tại quầy có 13 lượt, trung vị là 11. Giá trị lớn nhất lên 60; kiểm tra nguồn trước khi nghĩ đến loại.",
    ),
    "assert order == (13, 18) and max(ax.collections[0].get_offsets()[:,0]) == 60",
  ),
  recipe(
    "violin",
    p(
      "Violin plots: compare bandwidth and raw observations",
      "Biểu đồ violin: so độ làm trơn với quan sát gốc",
    ),
    "boxplots-violins",
    "violin-plot",
    p(
      "A violin mirrors a kernel-density estimate around a group axis. Its outline is a statistical estimate, not a stack of observed points. A narrower bandwidth can expose local bumps but can also amplify noise; a wider one can merge nearby modes. Equal-area normalization does not encode sample size. For small groups, accompany the shape with counts or actual observations.",
      "Violin phản chiếu đường mật độ ước lượng qua trục nhóm. Viền là ước lượng thống kê, không phải chồng các chấm đo. Băng thông nhỏ có thể lộ các đỉnh cục bộ nhưng cũng khuếch đại nhiễu; băng thông lớn có thể nhập các đỉnh gần nhau. Chuẩn hóa cùng diện tích không mã hóa cỡ mẫu. Với nhóm nhỏ, kèm số lượt hoặc điểm đo thật.",
    ),
    p(
      "Compare the plain violin with the same data at a second bandwidth and a strip overlay. The common time scale and group order stay fixed. Seaborn's cut=0 stops the displayed outline at each sample's observed extremes; it does not correct bias near boundaries.",
      "So violin cơ bản với hình dùng băng thông khác và lớp điểm trên cùng dữ liệu. Thang thời gian và thứ tự nhóm không đổi. Tham số cut=0 của Seaborn chặn viền tại hai đầu quan sát; không sửa sai lệch ước lượng ở biên.",
    ),
    [
      ...names,
      p("Baseline smoothing", "Mức làm trơn mốc"),
      p("Alternative bandwidth + raw dots", "Băng thông khác kèm điểm thật"),
      p(
        "Same waits, different smoothing",
        "Cùng thời gian chờ, khác mức làm trơn",
      ),
    ],
    waits +
      `
def draw(bandwidth):
    groups = [f"{labels[0]} (n={len(desk)})", f"{labels[1]} (n={len(online)})"]
    df = pd.DataFrame({"group": np.repeat(groups, [len(desk),len(online)]), "wait": np.r_[desk,online]})
    fig, axes = plt.subplots(1,2,figsize=(8.6,4),sharey=True,layout="constrained")
    for ax, adjust, title in zip(axes, (1, bandwidth), labels[3:5]):
        sns.violinplot(data=df,x="group",y="wait",order=groups,cut=0,density_norm="area",bw_adjust=adjust,inner="quart",color="#56a89b",ax=ax)
        ax.set(xlabel="",ylabel=labels[2],title=title,ylim=(0,52))
    # Deterministic offsets reveal tied points without changing their waits.
    for i,sample in enumerate((desk,online)):
        axes[1].scatter(i+np.linspace(-.12,.12,len(sample)),sample,s=14,color="#273e4b",alpha=.75,zorder=3)
    fig.suptitle(labels[5])
    return fig, axes, tuple(df.groupby("group", sort=False)["wait"].size())`,
    [".55", ".55", "1.5"],
    p(
      "Set the alternative bandwidth adjustment to 1.5. Compare visible bumps with the starting figure and verify that the raw observations and group counts are unchanged. Say which picture you would use to report the exact share at or below 12 minutes.",
      "Đặt hệ số băng thông thay thế thành 1,5. So các đỉnh thấy được với hình ban đầu và kiểm tra điểm gốc, số lượt không đổi. Nêu hình nào dùng để báo tỷ lệ chính xác ở mốc không quá 12 phút.",
    ),
    p(
      "Greater smoothing rounds off local bumps; it does not add or remove waits. Counts stay 12 and 18. Use the ECDF or count the original records for the exact threshold, not the violin width.",
      "Làm trơn mạnh hơn làm các đỉnh cục bộ tròn hơn, không thêm bớt quan sát. Số lượt vẫn 12 và 18. Dùng ECDF hoặc đếm dòng gốc để đọc ngưỡng chính xác, không dùng bề rộng violin.",
    ),
    "assert order == (12, 18) and len(ax[1].collections[-1].get_offsets()) == 18\nassert ax[0].get_ylim() == ax[1].get_ylim()\nassert np.array_equal(draw(1.5)[1][1].collections[0].get_paths()[0].vertices, ax[1].collections[0].get_paths()[0].vertices)",
  ),
  recipe(
    "density-overlays",
    p(
      "Density overlays: compare location and spread",
      "Mật độ chồng: so vị trí và độ phân tán",
    ),
    "histograms-density-plots",
    "density-plot",
    p(
      "A kernel density curve smooths a distribution on a continuous axis. The integral, not the height at a single value, is probability. When comparing groups of different sizes use a separately normalized curve for each; otherwise a taller curve can merely reflect a larger sample.",
      "Đường mật độ nhân làm trơn phân bố trên trục liên tục. Tích phân, không phải chiều cao tại một điểm, mới cho xác suất. Khi các nhóm khác cỡ mẫu, chuẩn hóa từng đường nếu muốn so hình dạng; nếu không đường cao hơn có thể chỉ vì nhiều quan sát hơn.",
    ),
    p(
      "Line styles and a common axis make overlapping peaks readable. Density is not a raw count. The display is truncated at the observed ranges rather than inventing negative waits.",
      "Kiểu nét và trục chung giúp đọc các đỉnh chồng nhau. Mật độ không phải số đếm. Hình giới hạn đường ở khoảng đã quan sát, không vẽ thời gian chờ âm.",
    ),
    [
      ...names,
      p("Estimated density", "Mật độ ước lượng"),
      p("Compare two smoothed distributions", "So hai phân bố làm trơn"),
    ],
    waits +
      `
def draw(adjustment):
    fig, ax = plt.subplots(figsize=(7, 4), layout="constrained")
    for sample,name,color,style in zip((desk,online), labels[:2], ("#21766e","#a64f20"),("-","--")):
        sns.kdeplot(x=sample,bw_adjust=adjustment,cut=0,ax=ax,label=f"{name} (n={len(sample)})",color=color,ls=style)
    ax.set(xlim=(0,52), xlabel=labels[2],ylabel=labels[3],title=labels[4])
    ax.legend(frameon=False)
    return fig, ax, tuple(round(float(np.median(x)),2) for x in (desk,online))`,
    ["1", "1", ".65"],
    p(
      "Decrease the bandwidth adjustment to 0.65. Report each sample's unchanged median and explain why peaks are not observations.",
      "Giảm hệ số băng thông xuống 0,65. Báo trung vị từng mẫu không đổi và giải thích vì sao đỉnh không phải quan sát.",
    ),
    p(
      "The medians remain 10.5 and 14.5 minutes. Smoothing affects where the density peaks visually; it computes no new waits.",
      "Trung vị vẫn 10,5 và 14,5 phút. Làm trơn đổi hình dạng các đỉnh ước lượng chứ không tạo lượt chờ mới.",
    ),
    "assert order == (10.5, 14.5) and len(ax.lines) == 2\nnp.testing.assert_allclose(ax.lines[0].get_ydata(), draw(.65)[1].lines[0].get_ydata())",
  ),
];
