import { readingSection, type Locale } from "../reading-structure";
import { statisticalLearningPdf } from "./machine-learning-remaster-types";
import { p } from "./module-kit";
import type { Text } from "./types";

type Foundation = {
  definition: Text;
  mechanism: Text;
  limits: Text;
  page: number;
  reading: Text;
};

export const mlTheoryFirst = {
  "learning-paradigms": {
    definition: p(
      "Statistical learning uses data to estimate patterns or relationships. An observation is the unit represented by one example. Features are its measured inputs; the target is the outcome the model should predict. Supervised learning trains on examples with known targets; unsupervised learning looks for structure without a supplied target.",
      "Học thống kê dùng dữ liệu để ước lượng quy luật hoặc mối liên hệ. Một quan sát là đơn vị được biểu diễn bằng một ví dụ. Đặc trưng là thông tin đầu vào đo được; biến mục tiêu là kết quả cần dự báo. Học có giám sát dùng ví dụ đã biết kết quả để huấn luyện; học không giám sát tìm cấu trúc khi không có sẵn biến mục tiêu.",
    ),
    mechanism: p(
      "Define the observation, prediction time and outcome window first. A numerical target usually calls for regression; a category calls for classification. A probability of belonging to a class is still part of a classification task. Learn from outcomes known at training time. Use validation data to choose the method and a separate test to check performance against a simple baseline.",
      "Trước hết xác định đơn vị quan sát, lúc dự báo và khoảng thời gian ghi nhận kết quả. Mục tiêu là đại lượng số thì thường dùng hồi quy; là nhóm phân loại thì dùng phân lớp. Dự báo xác suất thuộc nhóm vẫn là bài toán phân lớp. Chỉ huấn luyện với kết quả đã biết lúc đó. Dùng tập kiểm định để chọn phương pháp rồi dùng tập kiểm tra riêng để so kết quả với một phương án chuẩn đơn giản.",
    ),
    limits: p(
      "A useful model can generalize to unseen examples under comparable conditions. A high score obtained with future information or repeated observations across splits does not show generalization. Clusters may suggest patterns but do not automatically identify known classes or causes.",
      "Mô hình hữu ích có thể áp dụng cho ví dụ chưa gặp trong điều kiện tương đương. Điểm cao do dùng trước thông tin tương lai hoặc để cùng quan sát lọt vào nhiều tập không chứng minh được khả năng đó. Cụm có thể gợi ý quy luật, nhưng không tự xác định nhóm đã biết hay nguyên nhân.",
    ),
    page: 35,
    reading: p(
      "ISLP §2.1.4, Supervised Versus Unsupervised Learning. For one example, identify what is observed and whether a target is supplied.",
      "ISLP mục 2.1.4, học có giám sát và không giám sát (tiếng Anh). Chọn một ví dụ, chỉ ra dữ liệu quan sát và xem có sẵn biến mục tiêu không.",
    ),
  },
  "linear-line": {
    definition: p(
      "Linear regression models a numerical response as an intercept plus weighted inputs. The coefficient of an input is its predicted change per one-unit increase, holding the other inputs fixed. A residual is the observed value minus the prediction.",
      "Hồi quy tuyến tính biểu diễn kết quả dạng số bằng hệ số chặn cộng các đầu vào đã nhân hệ số. Hệ số của một đầu vào cho biết dự báo thay đổi bao nhiêu khi đầu vào tăng một đơn vị và các đầu vào khác giữ nguyên. Phần dư bằng giá trị quan sát trừ giá trị dự báo.",
    ),
    mechanism: p(
      "Ordinary least squares chooses coefficients that minimize the sum of squared residuals on the training data. Squaring keeps positive and negative errors from canceling and penalizes large misses more. Fitting estimates the coefficients; predicting substitutes new inputs into the fitted equation. A residual cannot be computed for a new case until its actual outcome is known.",
      "Bình phương tối thiểu thông thường chọn hệ số sao cho tổng bình phương phần dư trên tập huấn luyện nhỏ nhất. Bình phương tránh sai số dương và âm triệt tiêu nhau, đồng thời phạt sai số lớn mạnh hơn. Khớp mô hình là ước lượng hệ số; dự báo là thay đầu vào mới vào phương trình đã khớp. Chưa biết kết quả thật của ca mới thì chưa tính được phần dư.",
    ),
    limits: p(
      "A simple equation makes units and directions easy to inspect, but it cannot represent every curved or changing relationship. Large errors can dominate the fit. A coefficient is an association under the model, not automatically a causal effect. Check errors outside the training sample and flag extrapolation.",
      "Phương trình đơn giản giúp kiểm tra đơn vị và chiều tác động dự báo, nhưng không biểu diễn được mọi quan hệ cong hay thay đổi theo thời gian. Sai số lớn có thể chi phối kết quả khớp. Hệ số mô tả mối liên hệ trong mô hình, không mặc nhiên là tác động nhân quả. Kiểm tra sai số ngoài mẫu huấn luyện và ghi rõ khi dự báo ngoài phạm vi dữ liệu đã thấy.",
    ),
    page: 78,
    reading: p(
      "ISLP Chapter 3 opening, Linear Regression. Note what type of response the chapter models and distinguish prediction from explaining coefficient meaning.",
      "ISLP phần mở đầu Chương 3, hồi quy tuyến tính (tiếng Anh). Ghi loại kết quả chương này mô hình hóa và phân biệt dự báo với diễn giải hệ số.",
    ),
  },
  "logistic-log-odds": {
    definition: p(
      "Binary logistic regression models the probability of an event, not a continuous amount. It first produces a linear score z. That score is the log of the odds, not a probability. Odds compare the probability of the event with the probability of its complement.",
      "Hồi quy logistic nhị phân ước tính xác suất một sự kiện, không dự báo độ lớn của một đại lượng. Trước hết mô hình tính điểm tuyến tính z. Để hiểu điểm này, lấy xác suất xảy ra chia cho xác suất không xảy ra; tỷ số đó gọi là odds. Điểm z là logarit tự nhiên của odds, không phải xác suất.",
    ),
    mechanism: p(
      "Convert z to odds with exp(z), or directly to probability with 1 / (1 + exp(-z)). At z = 0, the odds are one and the probability is one half. Fit the coefficients using the observed event labels; choose the operational threshold separately. Raising the threshold can change labels without changing any predicted probability.",
      "Từ z, tính odds bằng exp(z) hoặc tính thẳng xác suất bằng 1 / (1 + exp(-z)). Khi z = 0, odds bằng 1: hai khả năng xảy ra và không xảy ra có xác suất bằng nhau. Dùng nhãn đã quan sát để ước lượng hệ số; chọn ngưỡng ra quyết định riêng. Nâng ngưỡng có thể đổi nhãn dự báo mà không làm đổi xác suất.",
    ),
    limits: p(
      "The transformation keeps predictions between zero and one. It does not guarantee accurate probabilities or a good decision rule. The standard model assumes an additive linear relationship on the log-odds scale; nonlinear effects may need explicit terms. Check calibration and decision costs on data not used to fit or select the rule.",
      "Phép biến đổi giữ kết quả trong khoảng từ 0 đến 1, nhưng không bảo đảm xác suất dự báo sát thực tế hay ngưỡng đã chọn là phù hợp. Trong mô hình chuẩn, mỗi đầu vào đóng góp một số hạng tuyến tính vào logarit của odds. Nếu mối liên hệ có dạng cong, có thể cần thêm biến biến đổi. Dùng dữ liệu riêng để kiểm tra xác suất dự báo có sát tần suất thực tế không và quyết định theo ngưỡng đó tốn bao nhiêu chi phí.",
    ),
    page: 149,
    reading: p(
      "ISLP §4.3.1, The Logistic Model, equations 4.3 and 4.4. Use the two equations to distinguish probability, odds, and log-odds.",
      "ISLP mục 4.3.1, mô hình logistic (tiếng Anh), công thức 4.3 và 4.4. Dựa vào hai công thức để phân biệt xác suất, odds và logarit của odds.",
    ),
  },
  "neighbors-example-based": {
    definition: p(
      "K-nearest neighbors (KNN) predicts from the k training observations closest to a new one under a chosen distance. It is supervised: the stored neighbors have known labels or values. The distance and feature scales determine which points are nearest; k sets how many are used.",
      "Với một quan sát mới, phương pháp k láng giềng gần nhất (KNN) dự báo dựa trên k quan sát gần nó nhất trong tập huấn luyện. Đây là học có giám sát vì các quan sát lưu lại có nhãn hoặc giá trị đã biết. Cách tính khoảng cách và thang đo của các biến quyết định những điểm nào ở gần nhất; k cho biết dùng bao nhiêu điểm.",
    ),
    mechanism: p(
      "Transform the features using rules fitted on training data, compute distances and order the stored observations. For classification use votes; for regression use an average of nearby responses. A weighted vote gives nearer examples more influence. Select k, scaling and tie handling before evaluating on test data.",
      "Biến đổi đặc trưng theo quy tắc đã học trên tập huấn luyện, tính khoảng cách rồi xếp thứ tự các quan sát đã lưu. Với phân lớp, dùng phiếu của các láng giềng; với hồi quy, lấy trung bình kết quả của chúng. Khi tính phiếu có trọng số, láng giềng gần hơn có ảnh hưởng lớn hơn. Chọn k, cách đổi thang đo và cách xử lý hòa trước khi đánh giá trên tập kiểm tra.",
    ),
    limits: p(
      "KNN can represent local patterns without a single global equation. Prediction can be expensive on a large training set, and irrelevant or large-scale features can distort distance. A unanimous vote from distant neighbors does not show that the prediction is reliable.",
      "KNN mô tả được quy luật cục bộ mà không cần một phương trình chung cho mọi quan sát. Dự báo có thể chậm khi tập huấn luyện lớn, và biến ít liên quan hoặc có thang đo lớn có thể làm sai lệch khoảng cách. Các láng giềng ở xa dù bỏ phiếu giống nhau cũng chưa chứng minh dự báo đáng tin.",
    ),
    page: 46,
    reading: p(
      "ISLP §2.2.3, K-nearest neighbors discussion. Trace how a label is produced after the nearest observations are selected.",
      "ISLP mục 2.2.3, phần k láng giềng gần nhất (tiếng Anh). Theo dõi cách chọn nhãn sau khi đã xác định những quan sát gần nhất.",
    ),
  },
  "bayes-bayes-rule": {
    definition: p(
      "Naive Bayes is a classifier that updates class probabilities after observing features. The prior is the class probability before seeing those features. The likelihood is the probability of the observed features given a particular class. The posterior is the class probability after seeing them. Reversing the condition changes the quantity.",
      "Naive Bayes là phương pháp phân lớp cập nhật xác suất thuộc từng lớp sau khi quan sát các đặc trưng. Xác suất tiên nghiệm là xác suất thuộc lớp trước khi xem đặc trưng. Likelihood trả lời câu hỏi: nếu đã biết lớp, ta có bao nhiêu khả năng quan sát thấy các đặc trưng này? Xác suất hậu nghiệm trả lời theo chiều ngược lại: khi đã thấy đặc trưng, xác suất thuộc lớp đó là bao nhiêu?",
    ),
    mechanism: p(
      "For each class, multiply its prior by the likelihood of the evidence under that class. Normalize by the sum of these weights over all classes. Naive Bayes simplifies the likelihood by multiplying feature terms conditional on a class. For a binary feature in the Bernoulli model, absence contributes one minus the probability of presence. Smoothing can prevent a small sample's zero count from giving a whole class zero weight.",
      "Với từng lớp, lấy xác suất tiên nghiệm nhân xác suất quan sát các dấu hiệu nếu thuộc lớp đó. Sau đó chia cho tổng các tích của mọi lớp. Naive Bayes đơn giản hóa bước tính xác suất của nhiều dấu hiệu bằng cách nhân các xác suất riêng khi đã biết lớp. Trong mô hình Bernoulli, dấu hiệu không xuất hiện có xác suất bằng một trừ xác suất xuất hiện. Làm trơn giúp tránh việc một số đếm bằng 0 trong mẫu nhỏ làm trọng số cả lớp bằng 0.",
    ),
    limits: p(
      "The factorization makes estimation simple and can work well with many features. It assumes independence within each class, not independence in the pooled data. Similar signals can count the same evidence twice and produce overly confident probabilities. A good ranking does not establish good calibration.",
      "Cách tách thành tích giúp ước lượng đơn giản và có thể dùng với nhiều đặc trưng. Giả định là các dấu hiệu độc lập trong từng lớp, không phải độc lập trên dữ liệu gộp. Dấu hiệu gần như trùng nhau có thể khiến cùng một bằng chứng được tính hai lần và xác suất trở nên quá cực đoan. Xếp hạng tốt không chứng minh xác suất dự báo khớp tần suất thực tế.",
    ),
    page: 167,
    reading: p(
      "ISLP §4.4.4, Naive Bayes. Identify the condition under which the feature likelihoods are multiplied and explain why it refers to a particular class.",
      "ISLP mục 4.4.4, Naive Bayes (tiếng Anh). Tìm giả định cho phép nhân xác suất của các đặc trưng và giải thích vì sao giả định đó xét trong từng lớp.",
    ),
  },
  "svm-margin": {
    definition: p(
      "A support vector classifier uses a boundary to distinguish classes. A linear boundary is the set of points whose score is zero. The sign of the score chooses the side; the magnitude of the raw score is not a probability. A support vector is a training observation that helps determine the fitted boundary.",
      "Bộ phân lớp vectơ hỗ trợ dùng một ranh giới để phân biệt các lớp. Với mô hình tuyến tính, ranh giới gồm các điểm có điểm số bằng 0. Dấu của điểm số cho biết điểm nằm phía nào; độ lớn của điểm số thô không phải xác suất. Vectơ hỗ trợ là quan sát huấn luyện có vai trò xác định ranh giới đã khớp.",
    ),
    mechanism: p(
      "A maximal-margin separator chooses a boundary with the largest gap to the nearest training examples on either side when the classes are separable. A soft margin permits some violations so overlapping data can be modeled. For a nonzero weight vector, dividing the raw score by the length of that vector yields signed perpendicular distance in the feature space used to fit the model.",
      "Khi tách được hai lớp, bộ phân lớp cực đại biên chọn ranh giới có khoảng cách tới các quan sát gần nhất ở hai phía lớn nhất. Biên mềm cho phép một số vi phạm để xử lý dữ liệu chồng lấn. Nếu vectơ trọng số khác 0, lấy điểm số thô chia độ dài vectơ đó sẽ được khoảng cách vuông góc có dấu trong không gian đặc trưng đã dùng để khớp mô hình.",
    ),
    limits: p(
      "A margin can make the decision less sensitive to small changes, but feature scaling matters. A kernel can enable a curved boundary; it adds tuning choices and makes interpretation less direct. Compare against a simpler classifier on held-out data, and assess calibration separately when probabilities are required.",
      "Biên rộng có thể giúp quyết định ít nhạy với thay đổi nhỏ, nhưng vẫn phụ thuộc cách đổi thang đo đặc trưng. Hàm nhân có thể tạo ranh giới cong, đổi lại có thêm tham số cần chọn và khó diễn giải hơn. So với bộ phân lớp đơn giản trên tập để riêng. Nếu cần xác suất, kiểm tra độ khớp xác suất riêng.",
    ),
    page: 377,
    reading: p(
      "ISLP §9.1.3, The Maximal Margin Classifier. Use Figure 9.2 to compare a boundary that merely separates the points with one chosen for its margin.",
      "ISLP mục 9.1.3, bộ phân lớp cực đại biên (tiếng Anh). Dùng Hình 9.2 để so đường chỉ vừa tách được các điểm với đường được chọn theo độ rộng biên.",
    ),
  },
  "trees-split": {
    definition: p(
      "A decision tree partitions data by a sequence of tests. A split sends each observation to a child node; a leaf supplies the final prediction. A regression tree predicts a numerical response. A classification tree predicts a class or uses the class proportions in a leaf to estimate probabilities.",
      "Cây quyết định chia dữ liệu bằng một chuỗi phép kiểm tra. Mỗi phép chia đưa quan sát vào một nút con; nút lá cho kết quả dự báo cuối. Cây hồi quy dự báo giá trị dạng số. Cây phân lớp dự báo nhãn hoặc dùng tỷ lệ các lớp ở lá để ước tính xác suất.",
    ),
    mechanism: p(
      "A regression tree under squared loss predicts the mean training response in each leaf. To choose a split, compare the total squared errors from both children with the parent's error. For classification, a split can instead reduce a measure of class mixture such as Gini impurity. Growing a tree recursively repeats the chosen splitting procedure within each child.",
      "Cây hồi quy dùng sai số bình phương thì dự báo trung bình kết quả huấn luyện trong từng lá. Để chọn phép chia, so tổng sai số bình phương ở cả hai nút con với sai số tại nút cha. Với phân lớp, có thể chọn phép chia làm giảm độ trộn lớp, chẳng hạn độ không thuần nhất Gini. Phát triển cây đệ quy là lặp lại quy trình chọn phép chia bên trong từng nút con.",
    ),
    limits: p(
      "A small tree is easy to trace and can model different rules in different regions. A deep tree can fit noise and change substantially with small data changes. Minimum leaf size and pruning constrain complexity; evaluate them without tuning on the final test.",
      "Cây nhỏ dễ lần theo và có thể dùng quy tắc khác nhau ở các vùng khác nhau. Cây sâu có thể khớp cả nhiễu và đổi nhiều khi dữ liệu thay đổi ít. Cỡ lá tối thiểu và cắt tỉa giúp giới hạn độ phức tạp. Không dùng tập kiểm tra cuối để chọn các thiết lập đó.",
    ),
    page: 338,
    reading: p(
      "ISLP §8.1.1, Regression Trees. Explain why a new observation receives a region's prediction rather than a separate fitted slope.",
      "ISLP mục 8.1.1, cây hồi quy (tiếng Anh). Giải thích vì sao quan sát mới nhận dự báo của cả vùng chứ không có hệ số dốc riêng.",
    ),
  },
  "ensembles-bagging": {
    definition: p(
      "An ensemble combines several fitted models. Bagging fits them on bootstrap training samples, drawn with replacement, and aggregates their predictions. A random forest is a tree ensemble that also considers only a random subset of features at each split.",
      "Mô hình tổ hợp kết hợp nhiều mô hình đã khớp. Bagging khớp từng mô hình trên mẫu bootstrap lấy có hoàn lại từ tập huấn luyện rồi gộp dự báo. Rừng ngẫu nhiên tổ hợp nhiều cây và chỉ xét một tập con đặc trưng lấy ngẫu nhiên ở mỗi nút chia.",
    ),
    mechanism: p(
      "For numerical predictions take the average. For a classification hard vote choose the most frequent predicted class; averaging probabilities is a different rule. A training row left out of a particular bootstrap sample can be evaluated by that tree as an out-of-bag observation. Feature subsampling can make trees less alike, so averaging can reduce variance more effectively.",
      "Dự báo số thì lấy trung bình. Khi phân lớp bằng bỏ phiếu cứng, chọn nhãn được dự báo nhiều nhất; lấy trung bình xác suất là quy tắc khác. Quan sát huấn luyện không được rút vào mẫu bootstrap của một cây có thể dùng để đánh giá cây đó như quan sát ngoài mẫu bootstrap. Lấy ngẫu nhiên tập con đặc trưng giúp các cây bớt giống nhau, nhờ đó lấy trung bình có thể giảm biến động tốt hơn.",
    ),
    limits: p(
      "An ensemble can be more stable than one tree, but cannot repair shared leakage or a biased target. More trees cost computation and make the full prediction harder to trace. Out-of-bag performance does not replace a later test when time, repeated borrowers or another dependency changes the evaluation question.",
      "Tổ hợp có thể ổn định hơn một cây, nhưng không sửa được thông tin rò rỉ hay biến mục tiêu bị lệch mà mọi cây cùng dùng. Nhiều cây tốn thêm tính toán và khiến dự báo khó lần theo hơn. Kết quả ngoài mẫu bootstrap không thay thế tập kiểm tra về sau nếu thời gian, người vay lặp lại hoặc quan hệ phụ thuộc khác làm đổi câu hỏi đánh giá.",
    ),
    page: 353,
    reading: p(
      "ISLP §8.2.2, Random Forests. Compare the feature choices at a random-forest split with those available in bagging.",
      "ISLP mục 8.2.2, rừng ngẫu nhiên (tiếng Anh). So các đặc trưng được xét tại một nút chia của rừng ngẫu nhiên với bagging.",
    ),
  },
} satisfies Record<string, Foundation>;

export function mlTheoryBody(
  theory: Foundation,
  original: string,
  lang: Locale,
) {
  return [
    readingSection(
      p("Definition and scope", "Định nghĩa và phạm vi"),
      theory.definition[lang],
      lang,
    ),
    readingSection(
      p("How the model works", "Mô hình hoạt động thế nào?"),
      theory.mechanism[lang],
      lang,
    ),
    readingSection(
      p("Advantages and limits", "Ưu điểm và giới hạn"),
      theory.limits[lang],
      lang,
    ),
    readingSection(
      p("Textbook reading", "Đọc giáo trình"),
      `[${p("Open the assigned passage", "Mở phần cần đọc")[lang]}](${statisticalLearningPdf}#page=${theory.page}): ${theory.reading[lang]}`,
      lang,
    ),
    original,
  ].join("\n\n");
}
