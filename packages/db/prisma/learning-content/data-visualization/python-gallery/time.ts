import { p, recipe } from "./model";

const dates = `months = np.arange(1, 9)
desk = np.array([42, 47, 0, 46, 52, 49, 56, 61], dtype=float)
online = np.array([65, 71, 75, np.nan, 88, 96, 104, 109], dtype=float)`;
const timeLabels = [
  p("Month", "Tháng"),
  p("Desk", "Tại quầy"),
  p("Online", "Trực tuyến"),
  p("Recorded requests", "Yêu cầu đã ghi"),
];

export const time = [
  recipe(
    "calendar-gaps",
    p(
      "Line chart: show a missing month without drawing zero",
      "Đường thời gian: để trống tháng thiếu thay vì vẽ số 0",
    ),
    "time-series",
    "line-chart",
    p(
      "A line connects observed points in time order. Align the data to the full calendar before plotting. A known zero is a point on the baseline; an unobserved month should leave a break. On equally spaced dates, the line does not prove what happened between adjacent observations.",
      "Đường nối các điểm đã quan sát theo thứ tự thời gian. Căn dữ liệu theo lịch đầy đủ trước khi vẽ. Số 0 đã biết nằm trên mốc gốc; tháng không quan sát cần để ngắt. Ngay cả ngày cách đều, đoạn nối không chứng minh đã xảy ra gì ở giữa.",
    ),
    p(
      "The fictional desk series measures zero in March. Online lacks April's export. The unchanged chart should show both distinctions clearly.",
      "Dãy tại quầy mô phỏng đo được 0 trong tháng 3. Trực tuyến thiếu tệp tháng 4. Hình trước khi khôi phục cần thể hiện rõ hai trạng thái này.",
    ),
    [
      ...timeLabels,
      p("Measured zero and a missing month", "Số 0 đo được và tháng bị thiếu"),
    ],
    dates +
      `
def draw(recovered):
    online_copy = online.copy()
    if recovered is not None:
        online_copy[3] = recovered
    fig, ax = plt.subplots(figsize=(7,4),layout="constrained")
    ax.plot(months, desk, "o-", color="#21766e", label=labels[1])
    ax.plot(months, online_copy, "D--", color="#a64f20", label=labels[2])
    ax.set(xticks=months, ylim=(0,120), xlabel=labels[0], ylabel=labels[3], title=labels[4])
    ax.legend(frameon=False)
    return fig,ax,(int(np.isnan(online_copy).sum()),desk[2])`,
    ["None", "None", "81"],
    p(
      "Restore the confirmed April online count of 81 on a copy. Verify the line reconnects and that the March desk value is still zero.",
      "Khôi phục số trực tuyến tháng 4 đã xác minh là 81 trên bản sao. Kiểm tra đường nối lại và giá trị tại quầy tháng 3 vẫn bằng 0.",
    ),
    p(
      "The online line can now connect March–April–May. The desk's March zero is unaffected. Report which revision supplies the April value.",
      "Đường trực tuyến giờ nối được tháng 3–4–5. Số 0 tại quầy tháng 3 không đổi. Ghi rõ phiên bản cung cấp số tháng 4.",
    ),
    "assert order == (0,0) and np.isnan(online[3]) and ax.lines[1].get_ydata()[3] == 81",
  ),
  recipe(
    "trailing-window",
    p(
      "Moving averages: use complete trailing windows",
      "Trung bình trượt: chỉ tính cửa sổ lùi đủ kỳ",
    ),
    "visualizing-trends",
    "line-chart",
    p(
      "A trailing average uses the current and earlier periods, so it is available without looking ahead. A centered average uses future values and answers a retrospective question. Set a complete-window rule if you need comparisons on equal amounts of evidence; a missing month makes any window that includes it incomplete.",
      "Trung bình trượt lùi dùng kỳ đang xét và các kỳ trước, nên không cần số tương lai. Trung bình giữa dùng kỳ sau và chỉ hợp phân tích hồi cứu. Đặt quy tắc đủ cửa sổ nếu muốn so trên lượng bằng chứng bằng nhau; tháng thiếu làm mọi cửa sổ chứa nó chưa đủ.",
    ),
    p(
      "Raw online counts remain visible. A three-month curve resumes only when there are three consecutive observed months; smoothing does not fill the export.",
      "Giữ cả số trực tuyến gốc. Đường ba tháng chỉ tiếp tục khi có ba tháng liên tiếp đã quan sát; làm trơn không điền tệp thiếu.",
    ),
    [
      ...timeLabels,
      p("Trailing mean", "Trung bình trượt lùi"),
      p(
        "Do not smooth through missing periods",
        "Không làm trơn xuyên tháng thiếu",
      ),
    ],
    dates +
      `
def draw(window):
    smooth = np.full(len(months), np.nan)
    for i in range(window-1, len(online)):
        sample = online[i-window+1:i+1]
        if np.isfinite(sample).all():
            smooth[i] = sample.mean()
    fig,ax=plt.subplots(figsize=(7,4),layout="constrained")
    ax.plot(months, online,"o-",color="#647781",alpha=.6,label=labels[2])
    ax.plot(months, smooth,"s--",color="#21766e",label=labels[4])
    ax.set(xticks=months,ylim=(50,115),xlabel=labels[0],ylabel=labels[3],title=labels[5])
    ax.legend(frameon=False)
    return fig,ax,smooth`,
    ["3", "3", "2"],
    p(
      "Switch to a trailing two-month mean. Identify the first complete window after the missing month and report the final smoothed value.",
      "Đổi sang trung bình trượt lùi hai tháng. Tìm cửa sổ đủ đầu tiên sau tháng thiếu và báo mức làm trơn cuối.",
    ),
    p(
      "After April, the first complete two-month window ends in June: (88+96)/2=92. The final value is (104+109)/2=106.5. The missing month itself remains missing.",
      "Sau tháng 4, cửa sổ hai tháng đủ đầu tiên kết thúc tháng 6: (88+96)/2=92. Mức cuối là (104+109)/2=106,5. Tháng thiếu vẫn chưa có số.",
    ),
    "assert np.isnan(order[4]) and order[5] == 92 and order[-1] == 106.5",
  ),
  recipe(
    "small-multiples",
    p(
      "Small multiples: keep a common scale across panels",
      "Ô biểu đồ nhỏ: giữ cùng thang giữa các ô",
    ),
    "multi-panel-figures",
    "line-chart",
    p(
      "Small multiples repeat one design for several groups. Shared axes make comparisons meaningful: the same slope and height mean the same change and value. Separate scales can make small swings look as large as large swings. To compare shapes only, explicitly state the normalization or alternate scale.",
      "Ô biểu đồ nhỏ lặp cùng thiết kế cho nhiều nhóm. Trục chung giúp so đúng: cùng độ dốc và độ cao mang cùng thay đổi và mức. Trục riêng có thể làm dao động nhỏ trông như dao động lớn. Nếu chỉ so hình dạng, nói rõ cách chuẩn hóa hoặc thang khác.",
    ),
    p(
      "The two fictional channels use the same calendar and y limits. The April online gap is visible without breaking the comparability of levels.",
      "Hai kênh mô phỏng dùng cùng lịch và giới hạn trục dọc. Vẫn thấy khoảng trống tháng 4 trực tuyến mà mức giữa hai kênh còn so được.",
    ),
    [
      ...timeLabels,
      p("Two channels on the same axes", "Hai kênh trên cùng hệ trục"),
    ],
    dates +
      `
def draw(shared):
    fig,axes=plt.subplots(1,2,figsize=(8,3.6),sharex=True,sharey=shared,layout="constrained")
    for ax, name, values, color in zip(axes,labels[1:3],(desk,online),("#21766e","#a64f20")):
        ax.plot(months,values,"o-",color=color)
        ax.set(xticks=[1,2,3,4,5,6,7,8], xlabel=labels[0],title=name)
        if shared:
            ax.set_ylim(0,120)
    axes[0].set_ylabel(labels[3])
    fig.suptitle(labels[4])
    return fig,axes,(desk[-1],online[-1])`,
    ["True", "False", "True"],
    p(
      "The exercise starts with independently scaled panels. Restore a shared y scale from 0 to 120, then compare the final counts.",
      "Phần bài tập bắt đầu với hai trục y tự đổi riêng. Khôi phục thang chung từ 0 đến 120 rồi so số cuối.",
    ),
    p(
      "Both panels now use 0–120. The final counts are 61 at the desk and 109 online, a difference of 48 requests. Similar panel heights under separate scales would not show that difference.",
      "Hai ô đều dùng 0–120. Cuối kỳ tại quầy 61, trực tuyến 109, chênh 48 yêu cầu. Nếu dùng thang riêng, hai độ cao trông gần nhau không phản ánh chênh lệch.",
    ),
    "assert ax[0].get_shared_y_axes().joined(*ax) and ax[1].get_ylim() == (0,120) and order[1]-order[0] == 48",
  ),
  recipe(
    "stacked-area",
    p(
      "Stacked area: when a total and its parts both matter",
      "Vùng chồng: khi cần cả tổng và thành phần",
    ),
    "time-series",
    "stacked-area-plot",
    p(
      "A stacked area chart is appropriate for mutually exclusive, additive components measured in the same unit and period. The top edge gives the total. For a component above the baseline, read its thickness, not the height of its upper edge. Use separate lines if changes in every component need precise comparison.",
      "Biểu đồ vùng chồng hợp khi các phần không trùng nhau, cộng được và cùng đơn vị, cùng kỳ. Viền trên là tổng. Với phần không nằm trên mốc 0, đọc độ dày chứ không đọc độ cao của mép trên. Dùng đường riêng nếu cần so thay đổi của từng phần chính xác.",
    ),
    p(
      "Two simulated channels contribute to the monthly workload. In the last month the highest visible edge is their combined total, not the online channel's count.",
      "Hai kênh mô phỏng cùng tạo tổng tải hằng tháng. Mép cao nhất cuối kỳ là tổng hai kênh, không phải riêng số trực tuyến.",
    ),
    [
      ...timeLabels,
      p("Total workload and its components", "Tổng tải và các thành phần"),
    ],
    `def draw(last):
    x = np.arange(1, 7)
    a = np.array([30,34,32,37,39,42])
    b = np.array([45,49,55,58,62,last])
    fig,ax=plt.subplots(figsize=(7,4),layout="constrained")
    ax.stackplot(x,a,b,labels=labels[1:3],colors=("#21766e","#b56d3d"),alpha=.8)
    ax.plot(x,a+b,color="#273e4b",lw=1,ls="--")
    ax.set(xticks=x,ylim=(0,130),xlabel=labels[0],ylabel=labels[3],title=labels[4])
    ax.legend(frameon=False,loc="upper left")
    return fig,ax,(int(b[-1]),int((a+b)[-1]))`,
    ["72", "72", "68"],
    p(
      "Set the last online count to 68. Report the thickness of the top layer and the stack total in the final month.",
      "Đặt số trực tuyến cuối thành 68. Báo độ dày lớp trên và tổng chồng tháng cuối.",
    ),
    p(
      "The online thickness is 68 and the upper edge is 42+68=110. Do not read 110 as the online count.",
      "Lớp trực tuyến dày 68, mép trên là 42+68=110. Không đọc 110 là số trực tuyến.",
    ),
    "assert order == (68,110) and ax.lines[0].get_ydata()[-1] == 110",
  ),
  recipe(
    "rebased-vietnam",
    p(
      "Vietnam urban share: distinguish levels, points, and relative growth",
      "Tỷ trọng thành thị Việt Nam: phân biệt mức, điểm và tăng tương đối",
    ),
    "time-series",
    "line-chart",
    p(
      "A level plot retains the original unit. A base-100 index divides by the positive value in a declared base period and multiplies by 100. A difference in percentage points is subtraction between rates; a relative change is division by a base rate. Compare both views without a dual axis.",
      "Hình mức giữ đơn vị gốc. Chỉ số gốc 100 lấy giá trị chia mức dương ở kỳ gốc đã nêu rồi nhân 100. Chênh điểm phần trăm lấy hiệu giữa hai tỷ lệ; tăng tương đối chia thay đổi cho tỷ lệ gốc. So hai hình riêng, không dùng trục kép.",
    ),
    p(
      "The five historical figures are the archived World Development Indicators snapshot (SP.URB.TOTL.IN.ZS, Viet Nam; retrieved 14 December 2026, CC BY 4.0). They describe a population share, not a count of urban residents, and can be revised by the source.",
      "Năm giá trị lịch sử lấy từ bản lưu World Development Indicators (SP.URB.TOTL.IN.ZS, Việt Nam; truy xuất 14/12/2026, CC BY 4.0). Chúng mô tả tỷ trọng dân số, không phải số người thành thị, và có thể được nguồn sửa lại.",
    ),
    [
      p("Year", "Năm"),
      p("Urban population (%)", "Dân số thành thị (%)"),
      p("Index (base = 100)", "Chỉ số (gốc = 100)"),
      p("Recorded share", "Tỷ trọng đã công bố"),
      p("Relative to chosen year", "So với năm gốc"),
    ],
    `def draw(base_year):
    years = np.arange(2020,2025)
    share = np.array([35.5706676299742,36.6540656426603,37.5478515625,38.1298904418945,38.4900703430176])
    base = share[years == base_year].item()
    index = 100*share/base
    fig, axes = plt.subplots(1,2,figsize=(8,3.8),layout="constrained")
    for ax, y, unit, title in zip(axes,(share,index),labels[1:3],labels[3:5]):
        ax.plot(years,y,"o-",color="#21766e")
        ax.set(xticks=years[::2],xlabel=labels[0],ylabel=unit,title=title)
    axes[1].axhline(100, ls=":", color="#68747d")
    return fig,axes,(float(share[-1]-base), float(index[-1]-100))`,
    ["2020", "2020", "2022"],
    p(
      "Rebase at 2022. Report the 2024 share change in percentage points and the relative change in percent, both with the baseline stated.",
      "Đổi gốc sang 2022. Báo thay đổi đến 2024 theo điểm phần trăm và theo phần trăm tương đối, đều nêu rõ mốc.",
    ),
    p(
      "38.49% versus 37.55% is about 0.94 percentage point, or about 2.51% relative to 2022. Moving the base does not change the historical shares.",
      "38,49% so 37,55% chênh khoảng 0,94 điểm phần trăm, hay khoảng 2,51% so với 2022. Đổi gốc không đổi tỷ trọng lịch sử.",
    ),
    "assert .94 < order[0] < .95 and 2.50 < order[1] < 2.52",
  ),
  recipe(
    "candlestick",
    p(
      "Candlesticks: summarize open, high, low, and close",
      "Nến giá: tóm tắt mở cửa, cao, thấp và đóng cửa",
    ),
    "time-series",
    "candlestick",
    p(
      "A candle records four observations for a period: the wick runs from low to high, while the body spans open to close. A rising candle closes above its open; it need not close above the previous period's close. The display cannot reconstruct the path, order of extremes, or trading volume.",
      "Nến ghi bốn giá trị mỗi kỳ: râu nối thấp nhất và cao nhất, thân từ mở đến đóng. Nến tăng nghĩa là đóng cao hơn mở, không nhất thiết cao hơn kỳ trước. Hình không dựng được đường đi, thứ tự hai cực trị hay khối lượng.",
    ),
    p(
      "Prices below are simulated, not a trading signal. Hollow bodies mark upward periods, filled bodies downward; gaps between sessions are not intraday movements.",
      "Giá bên dưới là mô phỏng, không phải tín hiệu giao dịch. Thân rỗng chỉ phiên tăng, thân đặc chỉ phiên giảm; khoảng giữa phiên không phải diễn biến trong phiên.",
    ),
    [
      p("Session", "Phiên"),
      p("Price (simulated units)", "Giá (đơn vị mô phỏng)"),
      p(
        "Each candle shows an interval and a direction",
        "Mỗi nến cho một khoảng giá và chiều thay đổi",
      ),
    ],
    `def draw(final_close):
    rows = [(100,106,98,104),(105,108,101,102),(101,109,100,108),(106,111,104,final_close)]
    fig,ax=plt.subplots(figsize=(7,3.8),layout="constrained")
    for i,(opening,high,low,close) in enumerate(rows,1):
        assert low <= min(opening,close) <= max(opening,close) <= high
        color = "#21766e" if close >= opening else "#a64f20"
        ax.vlines(i,low,high,color=color)
        if close == opening:
            ax.hlines(close,i-.24,i+.24,color=color)
        else:
            ax.bar(i,abs(close-opening),bottom=min(opening,close),width=.48,edgecolor=color,facecolor="white" if close>opening else color,zorder=3)
    ax.set(xticks=range(1,5),ylim=(96,113),xlabel=labels[0],ylabel=labels[1],title=labels[2])
    return fig,ax,(final_close-rows[-1][0],final_close-rows[-2][3])`,
    ["109", "109", "107"],
    p(
      "Change the final close to 107. Determine the body direction and whether that close is above or below the previous close.",
      "Đổi giá đóng cuối thành 107. Xác định chiều thân nến và giá đóng đó cao hay thấp hơn giá đóng kỳ trước.",
    ),
    p(
      "The candle is rising: 107−106=1. The close is still one unit below the previous close of 108. The two comparisons use different references.",
      "Nến tăng: 107−106=1. Tuy vậy, giá đóng vẫn thấp hơn giá đóng trước 108 một đơn vị. Hai phép so khác mốc.",
    ),
    "assert order == (1,-1) and ax.patches[-1].get_height() == 1",
  ),
];
