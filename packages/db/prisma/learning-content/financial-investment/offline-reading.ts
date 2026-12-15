import manifest from "./offline-readings.json";
import { p } from "../textbook-path/model";
import {
  investmentBondCurrencyId,
  investmentDiversificationId,
  investmentFactorsId,
  investmentGovernanceId,
  investmentPerformanceId,
  investmentPolicyId,
  investmentRebalancingId,
  investmentReturnsId,
} from "./textbook";

type Excerpt = keyof typeof manifest.readings;
const root = "/course-materials/further-reading";
export const offlineInvestmentBook = {
  title: "Total Portfolio Management",
  author: manifest.author,
  url: manifest.pdf,
  directPdf: true as const,
  edition: p("1st ed. (© 2027)", "Ấn bản 1 (© 2027)"),
};

export function offlineInvestmentReading(key: Excerpt) {
  const [first, last, en, vi] = manifest.readings[key];
  const range = first === last ? String(first) : first + "–" + last;
  return {
    label: p(en + " (pp. " + range + ")", vi + " (tr. " + range + ")"),
    href: root + "/investment-elkamhi-" + key + ".pdf",
    source: manifest.source,
  };
}

export const offlineInvestmentUnits = [
  {
    id: investmentPolicyId,
    title: p("Mandate and constraints", "Nhiệm vụ và ràng buộc"),
    read: ["purpose"],
    look: p(
      "Find the difference between the fund's objective, investment beliefs and guardrails.",
      "Phân biệt mục tiêu của quỹ, quan điểm đầu tư và các giới hạn phải tuân thủ.",
    ),
    concepts: {
      mandate: "purpose",
      objectives: "purpose",
      constraints: "purpose",
      benchmark: "benchmark",
      governance: "purpose",
    },
  },
  {
    id: investmentReturnsId,
    title: p(
      "Returns, capital market assumptions and utility",
      "Tỷ suất, giả định thị trường vốn và hàm hữu dụng",
    ),
    read: ["assumptions", "utility"],
    look: p(
      "Note why an estimated average is not the return assumption itself; then read how risk aversion changes the allocation.",
      "Xem vì sao số trung bình quá khứ chưa phải kỳ vọng tương lai, rồi đọc mức ngại rủi ro làm thay đổi cách phân bổ ra sao.",
    ),
    concepts: {
      "holding-return": "assumptions",
      "compound-return": null,
      distribution: "assumptions",
      "capital-allocation": "frontier",
      "risk-aversion": "utility",
    },
  },
  {
    id: investmentDiversificationId,
    title: p(
      "Covariance, efficient portfolios and model risk",
      "Hiệp phương sai, danh mục hiệu quả và rủi ro mô hình",
    ),
    read: ["frontier", "robustness"],
    look: p(
      "Distinguish the lowest-variance portfolio from the portfolio with the highest Sharpe ratio.",
      "Phân biệt danh mục có phương sai thấp nhất với danh mục có Sharpe cao nhất.",
    ),
    concepts: {
      "shared-risk": "frontier",
      covariance: "frontier",
      "feasible-mixes": "frontier",
      "efficient-frontier": "frontier",
      "assumption-stress": "robustness",
    },
  },
  {
    id: investmentFactorsId,
    title: p(
      "Market beta, factor exposures and active risk",
      "Beta thị trường, độ nhạy nhân tố và rủi ro chủ động",
    ),
    read: ["capm", "factors"],
    look: p(
      "Decide which equations describe an expected return and which estimate a historical exposure.",
      "Xác định phương trình nào nói về tỷ suất kỳ vọng và phương trình nào ước lượng độ nhạy trong quá khứ.",
    ),
    concepts: {
      "single-index-model": "capm",
      "capm-and-pricing": "capm",
      "factor-loadings": "factors",
      "tracking-error": "attribution",
      "appraising-alpha": "capm",
    },
  },
  {
    id: investmentBondCurrencyId,
    title: p("Bond and currency exposures", "Rủi ro trái phiếu và tỷ giá"),
    read: ["duration", "currency"],
    look: p(
      "Contrast a change in discount rates with a change in the exchange rate used to report wealth.",
      "Phân biệt tác động của lãi suất chiết khấu và tác động của tỷ giá dùng để quy đổi tài sản.",
    ),
    concepts: {
      "portfolio-duration": "duration",
      "key-rate-exposure": "duration",
      "spread-liquidity": "duration",
      "liability-matching": null,
      "currency-translation": "currency",
      "currency-forward": "currency",
    },
  },
  {
    id: investmentRebalancingId,
    title: p(
      "Drift, bands and execution",
      "Lệch tỷ trọng, ngưỡng và thực hiện giao dịch",
    ),
    read: ["rebalancing"],
    look: p(
      "Compare when a calendar rule trades with when a tolerance band trades.",
      "So sánh thời điểm giao dịch theo lịch với thời điểm tỷ trọng vượt ngưỡng.",
    ),
    concepts: {
      "policy-and-drift": "rebalancing",
      "bands-and-resets": "rebalancing",
      "cash-flows": "rebalancing",
      "net-trades-and-turnover": null,
      "execution-shortfall": null,
    },
  },
  {
    id: investmentPerformanceId,
    title: p(
      "Benchmarks, attribution and appraisal",
      "Chuẩn so sánh, nguồn chênh lệch và đánh giá kết quả",
    ),
    read: ["attribution", "benchmark"],
    look: p(
      "Separate measuring return, tracing its sources and judging whether the outcome compensates for risk.",
      "Tách ba việc: đo tỷ suất, tìm nguồn tạo tỷ suất và đánh giá kết quả có tương xứng với rủi ro không.",
    ),
    concepts: {
      "measuring-returns-with-flows": null,
      "benchmarks-and-net-returns": "benchmark",
      "return-contribution": "attribution",
      "brinson-fachler": "attribution",
      "risk-adjusted-appraisal": "attribution",
    },
  },
  {
    id: investmentGovernanceId,
    title: p(
      "Monitoring, liquidity and accountability",
      "Giám sát, thanh khoản và trách nhiệm giải trình",
    ),
    read: ["governance", "liquidity", "risk"],
    look: p(
      "Identify who owns the decision and what evidence should trigger escalation without moving the benchmark.",
      "Xác định ai chịu trách nhiệm và bằng chứng nào buộc phải báo cáo mà không được đổi chuẩn hồi tố.",
    ),
    concepts: {
      "monitoring-and-escalation": "governance",
      "policy-changes-and-exceptions": "governance",
      "liquidity-by-cutoff": "liquidity",
      "model-and-data-risk": "risk",
      "conflicts-and-decision-record": "governance",
    },
  },
] as const;

const section = (en: string, vi: string, body: string, lang: 0 | 1) =>
  "## " + (lang ? vi : en) + "\n\n" + body;

function excerpts(keys: readonly Excerpt[], lang: 0 | 1) {
  return keys
    .map((key) => {
      const { href, label } = offlineInvestmentReading(key);
      return (
        "- [" +
        label[lang] +
        "](" +
        href +
        ") " +
        (lang ? "(PDF tiếng Anh)" : "(English PDF)")
      );
    })
    .join("\n");
}

export function investmentOfflineBody(
  moduleId: string,
  sessionId: string,
  body: string,
  lang: 0 | 1,
) {
  const unit = offlineInvestmentUnits.find(({ id }) => id === moduleId);
  if (!unit) return body;
  const prefix = moduleId + "-";
  if (!sessionId.startsWith(prefix)) return body;
  const slug = sessionId.slice(prefix.length);
  const about = section(
    "Read offline",
    "Tải phần đọc về máy",
    excerpts(unit.read, lang) + "\n\n" + unit.look[lang],
    lang,
  );
  if (slug === "introduction") {
    const previous = body
      .replace(
        /^\*\*(?:Textbook sequence|Mạch giáo trình):\*\* Bodie[^\r\n]*(?:\r?\n)*/m,
        "",
      )
      .replace(
        /^## (?:Read before the workshop|Bài đọc trước buổi thực hành)\r?\n\r?\n([^\r\n]*\/further-reading\/study-financial-investment-[^\r\n]*)[\r\n]*/m,
        "",
      )
      .replace(
        "Chương 2 coi phần tài sản rủi ro",
        "Phần Lợi suất, rủi ro và phân bổ vốn coi phần tài sản rủi ro",
      )
      .replace(
        "Vận dụng chính sách ở Chương 1, đồng thời phân biệt vấn đề thực hiện lệnh và báo cáo ở Chương 6–7.",
        "Vận dụng phần Chính sách danh mục, đồng thời phân biệt nội dung đã học về thực hiện lệnh và báo cáo ở các phần Tái cân bằng và Phân tích kết quả.",
      );
    return [about, previous.trim()].join("\n\n");
  }
  const key = /^textbook-([a-z-]+)-v1$/.exec(slug)?.[1];
  if (!key) return body;
  const concepts: Readonly<Record<string, Excerpt | null>> = unit.concepts;
  if (!Object.hasOwn(concepts, key) && key !== "chapter-practice") return body;
  const pieces = body.split(/(?=^## )/m);
  const result = pieces.flatMap((part) => {
    if (
      /^## (Assigned reading|Tài liệu đọc|Read in the textbook|Đọc trong giáo trình|Open companion reading|Tài liệu đọc bổ sung miễn phí)\r?\n/.test(
        part,
      )
    ) {
      const assignment = concepts[key];
      if (!assignment) {
        if (key === "chapter-practice" || !/https:\/\/(?:www\.)?(?:cfainstitute\.org|openstax\.org|openlibrary\.org|ocw\.mit\.edu)\//.test(part)) return [part];
        return [section("Original course extension", "Nội dung bổ sung do khóa học biên soạn", lang
          ? "Phần này dùng phần giải thích và bài tập ngay trong bài. Không có trích đoạn giáo trình tương ứng trực tiếp cần tải."
          : "Use the explanation and practice in this lesson. No separate textbook excerpt is required for this extension.", lang) + "\n\n"];
      }
      if (
        /^## (Open companion reading|Tài liệu đọc bổ sung miễn phí)/.test(part)
      )
        return [];
      const focus = part
        .split(/\r?\n/)
        .find((line) => /^\[[^\]]+\]\(https?:\/\/[^)]+\)\.?\s+\S/.test(line))
        ?.replace(
          /^\[[^\]]+\]\(https?:\/\/[^)]+\)(?: \(tiếng Anh\))?\.?\s+/,
          "",
        );
      return [
        section(
          "Textbook excerpt",
          "Trích đoạn giáo trình",
          excerpts([assignment], lang) + (focus ? "\n\n" + focus : ""),
          lang,
        ) + "\n\n",
      ];
    }
    if (
      key === "chapter-practice" &&
      /^## (?:Further practice and review|Bài tập và tài liệu ôn thêm|Bài tập và ôn thêm|Tài liệu và bài tập ôn thêm)\r?\n/.test(
        part,
      )
    ) {
      return [
        about +
          "\n\n" +
          (lang
            ? "Dùng các trích đoạn trên để đối chiếu khái niệm khi xem lại lời giải. Bài tập trong khóa có đủ dữ liệu; không phải mua một giáo trình khác."
            : "Use these excerpts to verify the concepts when you review the solutions. The exercises in this course are self-contained; no second textbook is required."),
      ];
    }
    return [part];
  });
  return result.join("").trim();
}
