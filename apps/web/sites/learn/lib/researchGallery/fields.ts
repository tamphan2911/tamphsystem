export type LocalText = readonly [en: string, vi: string];
export const bi = (en: string, vi: string): LocalText => [en, vi];

export const researchFields = {
  "finance-banking": {
    title: bi("Finance & Banking", "Tài chính & Ngân hàng"),
    description: bi(
      "Bank balance sheets, access to credit, stock returns and financial risk.",
      "Bảng cân đối ngân hàng, tiếp cận tín dụng, tỷ suất sinh lợi cổ phiếu và rủi ro tài chính.",
    ),
  },
  fintech: {
    title: bi("FinTech", "Công nghệ tài chính"),
    description: bi(
      "Applied thesis proposals that use machine learning and real data to answer finance and banking questions.",
      "Đề tài khóa luận dùng học máy và dữ liệu thật để giải quyết câu hỏi tài chính, ngân hàng.",
    ),
  },
  business: {
    title: bi("Business", "Kinh doanh"),
    description: bi(
      "Firm productivity, export strategy and the business environment.",
      "Năng suất doanh nghiệp, chiến lược xuất khẩu và môi trường kinh doanh.",
    ),
  },
  economics: {
    title: bi("Economics", "Kinh tế học"),
    description: bi(
      "Trade, labor markets, agricultural prices and economic policy.",
      "Thương mại, thị trường lao động, giá nông sản và chính sách kinh tế.",
    ),
  },
} as const;

export type ResearchField = keyof typeof researchFields;
export const fieldIds = Object.keys(researchFields) as ResearchField[];
export function isResearchField(value: string): value is ResearchField {
  return Object.hasOwn(researchFields, value);
}
