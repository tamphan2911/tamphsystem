import { p, type Concept, type TextbookSection } from "../textbook-path/model";
import { bisOpen, bookChapter } from "./model";

const introKey = "introduction";
const concepts: readonly Concept[] = [
  {
    key: "production-sourcing-and-requirements",
    after: introKey,
    title: p(
      "Production, purchasing, and material requirements",
      "Sản xuất, mua ngoài và nhu cầu vật tư",
    ),
    passage: bookChapter(6, "Master Data; Production Process"),
    focus: p(
      "Separate the production order, component requirements and finished-goods receipt.",
      "Phân biệt lệnh sản xuất, nhu cầu linh kiện và phiếu nhận thành phẩm.",
    ),
    companion: {
      passage: bisOpen.production,
      focus: p(
        "Trace how a production requirement becomes planned work, then actual consumption and output.",
        "Theo dõi nhu cầu sản xuất trở thành kế hoạch, rồi mới thành lượng vật tư dùng và sản lượng thực tế.",
      ),
    },
    theory: [
      [
        p("Buy or make", "Mua ngoài hay tự sản xuất"),
        p(
          "Purchasing uses an external supplier to replenish a material; production transforms components, labor and capacity into output. A production order authorizes internal work, while a purchase order communicates terms externally. Both may generate an eventual goods receipt, but each uses different controls and source documents.",
          "Mua hàng dùng nhà cung cấp bên ngoài để bổ sung vật tư; sản xuất biến linh kiện, lao động và công suất thành đầu ra. Lệnh sản xuất cho phép thực hiện công việc nội bộ, còn đơn mua trao đổi điều khoản với bên ngoài. Cả hai có thể dẫn tới nhập hàng về sau nhưng dùng chứng từ gốc và kiểm soát khác nhau.",
        ),
      ],
      [
        p(
          "Product structure and planning assumptions",
          "Cấu trúc sản phẩm và giả định lập kế hoạch",
        ),
        p(
          "A bill of materials specifies the components and required quantities for a defined output. A routing describes the operations and where work is performed. If a finished kit needs two filters, demand for eight kits implies sixteen filters before considering inventory, existing supply, losses or order sizes. A lead time must reflect when components and capacity can actually be available.",
          "Định mức cấu thành sản phẩm nêu linh kiện và số lượng cần cho một lượng đầu ra xác định. Trình tự công đoạn nêu các bước và nơi thực hiện. Nếu mỗi bộ thành phẩm cần hai bộ lọc, nhu cầu tám bộ tạo nhu cầu 16 bộ lọc trước khi xét tồn kho, nguồn cung đang có, hao hụt hay cỡ lô. Thời gian thực hiện phải phản ánh lúc vật tư và công suất thực sự sẵn sàng.",
        ),
      ],
      [
        p(
          "Authorization is not actual output",
          "Phê duyệt chưa phải sản lượng thực tế",
        ),
        p(
          "An authorized production order can reserve components or specify expected output. Actual consumption and confirmed finished output are later events. If a planned order is delayed or cancelled, it should not keep reducing a forecast shortage as if it will arrive on time.",
          "Lệnh sản xuất đã duyệt có thể giữ vật tư hoặc nêu đầu ra dự kiến. Tiêu hao thực tế và thành phẩm đã xác nhận là các sự kiện về sau. Nếu lệnh dự kiến bị dời hoặc hủy, không tiếp tục coi nó là nguồn sẽ về đúng hạn để làm giảm phần thiếu dự báo.",
        ),
      ],
    ],
  },
  {
    key: "stock-location-and-disposition",
    after: introKey,
    title: p(
      "Physical stock, location, and usable quantity",
      "Tồn thực tế, vị trí và số lượng dùng được",
    ),
    passage: bookChapter(7, "Inventory Management; Warehouse Management"),
    focus: p(
      "Compare an inventory movement with its warehouse address and the availability status of the units.",
      "So nghiệp vụ tồn kho với nơi cất hàng và trạng thái có thể sử dụng của lượng hàng đó.",
    ),
    theory: [
      [
        p(
          "Stock quantity has a location and a status",
          "Số lượng tồn luôn đi cùng nơi và trạng thái",
        ),
        p(
          "Inventory is not one global number. A plant, storage location or warehouse bin tells where stock is recorded. Its status can indicate usable, reserved, under inspection or blocked goods. An item can be physically present without being eligible for a new sale or issue. Before summing, align the product, unit, ownership boundary and time of the records.",
          "Tồn kho không phải một số chung. Mã cơ sở, điểm lưu kho hay ô kệ chỉ nơi ghi nhận hàng. Trạng thái có thể cho biết hàng dùng được, đã giữ chỗ, đang kiểm tra hay bị chặn. Hàng có mặt thực tế chưa chắc được dùng cho đơn mới hoặc được xuất. Trước khi cộng, thống nhất vật tư, đơn vị tính, phạm vi sở hữu và thời điểm ghi.",
        ),
      ],
      [
        p(
          "Separate a transfer from an external receipt or issue",
          "Phân biệt chuyển kho với nhập hoặc xuất ra ngoài",
        ),
        p(
          "For a same-company internal transfer, stock decreases at the sending location and increases at the destination, possibly through an in-transit state. It is not new companywide supply and does not create a sale. A purchase receipt adds from outside, and a customer issue removes stock from the warehouse boundary. Define whether the reported total includes in-transit stock.",
          "Với chuyển nội bộ cùng công ty, hàng giảm ở nơi gửi và tăng ở nơi nhận, có thể qua trạng thái đang vận chuyển. Đây không phải nguồn cung mới toàn công ty và không tạo doanh thu. Nhập mua bổ sung từ bên ngoài, còn xuất giao khách làm hàng rời phạm vi kho. Nêu rõ số tổng có tính hàng đang chuyển hay không.",
        ),
      ],
      [
        p(
          "Dispositions require independent evidence",
          "Đổi trạng thái cần bằng chứng riêng",
        ),
        p(
          "Inspection or return can add to physical stock while keeping the units blocked. Releasing that status makes them usable without another physical receipt. A cycle count may uncover a discrepancy, but the correction must be authorized and documented rather than inferred from a later balance.",
          "Kiểm tra hoặc nhận hàng trả có thể làm tồn thực tế tăng mà hàng vẫn bị chặn. Mở chặn làm chúng dùng được mà không nhập vật chất lần nữa. Kiểm kê định kỳ có thể phát hiện lệch, nhưng điều chỉnh phải được duyệt và có chứng từ, không suy đoán chỉ từ số dư về sau.",
        ),
      ],
    ],
  },
  {
    key: "net-requirements-and-dates",
    after: introKey,
    title: p(
      "Planning net requirements and checking dates",
      "Tính nhu cầu ròng và kiểm tra mốc cung ứng",
    ),
    passage: bookChapter(8, "Master Data; Material Planning Process"),
    focus: p(
      "Locate where inventory, requirements, lead time and scheduled supply are combined.",
      "Tìm phần kết hợp tồn hiện có, nhu cầu, thời gian thực hiện và nguồn cung dự kiến.",
    ),
    companion: {
      passage: bisOpen.planning,
      focus: p(
        "Separate planning suggestions from authorized or posted transactions.",
        "Phân biệt đề xuất lập kế hoạch với giao dịch đã duyệt hoặc đã ghi nhận.",
      ),
    },
    theory: [
      [
        p(
          "Gross demand is not the net shortage",
          "Nhu cầu gộp không phải số còn thiếu",
        ),
        p(
          "Material requirements planning compares dated demand with usable on-hand stock and scheduled usable receipts. The workshop uses a simple rule: for a due date, protect prior commitments, include only confirmed receipts available by that date, then compare the remaining quantity with new demand. In real planning, safety stock, lead times and lot-size policies can also change the proposal.",
          "Hoạch định nhu cầu vật tư so nhu cầu theo ngày với hàng hiện có dùng được và lượng dự kiến về có thể dùng. Bài dùng quy tắc đơn giản: tại ngày cần, giữ phần đã cam kết, chỉ cộng hàng xác nhận sẽ dùng được trước hoặc đúng ngày đó, rồi so phần còn lại với nhu cầu mới. Thực tế còn xét tồn an toàn, thời gian thực hiện và chính sách cỡ lô.",
        ),
      ],
      [
        p("Prevent double counting", "Tránh tính trùng"),
        p(
          "Do not subtract a reservation and the same demand again. Likewise, a planned transfer sent from a warehouse's stock and the destination receipt represent one supply movement. If the destination cannot use it until after the requested date, counting the receipt early hides a shortage.",
          "Không vừa trừ lượng giữ chỗ vừa trừ lại nhu cầu đã được giữ chỗ đó. Tương tự, lệnh chuyển từ kho gửi và phiếu nhận ở kho đích là hai đầu của một luồng hàng. Nếu kho đích chỉ dùng được sau ngày cần, tính nhập sớm sẽ che số thiếu.",
        ),
      ],
      [
        p("A proposal is not inventory", "Đề xuất không phải hàng tồn"),
        p(
          "A purchase requisition or planned production order may be generated to cover shortages; neither is confirmed supply without follow-up. Monitor whether the proposal was authorized, whether dates changed, and whether actual accepted or produced quantities meet the need.",
          "Hệ thống có thể tạo yêu cầu mua hoặc lệnh sản xuất dự kiến để bù thiếu; chưa theo dõi tiếp thì cả hai chưa phải nguồn cung xác nhận. Hãy kiểm tra đề xuất đã duyệt chưa, ngày có đổi không và lượng thực nhận hoặc thực sản xuất có đáp ứng nhu cầu không.",
        ),
      ],
    ],
  },
  {
    key: "end-to-end-integration-tests",
    after: introKey,
    title: p(
      "Process integration, cutover, and acceptance evidence",
      "Tích hợp quy trình, chuyển hệ thống và bằng chứng nghiệm thu",
    ),
    passage: bookChapter(9, "Process Integration"),
    focus: p(
      "Trace where a purchasing or production event enables a downstream fulfillment step and affects accounting evidence.",
      "Theo dõi lúc việc mua hoặc sản xuất cho phép bước giao tiếp theo và làm thay đổi bằng chứng kế toán.",
    ),
    theory: [
      [
        p(
          "One event, several legitimate views",
          "Một sự kiện, nhiều góc nhìn hợp lệ",
        ),
        p(
          "A purchase receipt can update warehouse quantities, open purchase requirements and accounting records. Each view keeps its own unit and timing: quantity accepted, availability date, clearing balance and invoice status. Integration makes those views traceable to the same event, not numerically identical.",
          "Một phiếu nhận mua có thể cập nhật lượng kho, lượng chờ giao của đơn mua và hồ sơ kế toán. Mỗi góc nhìn có đơn vị và thời điểm riêng: lượng chấp nhận, ngày dùng được, số dư tài khoản trung gian và trạng thái hóa đơn. Tích hợp giúp truy các góc nhìn về cùng sự kiện, không làm các con số bằng nhau.",
        ),
      ],
      [
        p("Specify a test that can fail", "Nêu phép thử có thể không đạt"),
        p(
          "Write a starting state, role, source reference, action and expected downstream results. Test success and at least one exception such as a rejected receipt, a retry or a missing reference. A successful screen is insufficient if duplicates change inventory or the downstream line has the wrong unit.",
          "Ghi trạng thái ban đầu, vai trò, mã gốc, thao tác và kết quả mong đợi ở bước sau. Thử tình huống đúng và ít nhất một ngoại lệ như từ chối nhận, gửi lại hoặc thiếu mã. Màn hình báo thành công chưa đủ nếu bản ghi trùng làm tồn kho đổi hoặc dòng ở bước sau sai đơn vị.",
        ),
      ],
      [
        p(
          "Cutover compares the same boundaries",
          "Chuyển hệ thống phải đối chiếu cùng phạm vi",
        ),
        p(
          "Before opening the new system, reconcile open orders, stock by location and status, and relevant ledger balances against an agreed baseline on the same date. Record authorized exceptions, who owns reconciliation and what condition stops the rollout. A single matched global total can hide differences by item, site or ledger.",
          "Trước khi mở hệ thống mới, đối chiếu đơn đang mở, tồn theo nơi và trạng thái, cùng số dư sổ liên quan với mốc đã thống nhất tại cùng ngày. Ghi ngoại lệ được duyệt, ai phụ trách đối chiếu và điều kiện phải dừng triển khai. Một tổng toàn công ty khớp có thể che lệch theo hàng, nơi hoặc sổ.",
        ),
      ],
    ],
  },
];

export const integrationSection: TextbookSection = {
  moduleId: "business-information-systems-integration",
  introKey,
  coreKeys: [],
  concepts,
  bookRange: p(
    "Magal and Word, Chs. 6–9: production, warehouse and inventory, material planning, and process integration.",
    "Magal và Word, chương 6–9: sản xuất, kho và hàng tồn, kế hoạch vật tư và tích hợp quy trình.",
  ),
  map: p(
    "Compare make and buy, track location and usability, calculate dated net needs, then verify a workflow across procurement, production, fulfillment and accounting.",
    "So sản xuất với mua ngoài, theo dõi nơi lưu và trạng thái dùng được, tính nhu cầu ròng theo ngày rồi kiểm tra luồng qua mua, sản xuất, giao hàng và kế toán.",
  ),
  review: [
    [
      p(
        "Does authorizing an internal production order prove that finished goods exist?",
        "Duyệt lệnh sản xuất nội bộ có chứng minh đã có thành phẩm không?",
      ),
      p(
        "No. It authorizes work. Confirm actual completion, receipt and usability first.",
        "Không. Lệnh chỉ cho phép làm. Trước hết xác nhận đã sản xuất xong, nhập kho và dùng được.",
      ),
    ],
    [
      p(
        "After a completed internal transfer of four, what should change at the two sites and for the company as a whole?",
        "Sau khi chuyển nội bộ xong bốn đơn vị, tồn ở hai nơi và toàn công ty đổi thế nào?",
      ),
      p(
        "The sending site loses four and the destination gains four; companywide quantity does not rise from this move.",
        "Nơi gửi giảm bốn, nơi nhận tăng bốn. Tổng toàn công ty không tăng do việc chuyển này.",
      ),
    ],
    [
      p(
        "A shipment comes on the 9th but is usable on the 11th. Can it cover a confirmed requirement on the 10th?",
        "Hàng tới ngày 9 nhưng dùng được ngày 11. Có đáp ứng nhu cầu xác nhận ngày 10 không?",
      ),
      p(
        "Not under the stated dates. Use the date it becomes usable, not the arrival date.",
        "Không theo các mốc đã nêu. Dùng ngày có thể sử dụng, không dùng ngày hàng đến.",
      ),
    ],
    [
      p(
        "What must be still true when the same receipt event is retried?",
        "Khi sự kiện nhận hàng được gửi lại, điều gì vẫn phải đúng?",
      ),
      p(
        "Only one valid business movement is posted and the downstream document remains linked once. Check inventory by location and the matching or ledger effect, not just an acknowledgement.",
        "Chỉ ghi một nghiệp vụ hợp lệ, chứng từ ở bước sau chỉ nối một lần. Kiểm tra tồn theo nơi và ảnh hưởng tới đối chiếu hay sổ, không chỉ xem phản hồi đã nhận.",
      ),
    ],
  ],
  practiceSource: p(
    "Use chapters 6–9 by topic and compare the free SAP examples with the self-contained numeric exercise.",
    "Đọc chương 6–9 theo chủ đề rồi đối chiếu ví dụ SAP mở với bài tập có sẵn số liệu.",
  ),
  reviewLinks: [
    bookChapter(7, "Inventory Management"),
    bookChapter(8, "Material Planning"),
    bookChapter(9, "Process Integration"),
    bisOpen.planning,
  ],
};
