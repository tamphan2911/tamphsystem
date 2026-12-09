import { p, type TeachingUnit } from "./ml-teaching-types";

export const mlTeachingSecond = {
  bayes: {
    concept: "bayes-rule",
    title: p(
      "Trace a smoothed Naive Bayes decision",
      "Tính từng bước dự báo Naive Bayes có làm trơn",
    ),
    problem: p(
      "A lender wants to triage applications based on two binary signals: previous late payment and missing paperwork. Class 1 means the first payment was missed. Class 0 means it was not. Bernoulli Naive Bayes estimates the chance of those signals separately within each class. It combines the class frequency, evidence that a signal is present, and evidence that the other signal is absent. A '0' input is a known absence in this table, not an unfilled value.",
      "Bên cho vay muốn phân loại hồ sơ dựa trên hai dấu hiệu có/không: từng trả trễ và thiếu giấy tờ. Nhãn 1 nghĩa là đã trễ kỳ trả đầu; nhãn 0 nghĩa là không trễ. Naive Bayes dạng Bernoulli ước lượng xác suất từng dấu hiệu trong từng lớp, rồi kết hợp tỷ lệ lớp với bằng chứng có dấu hiệu này và không có dấu hiệu kia. Số 0 ở cột dấu hiệu nghĩa là đã xác nhận không có, không phải ô chưa điền.",
    ),
    table: {
      headers: [
        p("Class", "Nhãn"),
        p("Training loans", "Số hồ sơ huấn luyện"),
        p("Previously late", "Từng trả trễ"),
        p("Missing paperwork", "Thiếu giấy tờ"),
      ],
      rows: [
        ["0", "4", "1", "0"],
        ["1", "2", "2", "1"],
      ],
    },
    steps: [
      p(
        "Start with the class proportions: P(class 0)=4/6 and P(class 1)=2/6. In a binary column, add one hypothetical occurrence to each possible value. Then P(signal present | class)=(number present+1)/(class size+2); for absence use (number absent+1)/(class size+2). This avoids a zero factor simply because a combination was not observed in a small sample.",
        "Bắt đầu từ tỷ lệ lớp: P(nhãn 0)=4/6 và P(nhãn 1)=2/6. Với cột có hai giá trị, cộng giả định một lượt vào mỗi giá trị. Khi đó P(có dấu hiệu | lớp) = (số hồ sơ có + 1)/(số hồ sơ của lớp + 2). Nếu xét không có, dùng (số hồ sơ không có + 1)/(số hồ sơ của lớp + 2). Cách này tránh nhân với 0 chỉ vì mẫu nhỏ chưa gặp một tổ hợp.",
      ),
      p(
        "For a new loan with a previous late payment and complete paperwork, use P(late present) and P(paperwork missing absent). For class 0 the two factors are 2/6 and 5/6, so its score is (4/6)(2/6)(5/6)=5/27. For class 1 the factors are 3/4 and 2/4, so its score is (2/6)(3/4)(2/4)=1/8. The formula multiplies likelihoods within each class, not across the entire training set.",
        "Hồ sơ mới từng trả trễ nhưng đủ giấy tờ. Dùng xác suất có dấu hiệu trễ và xác suất không thiếu giấy tờ. Với lớp 0, hai thừa số là 2/6 và 5/6, nên điểm là (4/6)(2/6)(5/6)=5/27. Với lớp 1, hai thừa số là 3/4 và 2/4, nên điểm là (2/6)(3/4)(2/4)=1/8. Các xác suất dấu hiệu đều tính trong từng lớp chứ không lấy trên cả tập.",
      ),
      p(
        "The larger score is for class 0. Dividing each score by their sum gives P(class 1 | evidence) = 27/67, about 0.40 in this model. For many features, sums of logarithms avoid numerical underflow. Validate the probability scale and error costs on separate loans before using this probability to schedule reviews.",
        "Lớp 0 có điểm cao hơn. Chia từng điểm cho tổng hai điểm cho P(nhãn 1 | dữ kiện) = 27/67, khoảng 0,40 theo mô hình. Với nhiều biến, cộng log xác suất để tránh tích quá nhỏ không biểu diễn được. Trước khi dùng xác suất để phân công rà soát, kiểm tra độ sát của xác suất và chi phí dự báo sai trên tập hồ sơ riêng.",
      ),
    ],
    boundary: p(
      "The independence assumption is conditional on the class. Copying the same late-payment flag into two columns would count nearly the same evidence twice, and could make probabilities too extreme. If paperwork status is genuinely unknown, decide how to handle missingness rather than treating it as known complete.",
      "Giả định độc lập là sau khi đã biết lớp. Chép cùng dấu hiệu trả trễ sang hai cột khiến mô hình gần như tính một bằng chứng hai lần và có thể đẩy xác suất về quá gần 0 hoặc 1. Nếu thật sự chưa biết tình trạng giấy tờ, phải có cách xử lý ô thiếu thay vì tự coi hồ sơ đã đủ.",
    ),
    exercise: p(
      "Use the same counts, but the new loan is both previously late and missing paperwork. Which class has the larger score?",
      "Giữ nguyên số liệu huấn luyện, nhưng hồ sơ mới vừa từng trả trễ vừa thiếu giấy tờ. Lớp nào có điểm cao hơn?",
    ),
    answer: p(
      "Class 0 scores (4/6)(2/6)(1/6)=1/27. Class 1 scores (2/6)(3/4)(2/4)=1/8. The decision flips to class 1; the absence term in the first example mattered.",
      "Lớp 0 có điểm (4/6)(2/6)(1/6)=1/27. Lớp 1 có điểm (2/6)(3/4)(2/4)=1/8. Dự báo đổi sang lớp 1. Xác suất của dấu hiệu không xuất hiện trong ví dụ đầu có ảnh hưởng đến kết quả.",
    ),
    choices: [
      p("Class 1: 1/8 is greater than 1/27.", "Lớp 1: 1/8 lớn hơn 1/27."),
      p(
        "Class 0: it always wins because its prior is higher.",
        "Lớp 0: tỷ lệ ban đầu cao hơn nên luôn thắng.",
      ),
      p(
        "Neither: missing paperwork makes the class-0 score exactly zero after smoothing.",
        "Không lớp nào: sau làm trơn, thiếu giấy tờ vẫn khiến điểm lớp 0 bằng 0.",
      ),
    ],
    worksheet: {
      title: p(
        "The evidence of an absent signal",
        "Bằng chứng khi dấu hiệu không xuất hiện",
      ),
      setup: p(
        "Class 0 has 6 loans: 1 signal X present, 2 signal Y present. Class 1 has 4 loans: X present on 3 and Y present on all 4. Use empirical class frequencies and add-one smoothing for the binary signals.",
        "Lớp 0 có 6 hồ sơ: 1 có X, 2 có Y. Lớp 1 có 4 hồ sơ: 3 có X và cả 4 có Y. Lấy tỷ lệ lớp trong mẫu và làm trơn cộng một cho các dấu hiệu nhị phân.",
      ),
      tasks: [
        p(
          "Write Python to compute unnormalized scores for X present and Y absent. Report the numerator and denominator of each factor.",
          "Viết Python tính điểm trước chuẩn hóa khi có X và không có Y. Ghi tử số và mẫu số của từng thừa số.",
        ),
        p(
          "Repeat with Y present. Explain how omitting the absence term changes the first comparison.",
          "Làm lại khi có Y. Giải thích nếu bỏ xác suất không có Y thì so sánh ban đầu thay đổi ra sao.",
        ),
      ],
      checks: [
        p(
          "Y absent: class 0 scores (6/10)(2/8)(5/8)=0.09375; class 1 scores (4/10)(4/6)(1/6)≈0.04444. Y present: 0.05625 versus about 0.22222. Without the Y-absent term class 1 would lead 0.26667 to 0.15.",
          "Không có Y: lớp 0 được (6/10)(2/8)(5/8)=0,09375; lớp 1 được (4/10)(4/6)(1/6)≈0,04444. Có Y: 0,05625 so với khoảng 0,22222. Bỏ xác suất không có Y thì lớp 1 sẽ dẫn 0,26667 so với 0,15.",
        ),
      ],
    },
    source: [
      "scikit-learn: Bernoulli Naive Bayes",
      "https://scikit-learn.org/stable/modules/naive_bayes.html#bernoulli-naive-bayes",
      p(
        "Find how Bernoulli and multinomial models treat a feature that did not occur.",
        "Đối chiếu cách Bernoulli và multinomial xử lý dấu hiệu không xuất hiện.",
      ),
    ],
  },
  svm: {
    concept: "margin",
    title: p(
      "Separate decision score, class, and margin",
      "Phân biệt điểm quyết định, nhãn dự báo và biên",
    ),
    problem: p(
      "A fitted linear support-vector classifier scores a loan with f(x)=w·x+b. In this example all inputs are already on the scale used during training, and we examine scores without fitting a new model. A positive score predicts +1; a negative score predicts −1. A score of zero is a boundary and needs an explicit tie rule. The magnitude of a decision score is not a probability, and it is not a distance in feature space without accounting for the norm of w.",
      "Máy véc-tơ hỗ trợ tuyến tính đã huấn luyện cho mỗi hồ sơ một điểm f(x)=w·x+b. Ở đây các đầu vào đã theo đúng thang đo huấn luyện; ta đọc kết quả chứ không huấn luyện lại. Điểm dương dự báo +1, điểm âm dự báo −1. Điểm 0 nằm trên đường phân cách và cần quy tắc xử lý. Độ lớn của điểm không phải xác suất. Muốn tính khoảng cách trong không gian biến còn phải chia cho độ dài của w.",
    ),
    table: {
      headers: [
        p("Loan", "Hồ sơ"),
        p("Score f(x)", "Điểm f(x)"),
        p("Known class y", "Nhãn thật y"),
        p("Functional margin y·f(x)", "Biên có dấu y·f(x)"),
      ],
      rows: [
        ["A", "2", "1", "2"],
        ["B", "-0.4", "-1", "0.4"],
        ["C", "0.8", "-1", "-0.8"],
        ["D", "-1", "-1", "1"],
      ],
    },
    steps: [
      p(
        "Multiply the score by the true label. A correctly classified point has positive product. C has positive score but negative true class, so the product is negative and the predicted class is wrong. B is correctly classified even though its margin is below one.",
        "Nhân điểm với nhãn thật. Phân loại đúng thì tích dương. C có điểm dương nhưng nhãn thật âm, nên tích âm và dự báo sai. B được dự báo đúng dù biên nhỏ hơn 1.",
      ),
      p(
        "Compute the hinge loss max(0,1−y·f(x)). The four losses are 0, 0.6, 1.8 and 0. B costs something in the objective, because the classifier labels it correctly but not with the preferred margin. D is exactly on the unit margin and incurs zero loss. Training balances these penalties against keeping the separating rule from becoming unnecessarily complex.",
        "Tính hàm mất mát hinge: max(0,1−y·f(x)). Bốn giá trị là 0; 0,6; 1,8 và 0. B vẫn bị phạt vì dự báo đúng nhưng chưa đạt biên mong muốn. D vừa chạm biên đơn vị, không bị phạt. Khi huấn luyện, mô hình cân đối các mức phạt với yêu cầu không làm quy tắc phân loại phức tạp quá mức.",
      ),
      p(
        "If ||w||=2, the signed geometric distance from the boundary is f(x)/2. For B this is −0.2, whereas its functional margin is +0.4. Dividing also lets you compare geometric positions rather than comparing arbitrary scores from two fitted models. Select feature scaling and penalty C on validation, not by inspecting the final test.",
        "Nếu ||w||=2 thì khoảng cách hình học có dấu tới đường phân cách là f(x)/2. Với B, khoảng cách là −0,2, còn biên có dấu tính theo nhãn thật là +0,4. Phép chia cho biết vị trí hình học, thay vì so trực tiếp hai điểm trên các thang khác nhau. Chọn thang đo biến và hệ số phạt C trên tập kiểm định, không nhìn vào tập kiểm tra cuối.",
      ),
    ],
    boundary: p(
      "A point on the decision boundary is not the same as a point on the unit margin. A kernel can change the representation and boundary shape, but a large absolute score still does not establish probability calibration. If the operation needs probabilities, validate calibration separately.",
      "Điểm trên đường phân cách khác điểm nằm đúng biên đơn vị. Hàm nhân có thể đổi cách biểu diễn và hình dạng đường phân cách, nhưng điểm có độ lớn cao vẫn không chứng minh xác suất đã được hiệu chỉnh. Nếu cần xác suất để ra quyết định, kiểm định độ sát của xác suất riêng.",
    ),
    exercise: p(
      "A new labeled row has score −0.2 and class +1. What are its classification status and hinge loss?",
      "Hồ sơ mới đã biết nhãn có điểm −0,2 và nhãn thật +1. Mô hình dự báo đúng hay sai, và hinge loss là bao nhiêu?",
    ),
    answer: p(
      "It predicts −1 and is wrong. The functional margin is −0.2, and the loss is 1−(−0.2)=1.2.",
      "Mô hình dự báo −1 nên sai. Biên có dấu là −0,2, mất mát là 1−(−0,2)=1,2.",
    ),
    choices: [
      p("Wrong class; hinge loss 1.2.", "Sai nhãn; mất mát 1,2."),
      p("Correct class; hinge loss 0.8.", "Đúng nhãn; mất mát 0,8."),
      p("Wrong class; hinge loss 0.", "Sai nhãn; mất mát 0."),
    ],
    worksheet: {
      title: p(
        "Diagnose small and negative margins",
        "Phân tích biên nhỏ và biên âm",
      ),
      setup: p(
        "Rows (score, known label): A (1.5,+1), B (0.8,+1), C (−0.1,+1), D (−2,−1), E (0,−1). Treat score 0 as class −1 in this worksheet.",
        "Các dòng (điểm, nhãn thật): A (1,5;+1), B (0,8;+1), C (−0,1;+1), D (−2;−1), E (0;−1). Trường hợp điểm 0, quy ước dự báo nhãn −1.",
      ),
      tasks: [
        p(
          "Write Python to output predicted label, functional margin and hinge loss for each row. Keep the three outputs in that order.",
          "Viết Python in nhãn dự báo, biên có dấu và hinge loss cho từng dòng, theo đúng thứ tự đó.",
        ),
        p(
          "Identify correctly classified rows that still incur loss. Explain the score-zero boundary.",
          "Chỉ ra trường hợp phân loại đúng mà vẫn bị phạt. Giải thích trường hợp điểm 0.",
        ),
      ],
      checks: [
        p(
          "Margins: 1.5, 0.8, −0.1, 2, 0. Losses: 0, 0.2, 1.1, 0, 1. B and E classify correctly but have positive loss.",
          "Biên: 1,5; 0,8; −0,1; 2; 0. Mất mát: 0; 0,2; 1,1; 0; 1. B và E dự báo đúng nhưng mất mát dương.",
        ),
      ],
    },
  },
  trees: {
    concept: "impurity",
    title: p(
      "Evaluate a tree split without averaging unequal groups",
      "Đánh giá cách tách cây khi hai nhánh có số hồ sơ khác nhau",
    ),
    problem: p(
      "A shallow tree routes each loan either to a low-balance branch or to a high-balance branch. Its target is whether the first payment was missed. At a node, Gini impurity is 1−Σp², where p is the class proportion inside that node. A candidate split should be scored by the impurity expected for a randomly chosen row after the split. That is why large branches count more. Keep these counts from a single training set and compare alternatives before pruning.",
      "Cây nông đưa mỗi khoản vay về nhánh dư nợ thấp hoặc dư nợ cao. Nhãn cần dự báo là trễ kỳ trả đầu hay không. Tại một nút, độ hỗn tạp Gini là 1−Σp², trong đó p là tỷ lệ từng lớp tại chính nút đó. Khi đánh giá cách tách, hãy nghĩ đến độ hỗn tạp của nhánh mà một hồ sơ chọn ngẫu nhiên sẽ rơi vào. Nhánh có nhiều hồ sơ phải được tính trọng số lớn hơn. Dùng cùng một tập huấn luyện để so các cách tách trước khi cắt tỉa cây.",
    ),
    table: {
      headers: [
        p("Group", "Nhóm"),
        p("Not missed", "Không trễ"),
        p("Missed", "Trễ"),
        p("Total", "Tổng"),
      ],
      rows: [
        [p("Parent", "Nút cha"), "6", "4", "10"],
        [p("Split A: left", "Cách A: nhánh trái"), "3", "0", "3"],
        [p("Split A: right", "Cách A: nhánh phải"), "3", "4", "7"],
        [p("Split B: left", "Cách B: nhánh trái"), "5", "1", "6"],
        [p("Split B: right", "Cách B: nhánh phải"), "1", "3", "4"],
      ],
    },
    steps: [
      p(
        "The parent impurity is 1−(6/10)²−(4/10)²=0.48. Split A has a pure left branch (Gini 0) and a mixed right branch: 1−(3/7)²−(4/7)²=24/49. Weight by the branch sizes, so A's post-split impurity is 3/10×0+7/10×24/49=12/35≈0.343. The drop is about 0.137.",
        "Gini nút cha bằng 1−(6/10)²−(4/10)²=0,48. Cách A có nhánh trái thuần nhất (Gini 0), còn nhánh phải bằng 1−(3/7)²−(4/7)²=24/49. Lấy trọng số theo số hồ sơ: Gini sau tách của A là 3/10×0+7/10×24/49=12/35≈0,343. Mức giảm khoảng 0,137.",
      ),
      p(
        "For B the left Gini is 1−(5/6)²−(1/6)²=5/18, and the right Gini is 1−(1/4)²−(3/4)²=3/8. Combine 6/10×5/18+4/10×3/8=19/60≈0.317. B wins on the training criterion because its drop, about 0.163, is larger.",
        "Với B, Gini trái là 1−(5/6)²−(1/6)²=5/18; Gini phải là 1−(1/4)²−(3/4)²=3/8. Gộp theo trọng số được 6/10×5/18+4/10×3/8=19/60≈0,317. Theo tiêu chí huấn luyện, B tốt hơn vì Gini giảm khoảng 0,163, nhiều hơn A.",
      ),
      p(
        "An unweighted average would favor A because it gives the tiny pure branch the same vote as the larger mixed branch. Do not let that shortcut select your split. After fitting, choose complexity using validation and compare a shallow tree with a deeper one. A small leaf can look pure by chance even if the split conforms to the formula.",
        "Nếu lấy trung bình không trọng số, A lại có vẻ tốt hơn vì nhánh thuần nhất nhỏ được tính ngang nhánh lớn còn lẫn nhãn. Không dùng cách đó để chọn điểm tách. Sau khi huấn luyện, chọn độ phức tạp trên tập kiểm định bằng cách so cây nông với cây sâu hơn. Lá có ít hồ sơ có thể tình cờ thuần nhất dù cách tính đúng.",
      ),
    ],
    boundary: p(
      "For a numeric predictor, publish the inequality (for instance, x ≤ t goes left) and the rule for missing inputs. If a minimum leaf size disallows a candidate, reject it before scoring. A branch definition can explain a prediction path but does not prove that crossing the threshold causes a missed payment.",
      "Với biến số, ghi rõ bất đẳng thức, chẳng hạn x ≤ t đi sang trái, và cách xử lý hồ sơ thiếu dữ liệu. Nếu một cách tách vi phạm số hồ sơ tối thiểu mỗi lá thì loại trước khi chấm. Đường đi trong cây giải thích cách dự báo, không chứng minh vượt ngưỡng là nguyên nhân trả trễ.",
    ),
    exercise: p(
      "Set the minimum leaf size to four. Of the same candidates A and B, which can be used?",
      "Quy định mỗi lá có ít nhất bốn hồ sơ. Trong đúng hai cách A và B, dùng được cách nào?",
    ),
    answer: p(
      "Only B. Its leaves have six and four cases; A has a three-case leaf.",
      "Chỉ B. Hai lá của B có sáu và bốn hồ sơ; A có một lá chỉ ba hồ sơ.",
    ),
    choices: [
      p("Only B.", "Chỉ B."),
      p(
        "Only A because its left leaf is pure.",
        "Chỉ A vì lá trái thuần nhất.",
      ),
      p(
        "Both, since each parent has ten rows.",
        "Cả hai vì nút cha có mười hồ sơ.",
      ),
    ],
    worksheet: {
      title: p(
        "Score and audit two alternative splits",
        "Tính điểm và kiểm tra hai cách tách",
      ),
      setup: p(
        "Ten loans contain 6 class-0 and 4 class-1 rows. Split X: left (2,0), right (4,4). Split Y: left (3,1), right (3,3). Keep the class order (0,1).",
        "Mười hồ sơ gồm 6 nhãn 0 và 4 nhãn 1. Cách X: trái (2,0), phải (4,4). Cách Y: trái (3,1), phải (3,3). Mỗi cặp ghi theo thứ tự nhãn (0,1).",
      ),
      tasks: [
        p(
          "Write a Python function for weighted Gini, compare X and Y, and report the drop from the parent. Reject candidates with either leaf below three.",
          "Viết hàm Python tính Gini có trọng số, so X và Y, rồi báo Gini giảm bao nhiêu so với nút cha. Loại nếu một lá có dưới ba hồ sơ.",
        ),
        p(
          "Explain why the raw impurity criterion and the leaf-size rule can point to different choices.",
          "Giải thích vì sao điểm Gini và quy định kích thước lá có thể dẫn đến hai lựa chọn khác nhau.",
        ),
      ],
      checks: [
        p(
          "Parent 0.48; X 0.40 (drop 0.08), Y 0.45 (drop 0.03). X wins by training impurity alone, but only Y satisfies the leaf-size rule.",
          "Nút cha 0,48; X là 0,40 (giảm 0,08), Y là 0,45 (giảm 0,03). Chỉ theo Gini thì X thắng, nhưng chỉ Y đáp ứng quy định số hồ sơ mỗi lá.",
        ),
      ],
    },
  },
  ensembles: {
    concept: "out-of-bag",
    title: p(
      "Build an out-of-bag report with a coverage column",
      "Lập báo cáo ngoài mẫu bootstrap, có ghi số hồ sơ được đánh giá",
    ),
    problem: p(
      "A random forest fits many trees to bootstrap samples: each tree draws training rows with replacement. For one training loan, an out-of-bag (OOB) vote can come only from a tree that did not draw that loan. The policy team wants a quick check before opening a final, later cohort. In a tiny forest some loans receive no OOB votes, so record coverage before interpreting the error.",
      "Rừng ngẫu nhiên huấn luyện nhiều cây trên các mẫu bootstrap: mỗi cây lấy hồ sơ huấn luyện có hoàn lại. Với một hồ sơ, chỉ cây chưa lấy hồ sơ đó mới được bỏ phiếu ngoài mẫu bootstrap (OOB). Nhóm muốn kiểm tra sơ bộ trước khi mở tập hồ sơ kỳ sau. Với ít cây, có hồ sơ không nhận phiếu nào, nên cần báo số hồ sơ được đánh giá trước khi diễn giải tỷ lệ sai.",
    ),
    table: {
      headers: [
        p("Loan", "Hồ sơ"),
        p("Known label", "Nhãn thật"),
        p("OOB vote from tree 1", "Phiếu OOB cây 1"),
        p("OOB vote from tree 2", "Phiếu OOB cây 2"),
        p("OOB vote from tree 3", "Phiếu OOB cây 3"),
      ],
      rows: [
        ["A", "0", "—", "0", "—"],
        ["B", "1", "0", "—", "1"],
        ["C", "1", "—", "—", "1"],
        ["D", "0", "—", "—", "—"],
      ],
    },
    steps: [
      p(
        "A dash marks a tree that used that loan in training. Never treat it as a class-0 vote. A has one eligible vote, class 0; C has one, class 1. For B the votes tie. In this exercise, settle an equal vote in favor of class 0; a real project should publish and test its own tie rule before looking at final results.",
        "Dấu gạch nghĩa là cây đã dùng hồ sơ khi huấn luyện. Không tính dấu gạch là phiếu nhãn 0. A có một phiếu hợp lệ, nhãn 0; C có một phiếu, nhãn 1. B hòa phiếu. Bài này quy ước hòa thì chọn nhãn 0. Khi làm thật, công bố và kiểm tra quy tắc hòa trước khi xem kết quả cuối.",
      ),
      p(
        "D has no eligible votes, so do not invent an OOB prediction for D. Among the three covered loans, A and C are correct and B is wrong: OOB error is 1/3. Coverage is 3/4 of the original rows. If D were counted as a correct negative, the reported error would improve to 1/4 without any evidence about D.",
        "D không có phiếu hợp lệ nên không đưa ra dự báo OOB cho D. Trong ba hồ sơ được đánh giá, A và C đúng, B sai: tỷ lệ sai OOB là 1/3. Có kết quả cho 3/4 hồ sơ ban đầu. Nếu tự tính D là dự báo đúng nhãn 0, tỷ lệ sai sẽ đẹp hơn thành 1/4 dù chưa có bằng chứng về D.",
      ),
      p(
        "Growing more trees generally gives each training row more chances to be omitted, but the OOB sample still belongs to the training period. Compare the locked forest with a simple baseline on the later cohort. Check whether missed cases concentrate among products or origination months; a single aggregate error can hide that failure.",
        "Tăng số cây thường tạo thêm cơ hội để mỗi hồ sơ không được lấy vào một cây nào đó. Tuy nhiên dữ liệu OOB vẫn thuộc giai đoạn huấn luyện. Chốt rừng rồi so với mô hình đơn giản trên đợt hồ sơ kỳ sau. Kiểm tra ca bỏ sót có tập trung ở loại sản phẩm hay tháng giải ngân nào không; một tỷ lệ sai chung có thể che khuất vấn đề.",
      ),
    ],
    boundary: p(
      "Out-of-bag evaluation is indexed by training row, not by future time or borrower identity. Several loans from one borrower can still look very similar across trees. For claims about future or unseen borrowers, set up time or group separation and leave that evaluation untouched until model choices are locked.",
      "Đánh giá OOB tách theo dòng huấn luyện, không bảo đảm tách theo thời gian hay theo khách. Nhiều khoản vay của cùng một khách vẫn có thể rất giống nhau giữa các cây. Muốn kết luận cho kỳ sau hoặc khách mới, hãy tách theo thời gian hoặc theo nhóm và không mở tập đánh giá cho tới khi chốt mô hình.",
    ),
    exercise: p(
      "A fourth tree gives D an eligible vote of 0 and gives no eligible votes for A, B or C. What are the new OOB error and coverage?",
      "Cây thứ tư cho D một phiếu hợp lệ nhãn 0, còn A, B, C không có thêm phiếu. Tỷ lệ sai OOB và số hồ sơ có kết quả đổi thành bao nhiêu?",
    ),
    answer: p(
      "One of four covered loans is wrong (B). OOB error is 1/4 and coverage is now 4/4.",
      "Trong bốn hồ sơ có kết quả, chỉ B sai. Tỷ lệ sai OOB là 1/4 và đã đánh giá được 4/4 hồ sơ.",
    ),
    choices: [
      p("Error 1/4; coverage 4/4.", "Sai 1/4; có kết quả 4/4."),
      p("Error 1/3; coverage 4/4.", "Sai 1/3; có kết quả 4/4."),
      p("Error 0; coverage 3/4.", "Sai 0; có kết quả 3/4."),
    ],
    worksheet: {
      title: p(
        "Count covered loans before reporting forest error",
        "Đếm hồ sơ được đánh giá trước khi báo tỷ lệ sai của rừng",
      ),
      setup: p(
        "Known labels: A=0, B=1, C=0, D=1. Eligible vote lists: A=[1], B=[1,1], C=[], D=[1,0]. Break ties toward 0. Empty lists have no OOB prediction.",
        "Nhãn thật: A=0, B=1, C=0, D=1. Danh sách phiếu hợp lệ: A=[1], B=[1,1], C=[], D=[1,0]. Hòa thì chọn 0. Không dự báo OOB khi danh sách rỗng.",
      ),
      tasks: [
        p(
          "Write Python returning prediction or None per loan, number with votes, and error among covered cases. Handle a batch with no eligible votes.",
          "Viết Python trả dự báo hoặc None cho từng hồ sơ, số hồ sơ có phiếu và tỷ lệ sai trong nhóm đó. Xử lý cả trường hợp không hồ sơ nào có phiếu.",
        ),
        p(
          "An additional tree votes 0 on C and 1 on D. Recalculate without changing the tie rule.",
          "Một cây nữa bỏ phiếu 0 cho C và 1 cho D. Tính lại, giữ nguyên quy tắc hòa.",
        ),
      ],
      checks: [
        p(
          "Initially [1,1,None,0]; coverage 3/4 and error 2/3. After the extra votes [1,1,0,1]; coverage 4/4 and error 1/4.",
          "Ban đầu [1,1,None,0]; có kết quả 3/4, sai 2/3. Thêm phiếu được [1,1,0,1]; có kết quả 4/4, sai 1/4.",
        ),
      ],
    },
    source: [
      "scikit-learn: OOB errors for random forests",
      "https://scikit-learn.org/stable/auto_examples/ensemble/plot_ensemble_oob.html",
      p(
        "Use the example to relate the number of trees to a training-period diagnostic.",
        "Đối chiếu số lượng cây với chỉ số chẩn đoán trong giai đoạn huấn luyện.",
      ),
    ],
  },
} satisfies Record<string, TeachingUnit>;
