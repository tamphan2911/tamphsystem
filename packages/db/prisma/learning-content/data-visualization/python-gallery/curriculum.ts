import {
  dataVisualizationId,
  galleryPrefix,
  visualBook,
  visualMaterials,
} from "../model";
import { amounts } from "./amounts";
import { distributions } from "./distributions";
import { relationships } from "./relationships";
import { time } from "./time";
import { p, pythonCode, type Pair, type Recipe } from "./model";

const materials = visualMaterials + "/gallery-";
const chartRoot = "https://python-graph-gallery.com/";
export const vietnamUrbanSource =
  "https://data.worldbank.org/indicator/SP.URB.TOTL.IN.ZS?locations=VN";

export const galleryUnits = [
  {
    key: "amounts",
    title: p(
      "Python: amounts, ranking and scales",
      "Python: số lượng, xếp hạng và thang đo",
    ),
    overview: p(
      "Start with position and length: which group handled more work, which rate changed, and what does a change of scale do? Study Wilke Chapters 2–4 and 6 before using the examples. The same template of data, mark, scale and label underlies every recipe, from a sorted bar chart to a cash waterfall.",
      "Bắt đầu với vị trí và độ dài: nhóm nào xử lý nhiều hơn, tỷ lệ nào đổi, và đổi thang có tác động gì? Đọc chương 2–4 và 6 của Wilke trước khi làm. Từ cột xếp hạng đến thác nước dòng tiền, mỗi bài đều có dữ liệu, dấu biểu diễn, thang và nhãn.",
    ),
    recipes: amounts,
  },
  {
    key: "distributions",
    title: p(
      "Python: distributions, density and violins",
      "Python: phân bố, mật độ và biểu đồ violin",
    ),
    overview: p(
      "Follow Wilke Chapters 7–9 in order: first bin and smooth a single variable, then read exact threshold shares and matching quantiles, and finally compare several distributions. The same two simulated wait samples recur so changes in the view are not mistaken for changes in the data.",
      "Đi theo chương 7–9 của Wilke: trước hết chia khoảng và làm trơn một biến; sau đó đọc tỷ lệ đúng tại ngưỡng và so phân vị; cuối cùng so nhiều phân bố. Dùng lại hai mẫu chờ mô phỏng để phân biệt đổi góc nhìn với đổi dữ liệu.",
    ),
    recipes: [
      distributions[0]!,
      distributions[5]!,
      ...distributions.slice(1, 5),
    ],
  },
  {
    key: "relationships",
    title: p(
      "Python: composition, relationships and uncertainty",
      "Python: cơ cấu, mối liên hệ và độ bất định",
    ),
    overview: p(
      "Review Wilke Chapters 10–12 for proportions and association, then Chapter 16 for uncertainty and Chapter 18 for overlapping marks. Start with a declared denominator or observation unit, read paired evidence, and choose whether position, symbol area, density or an interval should carry the comparison.",
      "Ôn chương 10–12 của Wilke về tỷ trọng và mối liên hệ, rồi chương 16 về bất định và chương 18 về dấu chồng nhau. Bắt đầu từ mẫu số hoặc đơn vị quan sát rõ ràng, đọc bằng chứng theo cặp và chọn vị trí, diện tích ký hiệu, mật độ hay khoảng để thể hiện phép so.",
    ),
    recipes: [
      relationships[0]!,
      relationships[1]!,
      relationships[2]!,
      relationships[5]!,
      relationships[4]!,
      relationships[3]!,
    ],
  },
  {
    key: "time",
    title: p(
      "Python: time series and reporting",
      "Python: chuỗi thời gian và trình bày báo cáo",
    ),
    overview: p(
      "Apply Wilke Chapters 13–14 and 21–23. Draw measurements on a genuine calendar, preserve gaps, and use aligned panels before smoothing or rebasing. Finish with two applied examples: a sourced Vietnam indicator and a simulated candlestick view for which the four input values can be reconciled.",
      "Vận dụng chương 13–14 và 21–23 của Wilke. Vẽ trên lịch đúng, giữ khoảng trống và căn các ô trước khi làm trơn hoặc đổi gốc. Kết thúc với chỉ tiêu Việt Nam có nguồn và ví dụ nến mô phỏng có thể kiểm tra bốn giá trị đầu vào.",
    ),
    recipes: time,
  },
];

export const galleryRecipes = galleryUnits.flatMap(({ recipes }) => recipes);
export const galleryEntry = galleryPrefix + "amounts-index";
const sessionUrl = (id: string) =>
  "/courses/" + dataVisualizationId + "/sessions/" + id;
const join = (...parts: (string | undefined)[]) =>
  parts.filter(Boolean).join("\n\n");
const link = (label: Pair, href: string, lang: 0 | 1) =>
  "[" + label[lang] + "](" + href + ")";
export const chartImage = (key: string, lang: 0 | 1) =>
  materials + key + "-" + (lang ? "vi" : "en") + ".webp";
export const notebook = (key: string, lang: 0 | 1, solution: boolean) =>
  materials +
  key +
  "-" +
  (solution ? "solution" : "starter") +
  "-" +
  (lang ? "vi" : "en") +
  ".ipynb";
const heading = (en: string, vi: string, lang: 0 | 1) =>
  "## " + p(en, vi)[lang];

const apiNames: Record<string, [string, Pair]> = {
  "ranked-bars": [
    "Axes.barh",
    p(
      "Bar length starts at zero; the order comes from sorting the data before plotting.",
      "Cột bắt đầu từ 0; thứ tự cột phụ thuộc vào cách sắp xếp dữ liệu trước khi vẽ.",
    ),
  ],
  violin: [
    "seaborn.violinplot",
    p(
      "Cut, bandwidth, normalization, and the observation overlay are separate choices.",
      "Bạn chọn riêng giới hạn đường mật độ, độ trơn, cách chuẩn hóa bề rộng và lớp điểm quan sát.",
    ),
  ],
  bubble: [
    "Axes.scatter",
    p(
      "The s argument specifies the marker area in square points.",
      "Đối số `s` quy định diện tích của dấu, tính bằng điểm vuông.",
    ),
  ],
  intervals: [
    "Axes.errorbar",
    p(
      "The notebook computes the endpoints first; the plotting function only draws them.",
      "Notebook tính hai đầu mút trước; hàm vẽ chỉ thể hiện chúng trên hình.",
    ),
  ],
};

export function galleryReference(item: Recipe) {
  if (item.key === "intervals")
    return "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.errorbar.html";
  if (item.key === "proportion-stack") return chartRoot + "barplot/";
  if (item.key === "bubble") return chartRoot + "bubble-plot/";
  return chartRoot + item.gallery + "/";
}

export const setupCommand =
  'conda create -n learn-dataviz -c conda-forge python=3.12 notebook "matplotlib>=3.10,<4" "seaborn>=0.13.2,<0.14" numpy scipy pandas';
const codeFence = (s: string, tag = "python") =>
  "```" + tag + "\n" + s + "\n```";

export function galleryIntro(unit: (typeof galleryUnits)[number], lang: 0 | 1) {
  const first = unit.key === galleryUnits[0]!.key;
  return join(
    heading("What you will build", "Bạn sẽ vẽ gì", lang),
    unit.overview[lang],
    first
      ? join(
          heading("Set up Jupyter Notebook", "Chuẩn bị Jupyter Notebook", lang),
          p(
            "In Anaconda Navigator, open a terminal for your environment or start Anaconda Prompt. Run these commands once to create a separate environment and launch Jupyter Notebook. Open the downloaded notebook from the Jupyter file browser. If asked to select a kernel, choose Python 3 in the environment you just launched. All recipe data are embedded; once the packages are installed the notebooks do not need an internet connection.",
            "Trong Anaconda Navigator, mở terminal của môi trường hoặc mở Anaconda Prompt. Chạy các lệnh sau để tạo môi trường riêng rồi mở Jupyter Notebook. Mở notebook đã tải trong trình duyệt tệp của Jupyter. Nếu được hỏi kernel, chọn Python 3 của môi trường vừa chạy. Dữ liệu từng bài đã có sẵn, nên cài xong thư viện thì notebook không cần mạng.",
          )[lang],
          codeFence(
            [
              setupCommand,
              "conda activate learn-dataviz",
              "jupyter notebook",
            ].join("\n"),
            "text",
          ),
          p(
            "In each recipe, run the complete example first. Then change the marked line in the exercise cell, rerun it and check the result. Existing course workshops, exams and the graded project are separate from these optional examples.",
            "Trong mỗi bài, chạy ví dụ hoàn chỉnh trước. Sau đó sửa dòng được đánh dấu trong ô bài tập, chạy lại và đối chiếu. Các buổi thực hành chính, bài thi và dự án tính điểm vẫn tách biệt với nhóm bài tự chọn này.",
          )[lang],
        )
      : link(
          p(
            "Jupyter setup and first recipes",
            "Cài Jupyter và các bài đầu tiên",
          ),
          sessionUrl(galleryEntry),
          lang,
        ),
    heading("Browse by chart", "Chọn bài theo loại biểu đồ", lang),
    unit.recipes
      .map(
        (item) =>
          "- " +
          link(
            item.title,
            sessionUrl(galleryPrefix + unit.key + "-" + item.key),
            lang,
          ),
      )
      .join("\n"),
    heading("References", "Tài liệu tham khảo", lang),
    link(
      p(
        "Wilke's directory of visualizations",
        "Danh mục biểu đồ của Wilke (tiếng Anh)",
      ),
      visualBook.url + "directory-of-visualizations.html",
      lang,
    ) +
      " · " +
      link(
        p("Python Graph Gallery", "Python Graph Gallery (tiếng Anh)"),
        chartRoot,
        lang,
      ),
  );
}

export function recipeBody(item: Recipe, lang: 0 | 1) {
  const api = apiNames[item.key];
  return join(
    heading("When to use this chart", "Khi nào nên dùng biểu đồ này", lang),
    item.theory[lang],
    heading("Worked example", "Ví dụ có hướng dẫn", lang),
    item.read[lang],
    "![" + item.title[lang] + "](" + chartImage(item.key, lang) + ")",
    item.key === "rebased-vietnam"
      ? link(
          p("Source: World Bank WDI", "Nguồn: World Bank WDI"),
          vietnamUrbanSource,
          lang,
        )
      : undefined,
    heading("Run it in Python", "Vẽ bằng Python", lang),
    p(
      "The data and labels come first. The function builds the chart from the supplied input and returns the figure, its axes and a value to verify. This complete example can be run in one notebook cell.",
      "Dữ liệu và nhãn được chuẩn bị trước. Hàm nhận đầu vào, tạo hình và trả về hình, trục cùng giá trị để đối chiếu. Có thể chạy trọn ví dụ trong một ô notebook.",
    )[lang],
    api ? "`" + api[0] + "`: " + api[1][lang] : undefined,
    codeFence(
      pythonCode(item, lang) +
        "\n\nfig, ax, result = draw(" +
        item.params[0] +
        ")\nplt.show()",
    ),
    heading("Try a variation", "Tự vẽ một biến thể", lang),
    item.task[lang],
    link(
      p("Download the Jupyter starter", "Tải notebook khởi đầu"),
      notebook(item.key, lang, false),
      lang,
    ),
    "::reading-answer\n\n" +
      item.answer[lang] +
      "\n\n" +
      link(
        p("Download the worked notebook", "Tải notebook lời giải"),
        notebook(item.key, lang, true),
        lang,
      ) +
      "\n\n::end-reading-answer",
    heading("Read further", "Đọc thêm", lang),
    link(
      p("Wilke: theory for this chart", "Wilke: cơ sở của biểu đồ (tiếng Anh)"),
      visualBook.url + item.chapter + ".html",
      lang,
    ) +
      " · " +
      link(
        item.key === "intervals"
          ? p("Matplotlib error bars", "Thanh sai số Matplotlib (tiếng Anh)")
          : p(
              "Python Graph Gallery examples",
              "Ví dụ từ Python Graph Gallery (tiếng Anh)",
            ),
        galleryReference(item),
        lang,
      ),
  );
}
