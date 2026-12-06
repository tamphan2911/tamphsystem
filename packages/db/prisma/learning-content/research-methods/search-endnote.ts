import type { Section } from "./types";

const scholar = "https://scholar.google.com/intl/en-US/scholar/help.html";
const openAlex = "https://help.openalex.org/access/website-basic/";
const repec = "https://ideas.repec.org/";
const crossref = "https://search.crossref.org/";
const vjol = "https://vjol.info.vn/index/en/index/";
const endnote =
  "https://docs.endnote.com/docs/endnote/2025/v1/windows/en/content/01intro/overview.htm";
const commands =
  "https://docs.endnote.com/docs/endnote/2025/v1/windows/en/content/09word/the_cwyw_cmmnds_word-win.htm";
const fieldCodes =
  "https://docs.endnote.com/docs/endnote/2025/v1/windows/en/content/09word/field_codes.htm";

export const search = {
  key: "search",
  title: [
    "Find and screen academic papers",
    "Tìm và sàng lọc bài báo học thuật",
  ],
  lessons: [
    [
      "query",
      [
        "Build concept blocks and document the query",
        "Lập khối khái niệm và ghi câu truy vấn",
      ],
      [
        "Turn a question into concept blocks. Add synonyms within a block, combine different blocks, and only then decide language, date, and document-type limits. Use an advanced search when the engine supports explicit fields and parentheses. Test against a known relevant paper; if it disappears, diagnose the query rather than assuming no evidence exists.",
        "Chuyển câu hỏi thành khối khái niệm. Thêm từ đồng nghĩa trong từng khối, kết hợp các khối khác nhau, rồi mới chọn giới hạn ngôn ngữ, năm và loại tài liệu. Dùng tìm nâng cao khi công cụ hỗ trợ trường cụ thể và ngoặc. Thử bằng một bài liên quan đã biết; nếu không tìm thấy, kiểm tra truy vấn trước khi kết luận không có bằng chứng.",
      ],
      [
        "For mobile-payment adoption use a technology block {mobile payment, e-wallet, digital wallet} and an outcome block {adoption, active use, continuance}. In a database that supports fully parenthesized Boolean search, OR joins alternatives inside each block and AND joins the blocks. Run a Vietnamese-language pass with 'ví điện tử', 'chấp nhận' and 'tiếp tục sử dụng'. Record the exact query and date.",
        "Với chấp nhận thanh toán di động, lập khối công nghệ {mobile payment, e-wallet, digital wallet} và kết quả {adoption, active use, continuance}. Trong cơ sở hỗ trợ Boolean có ngoặc, OR nối lựa chọn trong khối và AND nối các khối. Tìm tiếng Việt với 'ví điện tử', 'chấp nhận', 'tiếp tục sử dụng'. Ghi nguyên câu truy vấn và ngày.",
      ],
      [
        "Which connector broadens one concept block with synonyms?",
        "Toán tử nào mở rộng khối bằng từ đồng nghĩa?",
      ],
      [
        ["OR", "OR"],
        ["AND only", "Chỉ AND"],
        ["A very narrow year filter", "Một bộ lọc năm rất hẹp"],
      ],
    ],
    [
      "scholar",
      [
        "Use Google Scholar for discovery and citation trails",
        "Dùng Google Scholar để khám phá và lần trích dẫn",
      ],
      [
        "In Google Scholar, begin with a few precise concepts. Use quotation marks for a known phrase or exact title; try alternatives rather than pasting complex syntax from another database. Use date controls when you need recent papers. 'Cited by' looks forward to later work; a paper's references look back. Related articles help discover clusters but are not a complete search.",
        "Trên Google Scholar, bắt đầu với vài khái niệm chính xác. Dùng ngoặc kép cho cụm hoặc tiêu đề đã biết; thử các biến thể thay vì dán cú pháp phức tạp từ cơ sở khác. Dùng lọc năm khi cần bài mới. 'Được trích dẫn bởi' đi xuôi đến công trình sau; tài liệu tham khảo đi ngược. Bài liên quan gợi cụm nhưng không thay tìm đầy đủ.",
      ],
      [
        `Search “digital wallet” adoption Vietnam, record the first promising title, then use its cited-by list and check at least two papers' references. Verify the DOI or publisher page. A repository PDF may be an accepted manuscript, not the version of record. [Google Scholar search help](${scholar}).`,
        `Tìm “digital wallet” adoption Vietnam, ghi tiêu đề có triển vọng, dùng danh sách trích dẫn nó rồi kiểm tra tài liệu tham khảo của ít nhất hai bài. Xác minh DOI hoặc trang nhà xuất bản. PDF ở kho có thể là bản chấp nhận, không phải bản xuất bản chính thức. [Trợ giúp Google Scholar](${scholar}).`,
      ],
      [
        "What finds later papers that cite a seed article?",
        "Mục nào tìm bài ra sau trích dẫn bài gốc?",
      ],
      [
        ["Cited by", "Được trích dẫn bởi"],
        ["Reference list only", "Chỉ danh mục tài liệu tham khảo"],
        ["The article’s ISSN field", "Trường ISSN của bài"],
      ],
    ],
    [
      "databases",
      [
        "Cross-check OpenAlex, IDEAS/RePEc, and library databases",
        "Đối chiếu OpenAlex, IDEAS/RePEc và cơ sở thư viện",
      ],
      [
        "Use more than one index because their coverage differs. OpenAlex provides a web search for works with facets such as year and type. IDEAS indexes economics research through RePEc and includes working papers, which may have newer journal versions. With library access, use Scopus or Web of Science advanced search and verify the locally available filters and exports.",
        "Dùng hơn một chỉ mục vì độ bao phủ khác nhau. OpenAlex cho tìm công trình trên web với bộ lọc năm và loại. IDEAS chỉ mục kinh tế qua RePEc, có bài thảo luận có thể đã xuất bản bản mới. Nếu thư viện cấp quyền, dùng tìm nâng cao Scopus hoặc Web of Science và kiểm tra bộ lọc cùng xuất dữ liệu sẵn có.",
      ],
      [
        `Repeat the query in [OpenAlex](${openAlex}) using Works and a year filter, then in [IDEAS/RePEc](${repec}) with publication type recorded. Count the unique relevant papers after comparing titles and DOIs, not all search hits. In Scopus, test TITLE-ABS-KEY with separately grouped concept blocks; consult the search help for your interface.`,
        `Lặp câu hỏi ở [OpenAlex](${openAlex}) với Works và lọc năm, rồi ở [IDEAS/RePEc](${repec}) và ghi loại công trình. Đếm bài liên quan duy nhất sau đối chiếu tiêu đề và DOI, không đếm toàn bộ kết quả. Trên Scopus, thử TITLE-ABS-KEY cho các khối tách biệt; xem trợ giúp của giao diện đang dùng.`,
      ],
      [
        "If a working paper has a later journal version, what do you do?",
        "Nếu bản thảo có bản tạp chí sau đó, cần làm gì?",
      ],
      [
        [
          "Link the versions and decide which supports the claim",
          "Liên kết phiên bản và chọn bản hỗ trợ luận điểm",
        ],
        [
          "Count both automatically as independent studies",
          "Tự tính cả hai là nghiên cứu độc lập",
        ],
        [
          "Assume they have identical findings without reading",
          "Giả định kết quả giống nhau mà không đọc",
        ],
      ],
    ],
    [
      "doi-access",
      [
        "Verify metadata and find legitimate full text",
        "Xác minh siêu dữ liệu và tìm toàn văn hợp lệ",
      ],
      [
        "A DOI identifies a registered object; it is not a mark of peer review or journal rank. Use Crossref to check deposited metadata when available, resolve the DOI, and reconcile title, authors, year, and version on the publisher page. A record can have incomplete metadata. If full text is restricted, use the library resolver, a legal repository copy, or interlibrary loan.",
        "DOI định danh một đối tượng đăng ký, không bảo đảm phản biện hay hạng tạp chí. Dùng Crossref kiểm tra siêu dữ liệu khi có, mở DOI và đối chiếu tên, tác giả, năm, phiên bản với trang nhà xuất bản. Bản ghi có thể thiếu trường. Nếu toàn văn bị hạn chế, dùng cổng thư viện, bản kho hợp lệ hoặc mượn liên thư viện.",
      ],
      [
        `Paste the first author's name and exact title into [Crossref Metadata Search](${crossref}). If it yields two records, compare versions, journal, and the actual passage you cite. Search [Vietnam Journals Online](${vjol}) and the journal site for Vietnamese work even when a DOI is missing.`,
        `Dán tên tác giả đầu và tiêu đề chính xác vào [Crossref Metadata Search](${crossref}). Nếu có hai kết quả, so phiên bản, tạp chí và đoạn thực sự dẫn. Tìm công trình tiếng Việt ở [Vietnam Journals Online](${vjol}) và trang tạp chí kể cả khi thiếu DOI.`,
      ],
      ["What does a DOI alone demonstrate?", "Chỉ DOI cho biết điều gì?"],
      [
        [
          "It identifies a registered object",
          "Nó định danh một đối tượng đã đăng ký",
        ],
        ["It proves SSCI indexing", "Nó chứng minh thuộc SSCI"],
        [
          "It proves all findings are correct",
          "Nó chứng minh mọi kết quả đúng",
        ],
      ],
    ],
    [
      "screening",
      [
        "Screen and log decisions reproducibly",
        "Sàng lọc và ghi quyết định để tái lập",
      ],
      [
        "Write eligibility rules before screening: population, topic, outcomes, design, years, languages, and version. Keep a search log showing engine, query, date, filters, results inspected, and export file. Deduplicate, screen titles and abstracts, then record reasons for full-text exclusions. Automated recommendations can broaden leads but do not replace reading and documenting decisions.",
        "Viết tiêu chí trước khi lọc: tổng thể, chủ đề, kết quả, thiết kế, năm, ngôn ngữ và phiên bản. Lưu công cụ, truy vấn, ngày, bộ lọc, số xem và tệp xuất. Bỏ trùng, lọc tên/tóm tắt rồi ghi lý do loại khi đọc toàn văn. Đề xuất tự động có thể gợi thêm nguồn nhưng không thay việc đọc và ghi quyết định.",
      ],
      [
        "Suppose two searches export 40 and 30 records, 10 of which overlap. There are 60 records for screening, not 70. If 14 abstracts pass and only 9 meet full-text rules, record the five exclusion reasons. Do not call an unlogged quick search a systematic review.",
        "Giả sử hai lần tìm xuất 40 và 30 bản ghi, trùng 10. Có 60 bản để lọc, không phải 70. Nếu qua tóm tắt 14 nhưng chỉ 9 đủ tiêu chí toàn văn, ghi lý do loại 5. Không gọi tìm nhanh không nhật ký là tổng quan hệ thống.",
      ],
      [
        "Which record makes a full-text exclusion auditable?",
        "Ghi gì giúp kiểm tra lý do loại sau đọc toàn văn?",
      ],
      [
        [
          "The document and specific eligibility rule it failed",
          "Tài liệu và tiêu chí cụ thể không đạt",
        ],
        ["Only 'not interesting'", "Chỉ 'không thú vị'"],
        ["No record outside the bibliography", "Không ghi gì ngoài thư mục"],
      ],
    ],
  ],
} satisfies Section;

export const endNote = {
  key: "endnote",
  title: [
    "EndNote: organize and cite sources",
    "EndNote: quản lý và trích dẫn tài liệu",
  ],
  lessons: [
    [
      "library",
      ["Create a safe practice library", "Tạo thư viện thực hành an toàn"],
      [
        "EndNote Desktop stores references, fields, and attachments. Check your license and supported Word version with your institution. Create a practice library on a supported local drive, not directly inside a live file-sync folder. In the usual desktop format keep the .enl file and matching .Data folder together. Use EndNote Sync for supported synchronization and documented library backups separately.",
        "EndNote Desktop lưu tài liệu, trường dữ liệu và tệp đính kèm. Kiểm tra giấy phép và phiên bản Word tương thích với cơ sở. Tạo thư viện thực hành trên ổ cục bộ được hỗ trợ, không đặt trực tiếp trong thư mục đồng bộ tệp đang chạy. Với cấu trúc desktop thường gặp, giữ tệp .enl và thư mục .Data cùng nhau. Dùng EndNote Sync cho đồng bộ được hỗ trợ và sao lưu thư viện riêng.",
      ],
      [
        `Create a library named Finance Methods Practice. Add a journal article using the correct reference type, then add a report. Verify that the report's organization is entered as a corporate author per your version's help so it is not parsed as a person's surname. [Clarivate desktop documentation](${endnote}).`,
        `Tạo thư viện Finance Methods Practice. Thêm một bài tạp chí với đúng loại bản ghi, rồi thêm báo cáo. Kiểm tra cơ quan của báo cáo được nhập là tác giả tổ chức theo trợ giúp phiên bản để không bị hiểu thành họ cá nhân. [Tài liệu desktop của Clarivate](${endnote}).`,
      ],
      [
        "Why keep the .enl and .Data together?",
        "Vì sao giữ .enl và .Data cạnh nhau?",
      ],
      [
        [
          "Supporting library files and attachments reside alongside the library",
          "Dữ liệu hỗ trợ và tệp đính kèm nằm cùng thư viện",
        ],
        [
          "They are unrelated duplicates",
          "Chúng là hai bản trùng không liên quan",
        ],
        [
          "Word does not use citations if they stay together",
          "Word không dùng trích dẫn nếu để cạnh nhau",
        ],
      ],
    ],
    [
      "import",
      [
        "Import RIS, reconcile records, and attach PDFs",
        "Nhập RIS, đối chiếu bản ghi và gắn PDF",
      ],
      [
        "Export references using a provider's EndNote option or download RIS. In desktop EndNote's file import, select the downloaded file and choose the RIS-compatible filter, often called Reference Manager (RIS). Verify reference type, authors in original order, year, title, container, pages or article number, and DOI. PDF import is a starting point; missing DOI or unusual metadata often needs manual editing.",
        "Xuất bản ghi bằng tùy chọn EndNote của nguồn hoặc tải RIS. Trong nhập tệp của EndNote desktop, chọn tệp rồi chọn bộ lọc tương thích RIS, thường tên Reference Manager (RIS). Kiểm loại bản ghi, tác giả đúng thứ tự, năm, tiêu đề, ấn phẩm, trang hoặc mã bài và DOI. Nhập PDF chỉ là bước đầu; thiếu DOI hay siêu dữ liệu lạ thường phải sửa tay.",
      ],
      [
        "Use the course's sample RIS file in a clean practice library. Import all four records before deduplicating. Attach a PDF you are allowed to store, if you have one, then open it from the correct record to confirm it attaches to the right reference.",
        "Dùng tệp RIS mẫu của khóa trong thư viện thực hành sạch. Nhập cả bốn bản ghi trước khi bỏ trùng. Nếu có PDF được phép lưu, đính kèm rồi mở từ bản ghi chính xác để kiểm tra gắn đúng tài liệu.",
      ],
      [
        "What is the best action when a PDF imports with no author?",
        "Nhập PDF thiếu tác giả thì nên làm gì?",
      ],
      [
        [
          "Verify the source and correct the missing field",
          "Xác minh nguồn và bổ sung trường thiếu",
        ],
        [
          "Leave the author blank in the submitted report",
          "Để trống tác giả trong báo cáo nộp",
        ],
        ["Invent a plausible name", "Tự đặt tên hợp lý"],
      ],
    ],
    [
      "dedupe",
      [
        "Deduplicate and organize citations by purpose",
        "Bỏ trùng và nhóm tài liệu theo mục đích",
      ],
      [
        "Use Find Duplicates, then compare records before retaining or moving either. A DOI match is a strong cue but record type, version, metadata quality, attachments, and notes still matter. Some duplicates differ in punctuation or year; some similar titles are distinct. Use groups for a purpose such as methods or evidence, not as substitutes for a preserved search log.",
        "Dùng Find Duplicates rồi so bản ghi trước khi giữ hoặc chuyển bản nào. DOI trùng là gợi ý mạnh nhưng vẫn xét loại, phiên bản, chất lượng trường, đính kèm và ghi chú. Bản trùng có thể khác dấu câu hay năm; tiêu đề giống có thể là hai bài khác. Dùng nhóm theo mục đích như phương pháp hay bằng chứng, không thay nhật ký tìm kiếm.",
      ],
      [
        "One duplicate in the practice library has volume and pages; the other is incomplete. Compare notes and attachments, move anything you need to the record you retain, and check the three resulting unique training items. Do not use the fictional records as evidence in a real report.",
        "Một bản trùng trong thư viện thực hành có tập và trang; bản kia thiếu. So ghi chú và tệp, chuyển phần cần dùng sang bản giữ, rồi kiểm tra còn ba tài liệu thực hành duy nhất. Không dùng bản ghi giả định làm bằng chứng cho báo cáo thật.",
      ],
      [
        "What should you preserve when resolving a duplicate?",
        "Khi xử lý bản trùng cần giữ điều gì?",
      ],
      [
        [
          "The most accurate metadata and any needed notes or attachments",
          "Siêu dữ liệu đúng nhất cùng ghi chú hay tệp cần dùng",
        ],
        ["Always only the freshest import", "Luôn chỉ lần nhập mới nhất"],
        [
          "The record with the shortest title only",
          "Chỉ bản có tiêu đề ngắn nhất",
        ],
      ],
    ],
    [
      "word",
      [
        "Use Cite While You Write in Word",
        "Dùng Cite While You Write trong Word",
      ],
      [
        "In a supported desktop Word installation, check the EndNote tab. Open the correct library, place the cursor at the citation location, and use Insert Citation to find the record. Select the required output style, then update citations and bibliography. For a page locator, grouped citations, or author suppression use Edit & Manage Citation(s), not direct edits to generated text.",
        "Trong Word desktop tương thích, kiểm tra tab EndNote. Mở đúng thư viện, đặt con trỏ ở vị trí trích dẫn và dùng Insert Citation để tìm bản ghi. Chọn kiểu trình bày yêu cầu rồi cập nhật trích dẫn và thư mục. Khi thêm số trang, gom trích dẫn hoặc ẩn tác giả, dùng Edit & Manage Citation(s), không sửa trực tiếp văn bản sinh tự động.",
      ],
      [
        `In a new Word practice file cite two records in the same paragraph and one elsewhere. Switch between the requested author-date style and a numbered style and verify that both the citation and bibliography change. Restore the required style. If one author is malformed, fix the library entry and update. [Clarivate’s Word commands](${commands}).`,
        `Trong tệp Word thực hành, trích hai bản ghi cùng đoạn và một ở đoạn khác. Đổi giữa kiểu tác giả–năm yêu cầu và kiểu đánh số rồi kiểm cả trích dẫn lẫn thư mục đổi. Trả về kiểu cần nộp. Nếu tác giả sai, sửa tại thư viện và cập nhật. [Lệnh Word của Clarivate](${commands}).`,
      ],
      [
        "Where should you correct a misspelled author name?",
        "Nên sửa tên tác giả đánh sai ở đâu?",
      ],
      [
        [
          "The EndNote library record, then update Word",
          "Bản ghi EndNote rồi cập nhật Word",
        ],
        [
          "Only in the generated bibliography text",
          "Chỉ trong chữ của thư mục sinh tự động",
        ],
        ["In the Word filename", "Trong tên tệp Word"],
      ],
    ],
    [
      "handoff",
      [
        "Back up, share, and submit without losing fields",
        "Sao lưu, chia sẻ và nộp mà không mất trường",
      ],
      [
        "The editable Word master contains citation fields. Keep that version and a separate library backup. Use the library compression option supported by your EndNote version and include attachments if needed; verify by reopening a copy. Export RIS for interoperability but do not treat it as a full backup of attachments, group structures, or field links.",
        "Bản Word chính có thể chỉnh sửa chứa trường trích dẫn. Giữ bản đó và sao lưu thư viện riêng. Dùng tùy chọn nén thư viện phù hợp phiên bản và kèm tệp đính kèm nếu cần; thử mở lại bản sao. Xuất RIS để trao đổi nhưng không coi là sao lưu toàn bộ tệp, nhóm hay liên kết trường.",
      ],
      [
        `If a journal explicitly requests plain text, make a separate submission copy and use the supported Convert to Plain Text command there. Confirm citations, bibliography, and style, and retain the linked original for revision. Never flatten your only master. [Clarivate on Word fields](${fieldCodes}).`,
        `Nếu tạp chí yêu cầu văn bản thuần, tạo bản nộp riêng và dùng lệnh Convert to Plain Text được hỗ trợ ở bản đó. Kiểm trích dẫn, thư mục và kiểu, giữ bản gốc còn liên kết để sửa. Không làm phẳng bản chính duy nhất. [Clarivate về trường Word](${fieldCodes}).`,
      ],
      [
        "Which version should retain EndNote fields for revisions?",
        "Bản nào nên giữ trường EndNote để sửa sau?",
      ],
      [
        ["The editable master Word document", "Tệp Word chính còn chỉnh sửa"],
        ["Only the flattened submission copy", "Chỉ bản nộp đã làm phẳng"],
        ["A screenshot of the references", "Ảnh chụp tài liệu tham khảo"],
      ],
    ],
  ],
} satisfies Section;
