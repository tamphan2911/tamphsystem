import { p, recipe } from "./model";

const branch = `x = np.array([2, 3, 4, 5, 6, 7, 8, 9])
y = np.array([15, 13, 14, 11, 26, 24, 22, 21])`;
const site = [
  p("Community", "Khu dân cư"),
  p("Hub", "Điểm trung chuyển"),
  p("Batches per hour", "Lô mỗi giờ"),
  p("Dispatch time (minutes)", "Thời gian xuất kho (phút)"),
];
export const relationships = [
  recipe(
    "proportion-stack",
    p(
      "100% stacks: compare composition, not volume",
      "Cột chồng 100%: so cơ cấu, không so khối lượng",
    ),
    "visualizing-proportions",
    "stacked-barplot",
    p(
      "A 100% stack normalizes each row by its own total. It communicates composition, not number of records. Segments that share neither end of the bar have no common baseline; use aligned dots or grouped bars for precise comparisons of those segments.",
      "Cột chồng 100% chia mỗi hàng cho tổng riêng, cho biết cơ cấu chứ không cho số lượng. Đoạn không ở đầu hay cuối cột không có mốc chung; dùng chấm thẳng hàng hoặc cột ghép nếu cần so đoạn đó chính xác.",
    ),
    p(
      "The three simulated branches have different request volumes. Textures distinguish status, and n next to each bar discloses the denominator.",
      "Ba chi nhánh mô phỏng có khối lượng khác nhau. Họa tiết phân biệt trạng thái và n cạnh cột cho biết mẫu số.",
    ),
    [
      p("North", "Miền Bắc"),
      p("Central", "Trung tâm"),
      p("South", "Miền Nam"),
      p("Resolved", "Đã xử lý"),
      p("Open", "Đang mở"),
      p("Escalated", "Đã chuyển"),
      p("Share of all requests (%)", "Tỷ trọng toàn bộ yêu cầu (%)"),
      p("Status composition by branch", "Cơ cấu trạng thái theo chi nhánh"),
    ],
    `def draw(extra_open):
    counts = np.array([[40, 8, 2], [49, 14, 7], [18, 5+extra_open, 2]])
    total = counts.sum(axis=1)
    shares = 100*counts/total[:, None]
    fig, ax = plt.subplots(figsize=(7,3.8),layout="constrained")
    left = np.zeros(3)
    for j,(name,c,h) in enumerate(zip(labels[3:6],("#21766e","#cf9a68","#446188"),("", "//", ".."))):
        ax.barh(range(3), shares[:,j], left=left, color=c, hatch=h, label=name)
        left += shares[:,j]
    ax.set(xlim=(0,100), xlabel=labels[6], yticks=range(3), yticklabels=[f"{nm} (n={n})" for nm,n in zip(labels,total)], title=labels[7])
    ax.legend(loc="upper center",bbox_to_anchor=(.5,-.17),ncols=3,frameon=False)
    return fig, ax, shares`,
    ["0", "0", "5"],
    p(
      "Add five open requests in South. Recompute all three shares and label the new group size; do not adjust totals for the other branches.",
      "Thêm năm yêu cầu đang mở ở Miền Nam. Tính lại ba tỷ trọng và ghi cỡ nhóm mới; không đổi tổng của chi nhánh khác.",
    ),
    p(
      "South has 30 requests; the shares are 60%, 33.33%, and 6.67%. The latter two should not be compared with raw counts in another branch.",
      "Miền Nam có 30 yêu cầu; tỷ trọng là 60%, 33,33% và 6,67%. Không so hai tỷ trọng cuối với số đếm thô của chi nhánh khác.",
    ),
    "np.testing.assert_allclose(order.sum(axis=1), 100)\nnp.testing.assert_allclose(order[2], [60, 100/3, 20/3])",
  ),
  recipe(
    "scatter-groups",
    p(
      "Scatterplots: an overall trend can hide group trends",
      "Đồ thị phân tán: xu hướng chung có thể che xu hướng nhóm",
    ),
    "visualizing-associations",
    "scatter-plot",
    p(
      "Pair x and y from the same row. A pooled relationship includes differences between group centers; it may point the opposite way from each within-group relationship. Use common axes and distinguish groups by color and shape, then check overlap before comparing at a common x.",
      "Ghép x và y từ cùng dòng. Quan hệ gộp chứa chênh lệch giữa tâm các nhóm; nó có thể ngược chiều với quan hệ trong từng nhóm. Dùng trục chung, phân biệt nhóm bằng màu và hình, rồi kiểm tra khoảng chung trước khi so cùng x.",
    ),
    p(
      "The simulated dispatch times are longer at hubs overall, yet each group tends to fall over its range. There is initially no common throughput value. Neither line estimates what a change in throughput would cause.",
      "Thời gian xuất kho mô phỏng nhìn chung cao hơn ở điểm trung chuyển, nhưng trong từng nhóm lại có xu hướng giảm. Ban đầu không có mức tải trùng. Không đường nào ước lượng tác động khi thay mức tải.",
    ),
    [
      ...site,
      p(
        "Compare groups before interpreting a slope",
        "So từng nhóm trước khi đọc độ dốc",
      ),
    ],
    branch +
      `
def draw(extra):
    xs = np.r_[x, [row[0] for row in extra]]
    ys = np.r_[y, [row[1] for row in extra]]
    group = np.r_[np.zeros(4), np.ones(4), np.zeros(len(extra))]
    fig, ax = plt.subplots(figsize=(7,4.2),layout="constrained")
    slopes = []
    for i,(color,marker) in enumerate((("#21766e","o"),("#a64f20","D"))):
        mask = group == i
        a,b = np.polyfit(xs[mask],ys[mask],1)
        xx = [xs[mask].min(),xs[mask].max()]
        ax.scatter(xs[mask],ys[mask],color=color,marker=marker,label=labels[i])
        ax.plot(xx,a*np.array(xx)+b,color=color)
        slopes.append(a)
    pooled = np.polyfit(xs,ys,1)
    ax.plot([2,9],np.polyval(pooled,[2,9]),color="#5a6470",ls="--",alpha=.6)
    ax.set(xlim=(1.5,9.5), ylim=(7,29), xlabel=labels[2],ylabel=labels[3],title=labels[4])
    ax.legend(frameon=False)
    overlap = set(xs[group == 0]) & set(xs[group == 1])
    return fig, ax, (slopes, pooled[0], overlap)`,
    ["[]", "[]", "[(6, 10)]"],
    p(
      "Add a community-site observation at 6 batches/hour and 10 minutes. Find the first shared x and report the observed difference without making a causal claim.",
      "Thêm một điểm khu dân cư ở 6 lô/giờ và 10 phút. Tìm x chung đầu tiên và báo chênh lệch quan sát, không kết luận nhân quả.",
    ),
    p(
      "At 6 batches/hour the community entry is 10 minutes and the hub entry 26. The 16-minute difference compares two recorded contexts, not the effect of moving a branch.",
      "Tại 6 lô/giờ, khu dân cư là 10 phút và trung chuyển là 26. Chênh 16 phút so hai bối cảnh quan sát chứ không đo tác động khi chuyển chi nhánh.",
    ),
    "assert order[2] == {6} and max(order[0]) < 0 and order[1] > 0",
  ),
  recipe(
    "bubble",
    p(
      "Bubble charts: encode a third measure by area",
      "Biểu đồ bong bóng: mã hóa biến thứ ba bằng diện tích",
    ),
    "visualizing-associations",
    "bubble-chart",
    p(
      "A bubble chart keeps two variables on positions and uses symbol area for a third. In Matplotlib scatter, s is expressed in points squared: pass a multiple of the data to encode area. Passing squared data would exaggerate large values. Use a size legend and avoid dense overlap.",
      "Bong bóng dùng hai biến cho vị trí và diện tích ký hiệu cho biến thứ ba. Tham số s của scatter trong Matplotlib tính theo điểm vuông: nhân dữ liệu với một hằng số để biểu diễn diện tích. Bình phương dữ liệu sẽ thổi phồng giá trị lớn. Ghi chú giải cỡ và tránh điểm đè nhau.",
    ),
    p(
      "Size represents fictional request volume, while axes represent rates and staffing. Areas compare workload; no efficiency conclusion follows without a fair denominator and comparison period.",
      "Cỡ điểm là số yêu cầu mô phỏng; trục là tỷ lệ và nhân sự. Diện tích so tải, chưa kết luận hiệu quả nếu thiếu mẫu số và kỳ so phù hợp.",
    ),
    [
      p("Staff hours", "Giờ nhân sự"),
      p("On-time (%)", "Đúng hạn (%)"),
      p("Requests", "Số yêu cầu"),
      p("Area carries request volume", "Diện tích mang số yêu cầu"),
    ],
    `def draw(last):
    volume = np.array([25,50,75,last])
    fig, ax = plt.subplots(figsize=(7,4),layout="constrained")
    ax.scatter([12, 18, 24, 32],[82,91,87,93],s=volume*4,facecolor="#56a89b",edgecolor="#17493f",alpha=.75)
    for size in [25,50,100]:
        ax.scatter([],[],s=size*4,facecolor="#56a89b",edgecolor="#17493f",label=str(size),alpha=.75)
    ax.legend(title=labels[2],frameon=False,loc="lower right")
    ax.set(xlim=(8,37),ylim=(77,97),xlabel=labels[0],ylabel=labels[1],title=labels[3])
    return fig,ax,volume`,
    ["100", "100", "50"],
    p(
      "Cut the last volume in half. Check the ratio of its plotted area to the second site's area. State whether either x or y should change.",
      "Giảm nửa khối lượng cuối. Kiểm tra tỷ số diện tích với điểm thứ hai. Nêu tọa độ x hay y có phải đổi không.",
    ),
    p(
      "The second and last areas now match because their volumes are both 50. Positions remain unchanged; volume was encoded only by area.",
      "Diện tích điểm hai và cuối bằng nhau vì cùng 50. Vị trí không đổi vì khối lượng chỉ mã hóa bằng diện tích.",
    ),
    "assert ax.collections[0].get_sizes()[1] == ax.collections[0].get_sizes()[-1] == 200",
  ),
  recipe(
    "hexbin",
    p(
      "Hexbin: reveal density in a crowd of points",
      "Ô lục giác: thấy mật độ khi điểm chồng nhiều",
    ),
    "overlapping-points",
    "2d-density-plot",
    p(
      "When many marks overlap, a hexbin plot groups observations in hexagonal cells and encodes cell count with color. Interpret a cell as joint frequency, not a single observation. Grid resolution and transformation of the color scale affect readability; retain a count legend and compare alternative grid sizes.",
      "Khi nhiều điểm chồng, hình lục giác gom quan sát vào ô và dùng màu biểu diễn số điểm trong ô. Ô là tần số đồng thời, không phải một quan sát. Độ phân giải lưới và phép đổi thang màu ảnh hưởng cách đọc; giữ chú giải số đếm và so vài mức lưới.",
    ),
    p(
      "A reproducible simulation generates two clouds of operations data. Compression makes their centers easier to find; it hides individual points within cells.",
      "Mô phỏng lặp được tạo hai đám điểm vận hành. Gộp ô giúp thấy vùng tập trung nhưng che từng điểm trong ô.",
    ),
    [
      p("Workload score", "Điểm tải"),
      p("Wait score", "Điểm chờ"),
      p("Observations per cell", "Quan sát mỗi ô"),
      p(
        "Count cells instead of overlapping points",
        "Đếm theo ô thay vì chồng điểm",
      ),
    ],
    `def draw(grid):
    rng = np.random.default_rng(57)
    x = np.r_[rng.normal(2, .55, 1200), rng.normal(5, .65, 800)]
    y = .6*x + rng.normal(0,.6,len(x))
    fig,ax=plt.subplots(figsize=(7,4),layout="constrained")
    mesh=ax.hexbin(x,y,gridsize=grid,mincnt=1,cmap="viridis")
    fig.colorbar(mesh,ax=ax,label=labels[2])
    ax.set(xlabel=labels[0],ylabel=labels[1],title=labels[3])
    return fig,ax,int(mesh.get_array().sum())`,
    ["20", "20", "35"],
    p(
      "Increase the grid size to 35. Compare the area occupied by the two clouds and confirm that the total count remains 2,000.",
      "Tăng kích thước lưới lên 35. So vùng của hai đám điểm và xác nhận tổng vẫn 2.000.",
    ),
    p(
      "Cells become finer and typically contain fewer points, but no observations are added. Cells still sum to 2,000.",
      "Ô nhỏ hơn thường chứa ít điểm hơn nhưng không có quan sát mới. Tổng các ô vẫn 2.000.",
    ),
    "assert order == 2000 and len(ax.collections[0].get_array()) > 35\nassert len(ax.collections[0].get_array()) == len(draw(35)[1].collections[0].get_array())",
  ),
  recipe(
    "intervals",
    p(
      "Point–interval chart: name what is uncertain",
      "Biểu đồ điểm và khoảng: nêu rõ đại lượng bất định",
    ),
    "visualizing-uncertainty",
    "error-bars",
    p(
      "A confidence interval for a mean describes uncertainty in an estimate under a repeated-sampling procedure and its assumptions. It is not a range expected to contain 95% of individual observations. Compare intervals on one axis, label the confidence level, and do not infer a significance test from whether two separate intervals touch.",
      "Khoảng tin cậy cho trung bình mô tả độ bất định của ước lượng theo thủ tục lấy mẫu lặp lại và các giả định của nó. Không phải khoảng chứa 95% quan sát cá thể. Dùng chung trục, ghi mức tin cậy và không suy kiểm định ý nghĩa chỉ từ việc hai khoảng có chạm nhau.",
    ),
    p(
      "The simulated samples use independent jobs and a t interval for each group mean. A smaller group can have a wider interval even if its individual range is smaller.",
      "Các mẫu mô phỏng dùng các công việc độc lập và khoảng t cho trung bình từng nhóm. Nhóm ít quan sát có thể có khoảng rộng hơn dù khoảng giá trị cá thể hẹp hơn.",
    ),
    [
      p("Desk", "Tại quầy"),
      p("Online", "Trực tuyến"),
      p(
        "Mean wait (min) · 95% t interval",
        "Chờ trung bình (phút) · khoảng t 95%",
      ),
      p(
        "Mean uncertainty is not the individual range",
        "Độ bất định trung bình khác miền cá thể",
      ),
    ],
    `def draw(extra):
    data=[np.r_[[5,7,8,9,10,11],extra],np.array([7,7,8,8,9,9,10,11,11,12,12,14])]
    mean=np.array([z.mean() for z in data])
    half=np.array([stats.t.ppf(.975,len(z)-1)*stats.sem(z) for z in data])
    fig,ax=plt.subplots(figsize=(7,3.6),layout="constrained")
    ax.errorbar(mean,[0,1],xerr=half,fmt="o",color="#21766e",capsize=5)
    ax.set(yticks=[0,1],yticklabels=[f"{name} (n={len(z)})" for name,z in zip(labels,data)],ylim=(-.6,1.6),xlabel=labels[2],title=labels[3])
    return fig,ax,(mean, half)`,
    ["[]", "[]", "[20]"],
    p(
      "Add a verified 20-minute desk wait and rerun. Compare its mean and half-width before and after; explain why one added observation need not narrow an interval.",
      "Thêm lượt tại quầy 20 phút đã xác minh rồi chạy lại. So trung bình và nửa độ rộng trước sau; giải thích vì sao thêm một quan sát chưa chắc làm khoảng hẹp.",
    ),
    p(
      "The desk mean rises from 8.33 to 10 minutes. The half-width grows because the added observation increases the sample spread enough to outweigh the larger n.",
      "Trung bình tại quầy tăng từ 8,33 lên 10 phút. Nửa độ rộng tăng vì độ phân tán tăng đủ mạnh để lấn át việc tăng n.",
    ),
    "assert np.isclose(order[0][0],10) and order[1][0] > draw([])[2][1][0]",
  ),
  recipe(
    "correlation-matrix",
    p(
      "Correlation heatmap: locate positive and negative relationships",
      "Ma trận tương quan: tìm quan hệ dương và âm",
    ),
    "visualizing-associations",
    "correlogram",
    p(
      "A correlation heatmap summarizes pairwise linear relationships, not causal links. Use a diverging scale centered at zero with fixed −1 and +1 endpoints. Inspect a scatterplot for outliers, nonlinearity or groups before explaining a large coefficient.",
      "Bản đồ nhiệt tương quan tóm tắt quan hệ tuyến tính theo cặp, không phải quan hệ nhân quả. Dùng thang màu phân kỳ cân tại 0 và cố định −1, +1. Xem đồ thị phân tán để tìm điểm bất thường, quan hệ cong hoặc nhóm trước khi giải thích hệ số lớn.",
    ),
    p(
      "The four variables are simulated from a common driver and noise. A large association is expected in some cells but does not identify a mechanism.",
      "Bốn biến được mô phỏng từ một tác nhân chung và nhiễu. Một vài ô có tương quan cao theo cách tạo dữ liệu nhưng chưa xác định được cơ chế.",
    ),
    [
      p("Volume", "Khối lượng"),
      p("Load", "Tải"),
      p("Slack", "Công suất dư"),
      p("Noise", "Nhiễu"),
      p(
        "Pearson correlations on a common scale",
        "Tương quan Pearson trên thang chung",
      ),
    ],
    `def draw(noise):
    rng=np.random.default_rng(71)
    x=rng.normal(size=60)
    frame=pd.DataFrame(dict(zip(labels[:4],[x, .9*x+rng.normal(0,noise,60), -.7*x+rng.normal(0,.4,60),rng.normal(size=60)])))
    corr=frame.corr()
    fig,ax=plt.subplots(figsize=(6,4.4),layout="constrained")
    sns.heatmap(corr,vmin=-1,vmax=1,center=0,cmap="vlag",annot=True,fmt=".2f",square=True,ax=ax)
    ax.set_title(labels[4])
    return fig,ax,corr.to_numpy()`,
    [".2", ".2", ".9"],
    p(
      "Increase noise in the load variable to 0.9. Compare its correlation with volume without changing the heatmap scale.",
      "Tăng nhiễu biến tải lên 0,9. So tương quan của tải với khối lượng mà không đổi thang màu.",
    ),
    p(
      "The volume–load correlation falls. Its diagonal remains one and the color limits stay fixed; weaker color is not a scale artifact.",
      "Tương quan khối lượng–tải giảm. Đường chéo vẫn bằng một và giới hạn màu không đổi; màu nhạt không phải do đổi thang.",
    ),
    "assert order[0,1] < draw(.2)[2][0,1] and ax.collections[0].get_clim() == (-1,1)\nnp.testing.assert_allclose(np.diag(order),1)",
  ),
];
