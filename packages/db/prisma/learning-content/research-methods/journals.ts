import type { Section } from "./types";

export const journalSources = {
  scopus: "https://www.elsevier.com/products/scopus/content",
  citescore:
    "https://service.elsevier.com/app/answers/detail/a_id/14880/supporthub/scopus/",
  masterList: "https://mjl.clarivate.com/scope-notes",
  jcr: "https://supportcenter.clarivate.com/s/article/Journal-Citation-Reports-Quartile-rankings-and-other-metrics?language=en_US",
  council:
    "https://hdgsnn.gov.vn/tin-tuc/quyet-dinh-so-26-qd-hdgsnn-phe-duyet-danh-muc-tap-chi-khoa-hoc-duoc-tinh-diem-nam-2025_816",
  standards:
    "https://viensuhoc.vass.gov.vn/tap-chi-nghien-cuu-lich-su/tap-chi-nghien-cuu-lich-su-dat-tieu-chuan-khoa-hoc-viet-nam-nam-2026-566332",
  uel: "https://ebl.vnuhcmjournal.com.vn/index.php/ebl/about",
  uelRename:
    "https://ebl.vnuhcmjournal.com.vn/index.php/ebl/announcement/view/15",
  jabes: "https://www.emeraldgrouppublishing.com/journal/jabes",
  jed: "https://neu.edu.vn/en/journal-of-economics-and-development-30-years-of-continuous-innovation-and-international-integration/",
  jedVi: "https://js.ktpt.edu.vn/index.php/jed",
  ajeb: "https://ajeb.edu.vn/AJEB_E/development-history",
  abdc: "https://abdc.edu.au/abdc-journal-quality-list/",
  check: "https://thinkchecksubmit.org/journals/",
} as const;
const j = journalSources;

export const journals = {
  key: "journals",
  title: [
    "Journals, publishers, indexing, and rank",
    "Tạp chí, nhà xuất bản, chỉ mục và xếp hạng",
  ],
  lessons: [
    [
      "identity",
      [
        "Identify the article, journal, publisher, and host",
        "Xác định bài báo, tạp chí, nhà xuất bản và nền tảng",
      ],
      [
        "An article is one work. A journal is the continuing publication with an editorial scope and an ISSN for an edition. A university or society may own it while a publisher manufactures and distributes it. A platform hosts or handles submissions. An indexing service records metadata and citations. These are separate roles even when one organization serves several.",
        "Bài báo là một công trình. Tạp chí là ấn phẩm liên tục có phạm vi biên tập và ISSN cho phiên bản. Đại học hoặc hội có thể sở hữu, còn nhà xuất bản sản xuất và phát hành. Nền tảng lưu trữ hoặc nhận bài. Dịch vụ chỉ mục ghi siêu dữ liệu và trích dẫn. Đây là vai trò riêng dù một tổ chức có thể làm nhiều vai.",
      ],
      [
        `[JABES](${j.jabes}) is an economics and business journal published by Emerald on behalf of the University of Economics Ho Chi Minh City. The journal, Emerald, the university, and Scopus are not the same entity. For an article, record its DOI separately from the serial's print or electronic ISSN.`,
        `[JABES](${j.jabes}) là tạp chí kinh tế và kinh doanh do Emerald xuất bản thay mặt Đại học Kinh tế TP.HCM. Tạp chí, Emerald, trường và Scopus không phải một. Với bài báo, ghi DOI riêng với ISSN in hoặc điện tử của ấn phẩm.`,
      ],
      [
        "Which identifier describes a journal edition rather than a particular article?",
        "Mã nào mô tả phiên bản tạp chí thay vì riêng một bài?",
      ],
      [
        ["ISSN", "ISSN"],
        ["An article DOI", "DOI của bài"],
        ["An author's ORCID", "ORCID của tác giả"],
      ],
    ],
    [
      "web-of-science",
      [
        "Check Web of Science and SSCI by exact title",
        "Tra Web of Science và SSCI bằng tên chính xác",
      ],
      [
        "Web of Science is a platform; the Core Collection has distinct indexes, including the Social Sciences Citation Index (SSCI), Science Citation Index Expanded (SCIE), Arts & Humanities Citation Index (AHCI), and Emerging Sources Citation Index (ESCI). SSCI is coverage in a named index, not a quartile. Verify the actual index entry, publication year, and edition. 'ISI-indexed' by itself is too imprecise.",
        "Web of Science là nền tảng; Core Collection có các chỉ mục riêng như Chỉ mục trích dẫn khoa học xã hội (SSCI), khoa học mở rộng (SCIE), nghệ thuật và nhân văn (AHCI), và nguồn mới nổi (ESCI). SSCI là diện bao phủ trong một chỉ mục, không phải tứ phân vị. Xác minh mục chỉ số, năm công bố và phiên bản. Chỉ nói 'thuộc ISI' là quá mơ hồ.",
      ],
      [
        `Search the [Clarivate Master Journal List](${j.masterList}) by exact title or ISSN and read the lists it actually names. Use [Journal Citation Reports](${j.jcr}) to look up the metric and the selected category. A Journal Impact Factor alone does not prove SSCI membership: eligible journals in other indexes, including ESCI, can have a JIF.`,
        `Tìm trong [Master Journal List của Clarivate](${j.masterList}) bằng tên chính xác hay ISSN và đọc chỉ mục thực tế. Dùng [Journal Citation Reports](${j.jcr}) tra chỉ số và phân ngành. Chỉ có Journal Impact Factor không chứng minh thuộc SSCI: tạp chí đủ điều kiện ở chỉ mục khác, kể cả ESCI, có thể có JIF.`,
      ],
      [
        "Which source can you use to verify that the title is listed specifically in SSCI?",
        "Dùng nguồn nào xác minh tạp chí được liệt kê riêng trong SSCI?",
      ],
      [
        [
          "The Clarivate Master Journal List record",
          "Bản ghi trong Master Journal List của Clarivate",
        ],
        [
          "An undated logo on a conference flyer",
          "Biểu trưng không ngày trên tờ rơi hội thảo",
        ],
        ["A DOI alone", "Chỉ một DOI"],
      ],
    ],
    [
      "scopus",
      [
        "Check Scopus coverage and the paper's year",
        "Tra độ bao phủ Scopus và năm của bài",
      ],
      [
        "Scopus is Elsevier's abstract and citation database. Search its Sources page or official title lists by current and former ISSN. Look at coverage years and discontinued status; coverage of older content can remain after forward indexing stops. Check the paper's record and date if a specific publication must be eligible.",
        "Scopus là cơ sở tóm tắt và trích dẫn của Elsevier. Tìm trang Sources hoặc danh sách chính thức theo ISSN hiện tại và cũ. Xem năm bao phủ và trạng thái ngừng; bài cũ có thể còn trong chỉ mục sau khi dừng bài mới. Nếu một bài cụ thể cần đủ điều kiện, xem bản ghi và ngày bài đó.",
      ],
      [
        `A journal covered through 2023 is not automatically covered for a 2025 article. Search the serial and verify the individual paper. On a [Scopus source profile or list](${j.scopus}), capture the specific edition and coverage evidence, rather than copying an old homepage badge.`,
        `Tạp chí bao phủ đến 2023 không tự bao phủ bài 2025. Tìm ấn phẩm và xác minh bài riêng. Tại [hồ sơ hoặc danh sách nguồn Scopus](${j.scopus}), lưu phiên bản và bằng chứng bao phủ cụ thể thay vì chép biểu trưng cũ từ trang chủ.`,
      ],
      [
        "Does coverage through 2023 establish that a 2025 article is covered?",
        "Bao phủ đến 2023 có chứng minh bài năm 2025 được lập chỉ mục không?",
      ],
      [
        [
          "No; check the current source and article records",
          "Không; tra nguồn và bản ghi bài hiện có",
        ],
        [
          "Yes, indexing is permanent for all future content",
          "Có, bao phủ vĩnh viễn mọi bài tương lai",
        ],
        [
          "Only the publisher's logo is needed",
          "Chỉ cần biểu trưng nhà xuất bản",
        ],
      ],
    ],
    [
      "quartiles",
      [
        "Compare quartiles only within a named system",
        "Chỉ so tứ phân vị trong cùng hệ thống đã nêu",
      ],
      [
        "Q1 through Q4 divide a ranked subject category into quarters, with Q1 the upper group according to that system. Journal Citation Reports ranks based on Journal Impact Factor. Scopus reports CiteScore rank and percentile by category; SCImago displays SJR-based rankings. Same journal, different year, category, or metric can mean a different quartile. None measures the quality of every article.",
        "Q1 đến Q4 chia phân ngành xếp hạng thành bốn nhóm, Q1 là nhóm trên theo hệ thống đó. Journal Citation Reports xếp dựa trên Journal Impact Factor. Scopus báo hạng và phân vị CiteScore theo ngành; SCImago hiển thị hạng dựa vào SJR. Cùng tạp chí, khác năm, ngành hay chỉ số có thể khác Q. Các hạng không đo chất lượng của từng bài.",
      ],
      [
        `Under the [JCR rule](${j.jcr}), a fictional journal with rank 24/100 is in Q1 for that category. At 45/100 in another it is Q2. [Elsevier's CiteScore documentation](${j.citescore}) explains its own four-year window and category reporting. Some business schools use the [ABDC Journal Quality List](${j.abdc}); its letter categories are not citation quartiles. Look up the edition required, not an old screenshot.`,
        `Theo [quy tắc JCR](${j.jcr}), tạp chí giả định hạng 24/100 là Q1 ở ngành này. Hạng 45/100 ở ngành khác là Q2. [Tài liệu CiteScore của Elsevier](${j.citescore}) giải thích cửa sổ bốn năm và cách báo theo ngành. Một số trường kinh doanh dùng [ABDC Journal Quality List](${j.abdc}); hạng chữ không phải tứ phân vị trích dẫn. Tra phiên bản cần dùng, không dựa ảnh chụp cũ.`,
      ],
      [
        "What must accompany a claim that a journal is Q1?",
        "Cần ghi gì khi khẳng định tạp chí thuộc Q1?",
      ],
      [
        [
          "Source and metric, category, and year",
          "Nguồn và chỉ số, phân ngành, năm",
        ],
        ["Only the Q1 badge", "Chỉ logo Q1"],
        ["Only the publisher name", "Chỉ tên nhà xuất bản"],
      ],
    ],
    [
      "vietnam",
      [
        "Read Vietnam's discipline-specific journal lists",
        "Đọc danh mục tạp chí theo ngành ở Việt Nam",
      ],
      [
        "For a Vietnamese evaluation, identify the rule and date that apply to your purpose. The State Council's journal score lists are discipline-specific and can include legacy names, point ranges, publication-year conditions, and subject restrictions. The range is not points automatically earned by each paper. An institutional rule, a national science-standards list, and a Scopus or JCR quartile answer different questions.",
        "Với đánh giá tại Việt Nam, xác định quy định và thời điểm áp dụng cho mục đích của bạn. Danh mục tính điểm của Hội đồng Giáo sư Nhà nước tách theo ngành, có thể có tên cũ, khoảng điểm, mốc năm và giới hạn nội dung. Khoảng điểm không phải điểm đương nhiên của mọi bài. Quy định cơ sở, danh mục đạt tiêu chuẩn khoa học và Q của Scopus hoặc JCR trả lời các câu hỏi khác nhau.",
      ],
      [
        `For an archived worked example, open [Decision 26/QĐ-HĐGSNN (2025)](${j.council}), choose the Economics annex, and find 2588-1051. Row 70 restricts coverage to economics articles and lists 0–1.0 from 2024 under the former title. Consult the applicable list and institutional written guidance for a current case. Vietnam's [2026 science-standards list, Decision 2244/QĐ-BKHCN](${j.standards}), is a separate instrument; its inclusion does not establish a Council score.`,
        `Để xem ví dụ lưu trữ, mở [Quyết định 26/QĐ-HĐGSNN (2025)](${j.council}), chọn phụ lục ngành Kinh tế, tìm 2588-1051. Dòng 70 giới hạn bài kinh tế và nêu khoảng 0–1,0 từ 2024 dưới tên cũ. Với trường hợp hiện tại, tra danh mục áp dụng và hướng dẫn bằng văn bản của cơ sở. [Danh mục đạt tiêu chuẩn khoa học Việt Nam 2026, Quyết định 2244/QĐ-BKHCN](${j.standards}) là văn bản riêng, không suy ra điểm Hội đồng từ việc có tên ở đó.`,
      ],
      [
        "Does being on the 2026 science-standards list establish a State Council score for an economics paper?",
        "Có trong danh mục đạt tiêu chuẩn khoa học 2026 có tự chứng minh điểm Hội đồng cho bài kinh tế không?",
      ],
      [
        [
          "No; verify the relevant Economics council row and rules",
          "Không; tra dòng Hội đồng ngành Kinh tế và quy định áp dụng",
        ],
        ["Yes, every paper gets one point", "Có, bài nào cũng được một điểm"],
        [
          "Yes, the list is equivalent to JCR Q1",
          "Có, danh mục tương đương JCR Q1",
        ],
      ],
    ],
    [
      "uel",
      [
        "UEL's journal: trace a title and ISSN change",
        "Tạp chí của UEL: lần theo việc đổi tên và ISSN",
      ],
      [
        "The University of Economics and Law's journal, published by Viet Nam National University Ho Chi Minh City, is a real identity-check case. The former Science & Technology Development Journal: Economics–Law and Management (STDJELM, ISSN 2588-1051) was renamed VNUHCM Journal of Economics, Business and Law. The journal's announcement dates the new title to Volume 1 of 2026 and the new print ISSN 3126-3259 to Volume 2 of 2026.",
        "Tạp chí của Trường Đại học Kinh tế – Luật do Đại học Quốc gia TP.HCM xuất bản là tình huống thực tế về tra định danh. Tạp chí Phát triển Khoa học và Công nghệ: Kinh tế – Luật và Quản lý (STDJELM, ISSN 2588-1051) đổi tên thành VNUHCM Journal of Economics, Business and Law. Thông báo ghi tên mới từ tập 1 năm 2026 và p-ISSN mới 3126-3259 từ tập 2 năm 2026.",
      ],
      [
        `Use the journal's [history and scope](${j.uel}) and [official title/ISSN announcement](${j.uelRename}). Compare an archived issue with a current issue and record the title and identifier printed for each. Look up index coverage separately; do not transfer an old entry's score or index to a new edition without confirmation.`,
        `Dùng [lịch sử và phạm vi](${j.uel}) cùng [thông báo chính thức đổi tên/ISSN](${j.uelRename}). So một số lưu với số mới và ghi tên, mã in cho từng số. Tra bao phủ riêng; không tự chuyển điểm hay chỉ mục từ mục cũ sang phiên bản mới.`,
      ],
      [
        "Which new print ISSN does the announcement give for Volume 2 of 2026?",
        "Thông báo cho p-ISSN mới nào từ tập 2 năm 2026?",
      ],
      [
        ["3126-3259", "3126-3259"],
        ["2588-1051", "2588-1051"],
        ["2515-964X", "2515-964X"],
      ],
    ],
    [
      "shortlist",
      [
        "Build a credible shortlist of economics journals",
        "Lập danh sách tạp chí kinh tế phù hợp và đáng tin",
      ],
      [
        "Start from fit: audience, field, methods, and comparable papers in recent issues. Verify journal identity, indexing if required, peer review, editors, charges, copyright, preservation, and correction policies via official sources. A guaranteed acceptance claim or an imitation submission domain is a reason to stop and investigate. Do not use the ranking alone to pick a venue.",
        "Bắt đầu từ độ phù hợp: độc giả, lĩnh vực, phương pháp và bài tương tự trong các số gần đây. Xác minh định danh, chỉ mục nếu cần, phản biện, biên tập, phí, bản quyền, lưu trữ và chính sách sửa sai từ nguồn chính thức. Hứa chắc nhận hay miền nhận bài nhái là lý do dừng và kiểm tra. Không chọn nơi nộp chỉ bằng hạng.",
      ],
      [
        `Compare [JABES](${j.jabes}), associated with UEH; [Journal of Economics and Development](${j.jed}) from National Economics University (NEU); [Asian Journal of Economics and Banking](${j.ajeb}), associated with Ho Chi Minh University of Banking; and [UEL’s VNUHCM Journal of Economics, Business and Law](${j.uel}). Distinguish NEU's English journal from [its Vietnamese title](${j.jedVi}) and UEH's similarly abbreviated former title. Add an international scope comparator such as Journal of Banking & Finance, then document evidence rather than declaring every example Q1. Use [Think. Check. Submit.](${j.check}).`,
        `So [JABES](${j.jabes}) của UEH; [Journal of Economics and Development](${j.jed}) của Đại học Kinh tế Quốc dân (NEU); [Asian Journal of Economics and Banking](${j.ajeb}) gắn với Trường Đại học Ngân hàng TP.HCM; và [VNUHCM Journal of Economics, Business and Law của UEL](${j.uel}). Phân biệt bản tiếng Anh của NEU với [tạp chí tiếng Việt](${j.jedVi}) và tên cũ của UEH dễ trùng viết tắt. Thêm tạp chí đối chiếu phạm vi quốc tế như Journal of Banking & Finance, rồi ghi bằng chứng thay vì gắn tất cả ví dụ là Q1. Dùng [Think. Check. Submit.](${j.check}).`,
      ],
      [
        "A journal emails a guaranteed acceptance from an unfamiliar domain. What should you do first?",
        "Có thư từ miền lạ hứa chắc nhận đăng. Nên làm gì trước?",
      ],
      [
        [
          "Verify the exact journal identity and route from its official site",
          "Xác minh đúng định danh và đường nhận bài từ trang chính thức",
        ],
        [
          "Pay immediately if the acronym matches",
          "Trả tiền ngay nếu trùng chữ viết tắt",
        ],
        [
          "Trust that a similar name proves identity",
          "Tin tên gần giống là cùng tạp chí",
        ],
      ],
    ],
  ],
} satisfies Section;
