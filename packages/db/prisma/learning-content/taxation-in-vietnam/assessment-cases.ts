import { p, type Text } from "./sources";

const n = (value: number, vi: boolean) =>
  new Intl.NumberFormat(vi ? "vi-VN" : "en-US", {
    maximumFractionDigits: 4,
  }).format(value);
const amount = (value: number) =>
  p(`${n(value, false)} million VND`, `${n(value, true)} triệu đồng`);
const combined = (values: readonly number[]) =>
  p(
    values.map((v) => n(v, false)).join(" / "),
    values.map((v) => n(v, true)).join(" / "),
  );
export type Case = readonly [prompt: Text, correct: Text, ...wrong: Text[]];
type Cases = { inputs: Text; medium: Case; hard: Case };

export const scenario: Record<string, (i: number) => Cases> = {
  foundations(i) {
    const original = 100 + i * 2,
      wedge = 10 + (i % 4),
      buyer = 2 + (i % 5);
    return {
      inputs: p(
        `In a model, the no-tax price was ${original}. After a hypothetical unit tax of ${wedge} remitted by the seller, the buyer pays ${original + buyer}. Other conditions did not change.`,
        `Trong mô hình, giá trước thuế là ${original}. Sau khoản thu mỗi đơn vị ${wedge} do người bán nộp, người mua trả ${original + buyer}. Các điều kiện khác không đổi.`,
      ),
      medium: [
        p(
          "What does the seller retain per unit?",
          "Người bán thực nhận bao nhiêu mỗi đơn vị?",
        ),
        combined([original + buyer - wedge]),
        combined([original + buyer]),
        combined([original - wedge]),
        combined([original + wedge]),
      ],
      hard: [
        p(
          "Which pair gives the buyer and seller burden, respectively?",
          "Cặp nào lần lượt là phần người mua và người bán chịu?",
        ),
        combined([buyer, wedge - buyer]),
        combined([0, wedge]),
        combined([wedge, 0]),
        combined([buyer, wedge]),
      ],
    };
  },
  customs(i) {
    const value = 100 + i * 20,
      newer = value + 40,
      duty = value * 0.05,
      updated = newer * 0.05;
    return {
      inputs: p(
        `For a December 2026 shipment, accepted value is ${value} million VND, assumed duty is 5%, and VAT is 10% (not eligible for 8%). No other border taxes apply.`,
        `Lô nhập tháng 12/2026 có trị giá chấp nhận ${value} triệu đồng, thuế nhập khẩu giả định 5%, thuế GTGT 10% (không được giảm còn 8%). Không có khoản thu khác tại cửa khẩu.`,
      ),
      medium: [
        p(
          "How much import VAT is due?",
          "Thuế GTGT tại cửa khẩu là bao nhiêu?",
        ),
        amount((value + duty) * 0.1),
        amount(value * 0.1),
        amount(duty),
        amount((value + duty) * 0.08),
      ],
      hard: [
        p(
          `Customs accepts value of ${newer} million. Calculate duty and VAT, in that order (million VND).`,
          `Hải quan chấp nhận trị giá ${newer} triệu đồng. Tính theo thứ tự thuế nhập khẩu và GTGT (triệu đồng).`,
        ),
        combined([updated, (newer + updated) * 0.1]),
        combined([duty, (newer + duty) * 0.1]),
        combined([updated, newer * 0.1]),
        combined([0, newer * 0.1]),
      ],
    };
  },
  excise(i) {
    const base = 50 + i * 10,
      price = base * 1.3,
      add = 26 + i * 13;
    return {
      inputs: p(
        `A licensed karaoke venue in December 2026 charges ${n(price, false)} million VND before VAT, including 30% SCT. Assume standard VAT at 10% with no relief.`,
        `Tháng 12/2026, cơ sở karaoke được cấp phép thu ${n(price, true)} triệu đồng chưa GTGT, đã gồm TTĐB 30%. Áp GTGT 10%, không được giảm.`,
      ),
      medium: [
        p("What is the special consumption tax?", "Thuế TTĐB là bao nhiêu?"),
        amount(base * 0.3),
        amount(price * 0.3),
        amount(base * 0.1),
        amount(price * 0.1),
      ],
      hard: [
        p(
          `Add ${add} million of food sales served with karaoke on the same price basis. What are the revised excise and output VAT (million VND)?`,
          `Thêm ${add} triệu tiền đồ ăn phục vụ kèm karaoke, ghi giá trên cùng cơ sở. Tính TTĐB và GTGT đầu ra mới (triệu đồng).`,
        ),
        combined([((price + add) / 1.3) * 0.3, (price + add) * 0.1]),
        combined([base * 0.3, (price + add) * 0.1]),
        combined([(price + add) * 0.3, (price + add) * 0.1]),
        combined([((price + add) / 1.3) * 0.3, (price + add) * 0.08]),
      ],
    };
  },
  vat(i) {
    const eligible = 150 + i * 10,
      excluded = 50 + i * 5,
      proven = i + 1,
      denied = 0.6;
    const out = eligible * 0.08 + excluded * 0.1;
    return {
      inputs: p(
        `In December 2026, the credit-method seller records ${eligible} million VND of 8%-eligible sales and ${excluded} million excluded at 10%, both before VAT. Documented eligible input VAT is ${proven} million. Two same-day cash purchases from one seller cost 3.3 million VND each including 0.3 million VAT; no exception.`,
        `Tháng 12/2026, bên bán tính theo khấu trừ có doanh số chưa GTGT ${eligible} triệu đủ điều kiện 8% và ${excluded} triệu không được giảm áp 10%. Đầu vào đủ hồ sơ là ${proven} triệu. Hai lần mua cùng người bán, cùng ngày, trả tiền mặt, mỗi lần 3,3 triệu đã gồm 0,3 triệu GTGT; không có ngoại lệ.`,
      ),
      medium: [
        p("What output VAT is reported?", "GTGT đầu ra là bao nhiêu?"),
        amount(out),
        amount((eligible + excluded) * 0.08),
        amount((eligible + excluded) * 0.1),
        amount(eligible * 0.08),
      ],
      hard: [
        p(
          "Compare VAT payable in the case as stated with the amount if both small invoices instead satisfy all payment and other credit conditions (million VND).",
          "So sánh số phải nộp theo dữ kiện ban đầu với số phải nộp nếu cả hai hóa đơn nhỏ đủ điều kiện thanh toán và khấu trừ (triệu đồng).",
        ),
        combined([out - proven, out - proven - denied]),
        combined([out - proven - denied, out - proven - denied]),
        combined([out, out - denied]),
        combined([out - proven, out - proven + denied]),
      ],
    };
  },
  cit(i) {
    const book = 750 + i * 40,
      fine = 15 + i,
      loss = 100 + i * 5,
      paid = 30 + i * 2;
    const base = book + fine - loss,
      tax = base * 0.17;
    return {
      inputs: p(
        `All amounts are million VND. A domestic firm's 2026 book profit is ${book}, after charging a non-deductible fine of ${fine}. An eligible loss of ${loss} is available. It qualifies for 17% and meets the 30% relief conditions. There are no other adjustments.`,
        `Đơn vị triệu đồng. Lợi nhuận kế toán năm 2026 là ${book}, đã tính tiền phạt không được trừ ${fine}. Lỗ được chuyển là ${loss}. Doanh nghiệp trong nước đủ điều kiện thuế suất 17% và giảm thuế 30%, không có điều chỉnh khác.`,
      ),
      medium: [
        p("What is taxable income?", "Thu nhập tính thuế là bao nhiêu?"),
        amount(base),
        amount(book - loss),
        amount(book - fine - loss),
        amount(book + fine + loss),
      ],
      hard: [
        p(
          `The firm provisionally paid ${paid}. What remains after relief and payment?`,
          `Doanh nghiệp đã tạm nộp ${paid} triệu đồng. Sau giảm thuế và trừ số đã nộp, còn bao nhiêu?`,
        ),
        amount(tax * 0.7 - paid),
        amount(tax - paid),
        amount((tax - paid) * 0.7),
        amount(base * 0.2 - paid),
      ],
    };
  },
  pit(i) {
    const wages = 42 + i,
      ins = 2 + (i % 3),
      base = wages - ins - 15.5 - 6.2;
    const monthly = (x: number) =>
      Math.min(x, 10) * 0.05 +
      Math.max(0, Math.min(x - 10, 20)) * 0.1 +
      Math.max(0, Math.min(x - 30, 30)) * 0.2 +
      Math.max(0, Math.min(x - 60, 40)) * 0.3 +
      Math.max(0, x - 100) * 0.35;
    return {
      inputs: p(
        `A November 2026 resident has ${wages} million VND of wages subject to tax before deduction, ${ins} million eligible insurance and one eligible dependent. No other deductions are used.`,
        `Tháng 11/2026, cá nhân cư trú có ${wages} triệu đồng tiền lương chịu thuế trước giảm trừ, ${ins} triệu bảo hiểm đủ điều kiện và một người phụ thuộc. Không có khoản giảm trừ khác.`,
      ),
      medium: [
        p(
          "What is the monthly taxable base?",
          "Thu nhập tính thuế tháng là bao nhiêu?",
        ),
        amount(base),
        amount(base + 6.2),
        amount(base + ins),
        amount(wages - ins),
      ],
      hard: [
        p(
          "Under the 2026 marginal schedule, what is the monthly salary tax?",
          "Tính thuế tiền lương tháng theo biểu lũy tiến năm 2026.",
        ),
        amount(monthly(base)),
        amount(base * 0.35),
        amount(monthly(base + 6.2)),
        amount(monthly(base + ins)),
      ],
    };
  },
  administration(i) {
    const balance = 50 + i * 5,
      newer = balance - 15,
      days = 8 + (i % 6);
    return {
      inputs: p(
        `A December 2026 review confirms ${balance} million VND overdue for ${days} chargeable days. No exception applies, and the daily rate is 0.03%.`,
        `Rà soát tháng 12/2026 xác nhận quá hạn ${balance} triệu đồng trong ${days} ngày phải tính. Không có ngoại lệ, mức theo ngày là 0,03%.`,
      ),
      medium: [
        p(
          "Calculate the initial late-payment amount, in million VND.",
          "Tính tiền chậm nộp của khoảng đầu, đơn vị triệu đồng.",
        ),
        amount(balance * days * 0.0003),
        amount(balance * days * 0.003),
        amount(balance * 0.0003),
        amount(balance * (days - 1) * 0.0003),
      ],
      hard: [
        p(
          `A partial payment leaves ${newer} million for 5 additional chargeable days. What is the total late-payment charge?`,
          `Sau khi nộp một phần, còn ${newer} triệu trong 5 ngày phải tính thêm. Tổng tiền chậm nộp là bao nhiêu?`,
        ),
        amount((balance * days + newer * 5) * 0.0003),
        amount(newer * (days + 5) * 0.0003),
        amount(balance * (days + 5) * 0.0003),
        amount(newer * 5 * 0.0003),
      ],
    };
  },
  reconciliation(i) {
    const output = 50 + i * 3,
      imported = 10 + i,
      domestic = 5 + (i % 5),
      duplicate = 2 + (i % 3);
    return {
      inputs: p(
        `December VAT (million VND): output ${output}; verified import credit ${imported}; domestic VAT recorded ${domestic}, of which ${duplicate} is a duplicate. No other rows.`,
        `GTGT tháng 12 (triệu đồng): đầu ra ${output}; đầu vào khâu nhập đã xác minh ${imported}; đầu vào trong nước ghi sổ ${domestic}, trong đó ${duplicate} bị ghi trùng. Không có dòng khác.`,
      ),
      medium: [
        p(
          "What is the corrected VAT payable?",
          "Số GTGT phải nộp sau sửa là bao nhiêu?",
        ),
        amount(output - imported - domestic + duplicate),
        amount(output - imported - domestic),
        amount(output - domestic + duplicate),
        amount(output - imported + domestic - duplicate),
      ],
      hard: [
        p(
          "Import documentation is unavailable by this reporting cutoff. On these facts, what VAT is payable and what already-paid import VAT remains in customs records (million VND)?",
          "Đến mốc lập hồ sơ này chưa có chứng từ khấu trừ khâu nhập. Theo dữ kiện, GTGT phải nộp trên tờ khai và GTGT đã nộp vẫn ghi ở hải quan lần lượt là bao nhiêu (triệu đồng)?",
        ),
        combined([output - domestic + duplicate, imported]),
        combined([output - imported - domestic + duplicate, imported]),
        combined([output - domestic + duplicate, 0]),
        combined([output - domestic, imported]),
      ],
    };
  },
};
