import { crowdLesson, t } from "./model";

export const readingOutcomesAlternative = crowdLesson({
  key: "audit-where-alternative-data-is-missing",
  title: t(
    "Check who is missing from a public-data signal",
    "Kiểm tra tín hiệu từ dữ liệu công khai bỏ sót ai",
  ),
  concept: t(
    "A public post can show that a campaign attracted attention. The count also depends on who uses the source, what was collected and whether the campaign was linked to the right page. Unknown is different from zero. A count is not a verified repayment history.",
    "Bài đăng công khai có thể cho thấy một chiến dịch được chú ý. Nhưng số đếm còn phụ thuộc vào ai dùng nguồn đó, dữ liệu nào đã thu được và có nối chiến dịch với đúng trang không. Chưa biết khác với bằng 0. Lượt nhắc tên không phải lịch sử trả nợ đã xác minh.",
  ),
  method: t(
    "Foundry tests a fictional weekly count of mentions as a signal for campaign review. Limit it to public records with a permitted use, captured before the review timestamp; use no personal identities. Separate campaigns with an unambiguous campaign ID and an observable source from campaigns with unavailable records. Within the observable group, keep a confirmed count of zero as zero, not as missing.",
    "Foundry thử số lượt nhắc đến mỗi tuần để hỗ trợ rà soát chiến dịch. Chỉ dùng dữ liệu giả định từ nguồn công khai được phép sử dụng, thu trước ngày rà soát, không đưa danh tính cá nhân vào. Tách chiến dịch nối đúng mã và có thể quan sát nguồn khỏi nhóm không có dữ liệu. Với nguồn đã kiểm tra được, nếu xác nhận không có lượt nhắc nào thì ghi 0, không ghi thiếu.",
  ),
  worked: t(
    "| Source group | Campaigns | Observable | Confirmed zero within observable |\n| --- | ---: | ---: | ---: |\n| Existing organizers | 20 | 18 | 2 |\n| First-time organizers | 20 | 8 | 3 |\n\nCoverage is 90% versus 40%. Filling every missing count with zero would report 4 of 20 existing organizers and 15 of 20 new organizers as having no mention, although only 2 and 3 zeros are verified. This makes source coverage look like evidence about attention. Store a coverage flag and keep the missing count blank. Compare a simple verified-data baseline to a version that adds mentions in the same later cohort, and report reach and errors separately by group. Do not treat low coverage as evidence of low credit quality.",
    "| Nhóm tổ chức | Số chiến dịch | Quan sát được nguồn | Xác nhận 0 lượt trong số quan sát được |\n| --- | ---: | ---: | ---: |\n| Đã từng tổ chức | 20 | 18 | 2 |\n| Lần đầu tổ chức | 20 | 8 | 3 |\n\nĐộ bao phủ là 90% so với 40%. Nếu điền 0 vào mọi ô thiếu, báo cáo sẽ ghi 4 trong 20 đơn vị từng tổ chức và 15 trong 20 đơn vị mới không được nhắc đến, dù chỉ xác nhận được 2 và 3 trường hợp. Cách làm đó biến khác biệt về độ bao phủ thành khác biệt về mức quan tâm. Lưu cờ cho biết có dữ liệu hay không và để trống số đếm chưa biết. Trên cùng nhóm kiểm tra về sau, so cách chỉ dùng thông tin đã xác minh với cách thêm lượt nhắc, rồi báo riêng độ bao phủ và sai sót từng nhóm. Không coi nguồn ít dữ liệu là bằng chứng chất lượng tín dụng thấp.",
  ),
  variationTitle: t(
    "Check where the measurement stopped",
    "Xác định thời điểm ngừng thu thập",
  ),
  variation: t(
    "If a one-week export stops on Tuesday for some campaigns, it is not a comparable week. Share the same collection interval and record lag or outages. If a later export has more mentions because the campaigns have since closed, it cannot replace the earlier decision-time feature.",
    "Nếu tệp gọi là dữ liệu một tuần nhưng với vài chiến dịch chỉ thu đến thứ Ba, không thể so như đã đủ tuần. Hãy dùng cùng khoảng thời gian và ghi độ trễ hoặc lần gián đoạn. Nếu bản xuất sau có thêm lượt nhắc vì chiến dịch đã kết thúc, không dùng nó thay đầu vào tại thời điểm ra quyết định trước đó.",
  ),
  practice: [
    t(
      "A new partner has 16 campaigns, 10 observable, and four verified zeros. Compute coverage and quantify precisely how many zeros would be wrongly added by zero-filling.",
      "Đối tác mới có 16 chiến dịch, quan sát được 10 và xác nhận bốn chiến dịch có 0 lượt. Tính độ bao phủ và cho biết sẽ ghi thêm sai bao nhiêu số 0 nếu thay ô thiếu bằng 0.",
    ),
    t(
      "Coverage is 10 / 16 = 62.5%. Zero-filling adds six unsupported zeros, making ten look like confirmed zeros when only four are known.",
      "Độ bao phủ là 10 / 16 = 62,5%. Điền vào ô thiếu sẽ thêm sáu số 0 không có căn cứ, làm như có mười trường hợp đã xác nhận trong khi chỉ có bốn.",
    ),
  ],
  check: [
    t(
      "A campaign has no stored mention count because the source was unavailable. What should its feature record show?",
      "Chiến dịch không có số lượt nhắc vì không lấy được nguồn. Nên ghi thế nào?",
    ),
    t(
      "A missing count with a reason and a collection timestamp.",
      "Số đếm chưa biết, có lý do và thời điểm thu thập.",
    ),
    t("A verified zero.", "Số 0 đã xác minh."),
    t("A credit default.", "Một khoản vỡ nợ."),
  ],
  minutes: 33,
});
