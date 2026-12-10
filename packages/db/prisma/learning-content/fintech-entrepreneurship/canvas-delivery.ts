import { fintechLesson, source, sources, t } from "./model";

export const canvasDelivery = [
  fintechLesson({
    key: "locate-the-limiting-stage-in-a-pilot-funnel",
    title: t(
      "Find where eligible customers stop progressing",
      "Tìm bước khiến khách đủ điều kiện không đi tiếp",
    ),
    concept: t(
      "A funnel follows the same cohort through defined events in order. A stage rate is the fraction of the preceding eligible stage reaching the next one. An end-to-end rate uses the original base. Looking at both separates a weak handoff from a small starting group. A drop describes where to investigate, not why it happened.",
      "Phễu theo cùng một nhóm qua các sự kiện đã định theo thứ tự. Tỷ lệ từng bước lấy số đi tiếp chia số đủ điều kiện từ bước trước. Tỷ lệ từ đầu đến cuối dùng nhóm gốc. Xem cả hai để phân biệt một khâu chuyển tiếp yếu với một nhóm đầu vốn nhỏ. Tụt ở đâu cho biết cần xem chỗ đó, chưa chỉ ra nguyên nhân.",
    ),
    method: t(
      "Use one fixed observation window and one customer ID per row. Confirm that each later stage belongs to the previous one. Label cases whose outcome is not due yet. Compute adjacent rates and write the absolute number missing at each step before picking the next test.",
      "Dùng một kỳ quan sát cố định và một mã khách mỗi dòng. Kiểm các trường hợp ở bước sau đều thuộc bước trước. Đánh dấu lượt chưa đến lúc có kết quả. Tính tỷ lệ giữa hai bước liên tiếp và ghi số tuyệt đối không đi tiếp trước khi chọn việc thử.",
    ),
    worked: t(
      "Of 60 eligible shops reached, 30 start, 24 finish the task, and 6 of the 24 accept a scoped pilot. The stage rates are 50%, 80%, and 25%; the end-to-end rate is 6/60 = 10%. The weakest proportional handoff is completion to acceptance. Reach to start loses more shops in number (30 versus 18), so select a test based on which losses are addressable, not by a single rank.",
      "Trong 60 quầy đủ điều kiện đã tiếp cận, 30 bắt đầu, 24 làm xong và 6 trong số 24 đồng ý thử có giới hạn. Tỷ lệ từng bước là 50%, 80% và 25%; từ đầu đến cuối là 6/60 = 10%. Từ làm xong đến đồng ý thử là bước yếu nhất về tỷ lệ. Từ tiếp cận đến bắt đầu lại mất nhiều quầy hơn về số lượng (30 so với 18), nên chọn lần thử theo phần hao hụt có thể xử lý, không chỉ nhìn thứ hạng.",
    ),
    variation: t(
      "If a different cohort supplies the purchase count, the rates do not form a valid sequence. Compare stages only after matching the cohort and timing; otherwise describe the separate samples.",
      "Nếu số mua lấy từ nhóm khác, các tỷ lệ không còn tạo thành một chuỗi đúng. Chỉ so các bước sau khi đã khớp nhóm và thời gian; nếu không, mô tả từng mẫu riêng.",
    ),
    practice: [
      t(
        "In one fixed group, 40 eligible shops were contacted, 20 started, 15 finished, and 3 accepted. Give adjacent and end-to-end rates. Name one check before interpreting the low acceptance step as rejection of price.",
        "Trong một nhóm cố định, đã liên hệ 40 quầy đủ điều kiện, 20 bắt đầu, 15 làm xong và 3 đồng ý. Tính tỷ lệ giữa các bước và toàn phễu. Nêu một điều cần kiểm trước khi cho rằng ít người đồng ý là do giá.",
      ),
      t(
        "20/40 = 50%, 15/20 = 75%, 3/15 = 20%, and 3/40 = 7.5% end to end. Verify whether people who finished were offered the same terms and had authority to make a purchase within the observation window.",
        "20/40 = 50%, 15/20 = 75%, 3/15 = 20%, và 3/40 = 7,5% từ đầu đến cuối. Kiểm người đã làm xong có nhận cùng đề nghị và có quyền quyết mua trong kỳ quan sát không.",
      ),
    ],
    check: [
      t(
        "You know 9 of 36 eligible contacts bought and 18 started. Is 9/36 the purchase rate among starters?",
        "Có 9 trong 36 khách đủ điều kiện đã mua và 18 người bắt đầu. Có phải 9/36 là tỷ lệ mua trong số bắt đầu không?",
      ),
      t(
        "No; 9/36 uses all contacts. The starter rate requires confirming buyers belong to the starter group.",
        "Không; 9/36 tính trên mọi lượt tiếp cận. Muốn tính trên người bắt đầu, phải kiểm người mua có thuộc nhóm đó.",
      ),
      t(
        "Yes; denominators always stay the same at every stage.",
        "Có; mẫu số luôn giống nhau ở mọi bước.",
      ),
      t(
        "Yes; purchasing and starting are the same event.",
        "Có; mua và bắt đầu là một sự kiện.",
      ),
    ],
    explanation: t(
      "A stage rate needs the right preceding group, while the end-to-end rate deliberately retains the original one.",
      "Tỷ lệ từng bước cần đúng nhóm ở bước trước; tỷ lệ toàn phễu mới giữ nguyên nhóm gốc.",
    ),
    minutes: 23,
  }),
  fintechLesson({
    key: "separate-a-manual-pilot-promise-from-scalable-delivery",
    title: t(
      "Check which part of a successful pilot can scale",
      "Kiểm phần nào của đợt thử có thể mở rộng",
    ),
    concept: t(
      "A manual pilot can show whether a delivered outcome is valuable before the delivery method is scalable. A capacity constraint limits what can be served under the current process. A recurring cost estimate must include manual work that was actually required, even if the team expects to automate it later.",
      "Đợt thử làm tay có thể cho thấy kết quả có giá trị trước khi biết cách cung cấp có mở rộng được không. Giới hạn công suất cho biết quy trình hiện tại phục vụ được tới đâu. Ước tính chi phí lặp lại phải tính phần công thủ công thực sự cần, dù nhóm dự định tự động hóa sau.",
    ),
    method: t(
      "List the steps staff performed for each accepted result. Record both minutes and quality checks, then total the recurring effort. Compare against capacity at a realistic busy period. Specify what must be automated or reduced and test continued quality before moving the claim from assumption to evidence.",
      "Liệt kê các bước nhân viên đã làm để có mỗi kết quả đạt. Ghi cả số phút và bước kiểm độ đúng, rồi cộng công lặp lại. So với công suất ở thời điểm bận sát thực tế. Nêu phần cần tự động hóa hoặc giảm công và kiểm chất lượng còn giữ được trước khi chuyển từ giả định sang đã có bằng chứng.",
    ),
    worked: t(
      "A check-first service takes 12 minutes of staff review per merchant each week. One staff member has 240 minutes available for that work. Twenty sites fit under those assumptions; 30 need 360 minutes. Recommending the product to 30 sites on the current process would overcommit the team by 120 minutes, even if customers liked the outcomes.",
      "Dịch vụ có nhân viên rà cần 12 phút cho mỗi quầy mỗi tuần. Một người có 240 phút cho việc đó. Theo giả định, đủ phục vụ 20 quầy; 30 quầy cần 360 phút. Hứa phục vụ 30 quầy theo cách hiện tại sẽ thiếu 120 phút, dù khách thích kết quả.",
    ),
    variation: t(
      "A prototype reduces mechanical work to eight minutes, but the accepted result still requires three minutes of verification. Size capacity with eleven minutes unless verified evidence supports removing that check.",
      "Nguyên mẫu giảm thao tác xuống tám phút, nhưng để kết quả đạt vẫn cần ba phút xác minh. Hãy tính công suất theo 11 phút, trừ khi đã chứng minh có thể bỏ bước kiểm mà vẫn đúng.",
    ),
    practice: [
      t(
        "In a weekly pilot, 18 merchants need 15 minutes of recurring work each. The team has 300 minutes. Compute current headroom and the gap at 25 merchants. If the team promises to serve 25 with the same personnel, what time per merchant at most is compatible with the cap, and what must be retested?",
        "Trong đợt thử hằng tuần, 18 quầy cần 15 phút công lặp lại mỗi quầy. Nhóm có 300 phút. Tính thời gian còn dư hiện tại và phần thiếu nếu có 25 quầy. Muốn hứa phục vụ 25 quầy với cùng nhân sự, thời gian tối đa mỗi quầy là bao nhiêu và phải thử lại điều gì?",
      ),
      t(
        "Current use is 270 minutes, leaving 30. At 25 sites the current process needs 375, so it is short by 75. To fit within 300, the process must average no more than 12 minutes per merchant under the modeled load. Validate on-time verified outputs with the faster process and account for variability before promising the volume.",
        "Hiện dùng 270 phút, còn 30. Với 25 quầy, cách hiện tại cần 375, thiếu 75. Để vừa 300 phút, bình quân không quá 12 phút mỗi quầy ở khối lượng giả định. Thử cách nhanh hơn có cho kết quả đúng, kịp giờ không và tính cả độ dao động trước khi cam kết.",
      ),
    ],
    reading: source(
      sources.feasibility,
      "Running Lean, chapter 4: feasibility and the rollout plan",
      t(
        "Distinguish proof that the outcome is valuable from proof that the team can deliver it at the intended volume.",
        "Tách bằng chứng kết quả có ích khỏi bằng chứng nhóm đủ sức cung cấp ở khối lượng dự kiến.",
      ),
    ),
    check: [
      t(
        "Three shops value a manually checked outcome. What additional evidence supports a higher-volume promise?",
        "Ba quầy đánh giá cao kết quả có người kiểm tay. Cần thêm bằng chứng gì mới hứa phục vụ lượng lớn hơn?",
      ),
      t(
        "A verified capacity and quality test under the higher load.",
        "Phép thử công suất và chất lượng đã kiểm ở lượng cao hơn.",
      ),
      t(
        "The same three shops' compliments, copied into more rows.",
        "Chép lời khen của ba quầy thành nhiều dòng hơn.",
      ),
      t(
        "The automation plan alone, without a trial.",
        "Chỉ kế hoạch tự động hóa, chưa cần thử.",
      ),
    ],
    explanation: t(
      "Customer value and delivery feasibility are different claims. A manual result may support the first but not the second.",
      "Giá trị cho khách và khả năng cung cấp là hai nhận định khác nhau. Kết quả làm tay có thể chứng minh phần đầu nhưng chưa chứng minh phần sau.",
    ),
    minutes: 24,
  }),
];
