export const taxCourseId = "taxation-in-vietnam";
export const taxReviewDate = "2026-12-14";
export const taxBook = {
  author: "Lê Quang Cường, Nguyễn Kim Quyến",
  title: "Giáo trình Thuế 1",
  edition: [
    "2023 edition · Nhà xuất bản Kinh tế TP.HCM",
    "Ấn bản 2023 · Nhà xuất bản Kinh tế TP.HCM",
  ] as const,
  url: "https://shop.ueh.edu.vn/ueh-book/san-pham/giao-trinh-thue-1/",
  listingLabel: [
    "View UEH listing (Vietnamese)",
    "Xem thông tin sách tại UEH",
  ] as const,
  accessNote: [
    "Main textbook. A full PDF is not provided; the course notes can be downloaded below.",
    "Giáo trình chính. Không có PDF toàn văn tại đây; có thể tải tài liệu của khóa học ở bên dưới.",
  ] as const,
};
export const taxDigitalLibrary =
  "https://lib.qnu.edu.vn/TraCuuTaiLieuSo2XemChiTiet.aspx?id=78656";

export const p = (en: string, vi: string) => [en, vi] as const;
export type Text = ReturnType<typeof p>;
export type Locale = 0 | 1;

const official = (number: string, docId: number, topic: Text) => ({
  number,
  topic,
  url: `https://vanban.chinhphu.vn/?docid=${docId}&pageid=27160`,
});
export const taxSources = {
  administration: official(
    "108/2025/QH15",
    216541,
    p("Tax administration law", "Luật Quản lý thuế"),
  ),
  administrationConsolidated: official(
    "162/2026/VBHN-LQ-VPQH",
    219878,
    p("Consolidated tax administration law", "Luật Quản lý thuế hợp nhất"),
  ),
  filing: official(
    "252/2026/NĐ-CP",
    218690,
    p("Administrative procedures and filing", "Hướng dẫn thủ tục và kê khai"),
  ),
  invoice: official(
    "254/2026/NĐ-CP",
    218689,
    p("Electronic invoices and documents", "Hóa đơn, chứng từ điện tử"),
  ),
  invoiceCircular: official(
    "91/2026/TT-BTC",
    219006,
    p("Implementation of e-invoicing", "Hướng dẫn hóa đơn điện tử"),
  ),
  licenceFee: official(
    "198/2025/QH15",
    213695,
    p(
      "Private-sector support; end of the business licence fee",
      "Phát triển kinh tế tư nhân; chấm dứt thu lệ phí môn bài",
    ),
  ),
  licenceDebt: official(
    "63/2026/QH16",
    220517,
    p(
      "Treatment of outstanding business licence fee and late charges",
      "Xử lý nợ lệ phí môn bài và tiền chậm nộp",
    ),
  ),
  customs: official(
    "96/VBHN-VPQH",
    217395,
    p(
      "Consolidated export and import duties law",
      "Luật Thuế xuất khẩu, thuế nhập khẩu hợp nhất",
    ),
  ),
  customsFiling: official(
    "86/2026/TT-BTC",
    218821,
    p(
      "Tax administration for imported and exported goods",
      "Quản lý thuế đối với hàng hóa xuất khẩu, nhập khẩu",
    ),
  ),
  excise: official(
    "111/VBHN-VPQH",
    218214,
    p(
      "Consolidated special consumption tax law",
      "Luật Thuế tiêu thụ đặc biệt hợp nhất",
    ),
  ),
  exciseDecree: official(
    "360/2025/NĐ-CP",
    216390,
    p(
      "Special consumption tax calculation",
      "Hướng dẫn tính thuế tiêu thụ đặc biệt",
    ),
  ),
  exciseCircular: official(
    "136/2026/TT-BTC",
    219478,
    p(
      "Amendment to the excise implementation circular",
      "Sửa đổi thông tư hướng dẫn thuế tiêu thụ đặc biệt",
    ),
  ),
  vat: official(
    "48/2024/QH15",
    212476,
    p("VAT law", "Luật Thuế giá trị gia tăng"),
  ),
  vatConsolidated: {
    number: "114/VBHN-VPQH",
    topic: p(
      "Consolidated VAT law (20 May 2026)",
      "Luật Thuế giá trị gia tăng hợp nhất (20/05/2026)",
    ),
    url: "https://congbao.chinhphu.vn/van-ban/van-ban-hop-nhat-so-114-vbhn-vpqh-469597.htm",
  },
  vatAmendment: official(
    "149/2025/QH15",
    216588,
    p("Amendment to VAT law", "Luật sửa đổi Luật Thuế giá trị gia tăng"),
  ),
  vatDecrees: official(
    "67/2026/VBHN-NĐ-BTC",
    220406,
    p(
      "Consolidated VAT implementation decrees",
      "Nghị định hướng dẫn thuế GTGT hợp nhất",
    ),
  ),
  vatAppendix: official(
    "421/2026/NĐ-CP",
    220382,
    p(
      "Replacement of Appendix II to Decree 181/2025",
      "Thay thế Phụ lục II của Nghị định 181/2025",
    ),
  ),
  vatRelief: official(
    "204/2025/QH15",
    214209,
    p("Temporary VAT reduction", "Giảm thuế GTGT có thời hạn"),
  ),
  vatReliefDecree: official(
    "174/2025/NĐ-CP",
    214310,
    p(
      "Eligible and excluded supplies for VAT relief",
      "Hàng hóa, dịch vụ được giảm và không được giảm thuế GTGT",
    ),
  ),
  cit: official(
    "113/VBHN-VPQH",
    218265,
    p(
      "Consolidated corporate income tax law",
      "Luật Thuế thu nhập doanh nghiệp hợp nhất",
    ),
  ),
  citDecree: official(
    "320/2025/NĐ-CP",
    216219,
    p(
      "Corporate income tax implementation",
      "Hướng dẫn thuế thu nhập doanh nghiệp",
    ),
  ),
  citCircular: official(
    "20/2026/TT-BTC",
    217191,
    p(
      "Detailed corporate income tax rules",
      "Quy định chi tiết về thuế thu nhập doanh nghiệp",
    ),
  ),
  smallBusiness: official(
    "141/2026/NĐ-CP",
    217960,
    p(
      "Amendments for business households and companies",
      "Sửa đổi chính sách đối với hộ, cá nhân kinh doanh và doanh nghiệp",
    ),
  ),
  incomeRelief: official(
    "43/2026/QH16",
    219330,
    p(
      "Targeted income-tax relief",
      "Chính sách giảm thuế thu nhập có điều kiện",
    ),
  ),
  incomeReliefDecree: official(
    "398/2026/NĐ-CP",
    220138,
    p(
      "Conditions for targeted income-tax relief",
      "Hướng dẫn điều kiện giảm thuế thu nhập",
    ),
  ),
  pit: official(
    "112/VBHN-VPQH",
    218215,
    p(
      "Consolidated personal income tax law",
      "Luật Thuế thu nhập cá nhân hợp nhất",
    ),
  ),
  pitDecree: official(
    "253/2026/NĐ-CP",
    218684,
    p("Personal income tax implementation", "Hướng dẫn thuế thu nhập cá nhân"),
  ),
  pitCircular: official(
    "87/2026/TT-BTC",
    218772,
    p(
      "Detailed personal income tax rules",
      "Quy định chi tiết về thuế thu nhập cá nhân",
    ),
  ),
  deductions: official(
    "110/2025/UBTVQH15",
    215927,
    p(
      "Family deductions for the 2026 tax period",
      "Giảm trừ gia cảnh từ kỳ tính thuế năm 2026",
    ),
  ),
  amendment2026: official(
    "09/2026/QH16",
    218095,
    p(
      "2026 amendments covering four taxes",
      "Luật sửa đổi bốn luật thuế năm 2026",
    ),
  ),
  amendment2027: {
    number: "33/2026/QH16",
    topic: p(
      "Enacted changes starting in 2027 (government briefing)",
      "Luật sửa đổi áp dụng từ 2027 (công bố của Chính phủ)",
    ),
    url: "https://xaydungchinhsach.chinhphu.vn/cong-bo-lenh-cua-chu-tich-nuoc-ve-10-luat-linh-vuc-kinh-te-tai-chinh-dau-tu-119261212055150687.htm",
  },
};

export type SourceKey = keyof typeof taxSources;
export const taxNote = (unit: string, lang: Locale) =>
  `/course-materials/further-reading/vn-tax-${unit}-${lang ? "vi" : "en"}.pdf`;

export const taxReadingGroups = [
  {
    id: "tax-library",
    title: p("Textbook access", "Tra cứu giáo trình"),
    items: [
      {
        label: p(
          "Quy Nhơn University digital library (sign-in and access request)",
          "Thư viện số Đại học Quy Nhơn (đăng nhập và yêu cầu quyền xem)",
        ),
        source: taxDigitalLibrary,
      },
    ],
  },
  {
    id: "tax-original-notes",
    title: p("Downloadable course notes", "Tài liệu khóa học tải về"),
    items: (
      [
        [
          "foundations",
          p(
            "Tax foundations and legal sources",
            "Nguyên lý thuế và cách đọc văn bản",
          ),
        ],
        [
          "customs",
          p("Import and export duties", "Thuế xuất khẩu, thuế nhập khẩu"),
        ],
        ["excise", p("Special consumption tax", "Thuế tiêu thụ đặc biệt")],
        ["vat", p("Value-added tax", "Thuế giá trị gia tăng")],
        ["cit", p("Corporate income tax", "Thuế thu nhập doanh nghiệp")],
        ["pit", p("Personal income tax", "Thuế thu nhập cá nhân")],
        [
          "other-taxes",
          p(
            "Environmental, resource and land-use taxes",
            "Thuế bảo vệ môi trường, tài nguyên và sử dụng đất",
          ),
        ],
        [
          "administration",
          p("E-invoices and administration", "Hóa đơn điện tử và quản lý thuế"),
        ],
        [
          "reconciliation",
          p("Integrated reconciliation", "Đối chiếu nghĩa vụ thuế tổng hợp"),
        ],
      ] as const
    ).map(([key, label]) => ({
      label,
      pdf: p(taxNote(key, 0), taxNote(key, 1)),
    })),
  },
  {
    id: "tax-official",
    title: p(
      "Official legal texts (in Vietnamese)",
      "Văn bản pháp luật chính thức",
    ),
    items: (
      [
        "administrationConsolidated",
        "customs",
        "excise",
        "vatConsolidated",
        "amendment2026",
        "vatDecrees",
        "vatReliefDecree",
        "cit",
        "pit",
        "invoice",
        "amendment2027",
      ] as const
    ).map((key) => {
      const { number, topic, url } = taxSources[key];
      return {
        label: p(`${topic[0]} · ${number}`, `${topic[1]} · ${number}`),
        source: url,
      };
    }),
  },
];
