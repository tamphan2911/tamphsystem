import { createHash } from "node:crypto";
import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { p, taxCourseId, type Text } from "./sources";

type Problem = {
  prompt: Text;
  result: number | Text;
  aliases?: readonly string[];
};
type Check = readonly [
  prompt: Text,
  yes: readonly [Text, Text],
  no: readonly [Text, Text],
];
const n = (en: string, vi: string) =>
  p(
    `All amounts are in million VND. Give the amount only, rounded to at most three decimals; no thousands separators. ${en}`,
    `Đơn vị: triệu đồng. Chỉ nhập số tiền, làm tròn tối đa ba chữ số thập phân; không dùng dấu phân cách hàng nghìn. ${vi}`,
  );
const word = (
  en: string,
  vi: string,
  result: Text,
  aliases: readonly string[] = [],
): Problem => ({ prompt: p(en, vi), result, aliases });
const check = (en: string, vi: string, yes: Check[1], no: Check[2]): Check => [
  p(en, vi),
  yes,
  no,
];

export const taxProblems = {
  foundations(i: number): Problem {
    if (i === 0)
      return word(
        "Which principle compares who ultimately bears the burden with the person legally obliged to remit? Give the two-word English term.",
        "Nguyên lý nào xác định ai thực sự chịu thuế, phân biệt với người theo luật phải nộp? Ghi tên khái niệm.",
        p("economic incidence", "gánh nặng kinh tế"),
        ["tax incidence", "gánh nặng thuế", "phân bổ gánh nặng thuế"],
      );
    if (i % 3 === 1) {
      const base = 800 + 100 * i;
      return {
        prompt: n(
          `An ordinary residential plot is wholly within quota with a statutory tax base of ${base} and no exemption. At 0.03%, calculate annual non-agricultural land-use tax.`,
          `Thửa đất ở nằm hoàn toàn trong hạn mức, giá tính theo quy định ${base}, không được miễn. Thuế suất 0,03%; tính thuế sử dụng đất phi nông nghiệp hằng năm.`,
        ),
        result: base * 0.0003,
      };
    }
    const base = 1000 + 100 * i;
    return {
      prompt: n(
        `A residential property registration has an established registration-fee base of ${base} and no exemption. Compute the fee at 0.5%.`,
        `Đăng ký nhà đất có căn cứ tính lệ phí trước bạ ${base}, không được miễn. Tính lệ phí theo mức 0,5%.`,
      ),
      result: base * 0.005,
    };
  },
  customs(i: number): Problem {
    const value = 6000 + 100 * i;
    return i % 2 === 0
      ? {
          prompt: n(
            `An FCA declaration starts at USD ${value}, with USD 900 qualifying carriage and USD 100 insurance to the first Vietnamese border not in the price. A separate USD 200 domestic leg is outside the base. The declaration FX is 25,000 VND/USD and the assumed duty rate 5%. Compute import duty.`,
            `Tờ khai nhập FCA có giá ${value} USD; chưa gồm cước 900 USD và bảo hiểm 100 USD thuộc diện cộng đến cửa khẩu nhập đầu tiên. Chặng nội địa riêng 200 USD không tính vào trị giá. Tỷ giá tờ khai 25.000 đồng/USD, thuế suất giả định 5%. Tính thuế nhập khẩu.`,
          ),
          result: (value + 1000) * 0.025 * 0.05,
        }
      : {
          prompt: n(
            `An export CIF invoice totals USD ${value}, including USD 700 international freight and USD 100 insurance, both substantiated. Customs FX is 25,000 VND/USD; the bank settlement FX is 24,800. At an assumed 2%, compute export duty.`,
            `Hóa đơn xuất CIF ${value} USD gồm cước quốc tế 700 USD và bảo hiểm 100 USD có chứng từ. Tỷ giá hải quan 25.000 đồng/USD; tỷ giá thanh toán 24.800. Thuế suất giả định 2%. Tính thuế xuất khẩu.`,
          ),
          result: (value - 800) * 0.025 * 0.02,
        };
  },
  excise(i: number): Problem {
    const rateBase = 100 + 10 * i;
    const price = (rateBase * 1.35).toFixed(2);
    if (i % 2 === 0)
      return {
        prompt: n(
          `A producer's fixed-price agent has sold taxable goods for ${price} before VAT, including SCT at 35%. No other price components. Agency commission is 5; verified deductible input SCT on sold units is 7. Calculate domestic SCT after deduction.`,
          `Đại lý bán đúng giá đã bán hàng chịu thuế với doanh thu ${price.replace(".", ",")} chưa GTGT, có TTĐB 35%, không có cấu phần giá khác. Hoa hồng 5; TTĐB đầu vào đủ điều kiện của hàng đã bán là 7. Tính TTĐB nội địa sau khấu trừ.`,
        ),
        result: rateBase * 0.35 - 7,
      };
    const litres = 100 + i * 10;
    return {
      prompt: n(
        `A uniform 500 L lot carries 50 of SCT paid at import. Complete evidence supports a refund for ${litres} L of material used in actual exports. What is the SCT refund attributable to those exports?`,
        `Lô nhập đồng nhất 500 lít đã nộp TTĐB 50. Hồ sơ đủ điều kiện hoàn cho ${litres} lít nguyên liệu dùng trong hàng thực xuất. Tính TTĐB được hoàn cho phần này.`,
      ),
      result: litres * 0.1,
    };
  },
  vat(i: number): Problem {
    const eligible = 90 + 5 * i;
    const standard = 30 + 10 * i;
    const input = 1 + i;
    return {
      prompt: n(
        `In December 2026, sales of ${eligible} qualify for 8%; sales of ${standard} are excluded and correctly taxed at 10%. Both are before VAT. Valid, bank-paid input VAT is ${input}. Two other invoices at 3.24 each including VAT, same supplier same day, were paid in cash with no exception. No carry-in. Calculate VAT payable.`,
        `Tháng 12/2026, doanh thu ${eligible} chịu 8%, doanh thu ${standard} không được giảm, áp đúng 10%; đều chưa GTGT. Thuế đầu vào đủ điều kiện và đã chuyển khoản là ${input}. Hai hóa đơn khác giá 3,24 mỗi hóa đơn đã gồm thuế, cùng người bán cùng ngày, trả tiền mặt và không có ngoại lệ. Không có số chuyển kỳ trước. Tính GTGT phải nộp.`,
      ),
      result: eligible * 0.08 + standard * 0.1 - input,
    };
  },
  cit(i: number): Problem {
    const profit = 400 + 20 * i;
    const loan = 100 + 10 * i;
    return {
      prompt: n(
        `The company booked profit ${profit} after a non-deductible penalty of 12 and a full year of interest at 24% on ${loan} borrowed from an unrelated individual. The ordinary 20% Civil Code limit applies, all other evidence is valid, and charter capital is fully paid. Eligible loss 30, CIT rate 20%; no incentives. Compute CIT before installments.`,
        `Lợi nhuận kế toán ${profit} đã trừ tiền phạt không được trừ 12 và lãi cả năm 24% trên khoản vay ${loan} từ cá nhân không liên kết. Áp giới hạn 20% thông thường theo Bộ luật Dân sự, đủ chứng từ còn lại, đã góp đủ vốn. Lỗ được chuyển 30, thuế suất TNDN 20%, không ưu đãi. Tính thuế TNDN trước tạm nộp.`,
      ),
      result: (profit + 12 + loan * 0.04 - 30) * 0.2,
    };
  },
  pit(i: number): Problem {
    const employment = 1480 + 10 * i;
    const rent = 1120 + 20 * i;
    return i % 2 === 0
      ? {
          prompt: n(
            `For 2026, a resident's employment income before deductions is ${employment}. Verified insurance is 44, no dependants, self deduction 186. The person also receives 80 cash dividend in November, taxable at 5%. Give the combined liability of these two categories before withholding, using the 2026 annual wage bands.`,
            `Năm 2026, cá nhân cư trú có thu nhập chịu thuế từ lương ${employment} trước giảm trừ. Bảo hiểm đủ điều kiện 44, không người phụ thuộc, giảm trừ bản thân 186. Tháng 11 nhận thêm 80 cổ tức tiền mặt chịu thuế 5%. Tính tổng thuế phát sinh của hai nhóm trước khấu trừ, dùng biểu lũy tiến năm 2026 cho lương.`,
          ),
          result: 246 + (employment - 44 - 186 - 1200) * 0.35 + 4,
        }
      : {
          prompt: n(
            `A resident's only 2026 business income is ordinary property letting (not lodging) with annual rental turnover ${rent}. The amended VND 1 billion threshold applies and the resident qualifies for the 30% business PIT reduction. Compute rental PIT after relief; exclude VAT.`,
            `Cá nhân cư trú năm 2026 chỉ có hoạt động kinh doanh là cho thuê bất động sản thông thường, không lưu trú, doanh thu năm ${rent}. Áp ngưỡng 1 tỷ đã sửa đổi và cá nhân đủ điều kiện giảm 30% thuế TNCN kinh doanh. Tính TNCN cho thuê sau giảm, không tính GTGT.`,
          ),
          result: (rent - 1000) * 0.05 * 0.7,
        };
  },
  administration(i: number): Problem {
    const principal = 50 + 10 * i;
    return {
      prompt: n(
        `The ordinary late-payment rate is 0.03% per chargeable day. A verified overdue principal of ${principal} applies for 10 days, followed by 5 days on 20 after partial payment. Calculate the late charge (not a fine). `,
        `Tiền chậm nộp tính 0,03% mỗi ngày phải tính. Nợ gốc quá hạn ${principal} trong 10 ngày, sau đó còn 20 trong 5 ngày vì đã nộp một phần. Tính tiền chậm nộp, không tính tiền phạt.`,
      ),
      result: (principal * 10 + 20 * 5) * 0.0003,
    };
  },
  reconciliation(i: number): Problem {
    const gross = 11 * (10 + i);
    const netImport = 21 + i;
    if (i % 2 === 0)
      return {
        prompt: n(
          `December VAT file: ordinary 10% sales ${gross} including VAT, zero-rated verified export, eligible import VAT ${netImport} and eligible domestic VAT 3. Prior-year VAT refund of 5 settles an old receivable. No opening balance or grounds for cash refund. Give the positive amount of input credit to carry forward.`,
          `Hồ sơ GTGT tháng 12: doanh thu chịu 10% là ${gross} đã gồm GTGT, hàng xuất đủ điều kiện 0%, thuế GTGT khâu nhập được trừ ${netImport} và mua trong nước được trừ 3. Tiền hoàn năm trước 5 tất toán khoản phải thu cũ. Không có số đầu kỳ hay căn cứ hoàn tiền. Tính số thuế GTGT được chuyển kỳ sau (ghi số dương).`,
        ),
        result: netImport + 3 - gross / 11,
      };
    const sold = 600 + 10 * i;
    return {
      prompt: n(
        `A manufacturer has 1,000 uniform finished units costing 240 in total before any refund. It sells only ${sold} units. A current refund of 12 specifically offsets cost of the sold units; collection of a prior-year 6 refund settles a previous receivable. Calculate adjusted cost of goods sold.`,
        `Doanh nghiệp có 1.000 thành phẩm đồng nhất, tổng giá vốn trước hoàn thuế 240; chỉ bán ${sold} sản phẩm. Thuế được hoàn kỳ này 12 xác định ghi giảm giá vốn hàng bán; thu tiền hoàn kỳ trước 6 chỉ tất toán khoản phải thu cũ. Tính giá vốn hàng bán sau điều chỉnh.`,
      ),
      result: (240 * sold) / 1000 - 12,
    };
  },
} satisfies Record<string, (i: number) => Problem>;

export type TaxPool = keyof typeof taxProblems;
const checks: Record<TaxPool, readonly Check[]> = {
  foundations: [
    check(
      "Which entries can correctly appear in a property-tax policy memo? Select both.",
      "Những nội dung nào đúng trong bản phân tích thuế tài sản? Chọn cả hai.",
      [
        p(
          "Annual land-use taxes are distinct from registration fees.",
          "Thuế sử dụng đất hằng năm khác lệ phí trước bạ.",
        ),
        p(
          "Deferral can ease cash pressure without permanently exempting high-value property.",
          "Hoãn nộp có thể giảm khó khăn tiền mặt mà không miễn vĩnh viễn bất động sản giá trị cao.",
        ),
      ],
      [
        p(
          "Registration fees are collected every year on the full market value.",
          "Lệ phí trước bạ thu hằng năm trên toàn bộ giá thị trường.",
        ),
        p(
          "Any proposal mentioned in a classroom is an enacted tax.",
          "Đề xuất nêu trong bài học là thuế đã có hiệu lực.",
        ),
      ],
    ),
  ],
  customs: [
    check(
      "Which statements distinguish trade terms from customs valuation? Select both.",
      "Những nhận định nào phân biệt đúng điều kiện giao hàng và trị giá hải quan? Chọn cả hai.",
      [
        p(
          "CIF risk generally transfers on board at origin.",
          "Theo CIF, rủi ro thường chuyển khi hàng lên tàu tại cảng đi.",
        ),
        p(
          "For an export CIF valuation, remove substantiated international freight and insurance beyond the Vietnamese export border.",
          "Khi tính trị giá hàng xuất CIF, loại cước và bảo hiểm quốc tế có căn cứ ngoài cửa khẩu xuất Việt Nam.",
        ),
      ],
      [
        p(
          "The payment rate always replaces the customs FX rate.",
          "Tỷ giá thanh toán luôn thay tỷ giá hải quan.",
        ),
        p(
          "CIF requires risk to stay with the seller to destination.",
          "Theo CIF, bên bán chịu rủi ro đến cảng đích.",
        ),
      ],
    ),
    check(
      "A container is handed to a carrier at an inland terminal. The seller should pay main freight and buy insurance. Select both sound statements.",
      "Container được giao cho người chuyên chở tại bến nội địa. Bên bán phải trả cước chính và mua bảo hiểm. Chọn cả hai nhận định đúng.",
      [
        p(
          "CIP fits the stated arrangement.",
          "CIP phù hợp với cách giao hàng đã nêu.",
        ),
        p(
          "The actual handover and named destination should both be specified.",
          "Cần xác định cả điểm giao cho người chuyên chở và nơi đến.",
        ),
      ],
      [
        p(
          "Paying main freight means the seller necessarily holds transit risk to destination.",
          "Bên bán trả cước chính thì luôn chịu rủi ro đến nơi đến.",
        ),
        p(
          "FOB is required for all container traffic.",
          "Mọi lô hàng container bắt buộc áp FOB.",
        ),
      ],
    ),
  ],
  excise: [
    check(
      "A manufacturer consigns part of output to a fixed-price agent and exports another part. Select both correct checks.",
      "Nhà sản xuất gửi một phần hàng cho đại lý bán đúng giá và xuất khẩu một phần. Chọn cả hai bước kiểm tra đúng.",
      [
        p(
          "Reconcile actual sales by the agent, not just dispatch.",
          "Đối chiếu lượng đại lý bán thực tế, không chỉ lượng đã gửi.",
        ),
        p(
          "Test refund eligibility for taxable input in products actually exported.",
          "Kiểm tra điều kiện hoàn cho nguyên liệu chịu thuế nằm trong hàng thực xuất.",
        ),
      ],
      [
        p(
          "Subtract agency commission from the fixed selling price used for excise.",
          "Trừ hoa hồng khỏi giá bán đúng giá khi xác định TTĐB.",
        ),
        p(
          "Claim the same input as both a refund and a domestic deduction.",
          "Vừa xin hoàn vừa khấu trừ trong nước cùng một phần đầu vào.",
        ),
      ],
    ),
  ],
  vat: [
    check(
      "Select both correct entries for a VAT evidence checklist.",
      "Chọn cả hai mục đúng trong bảng kiểm tra chứng từ GTGT.",
      [
        p(
          "Group ordinary same-day purchases below the threshold from one seller.",
          "Cộng các khoản mua thông thường dưới ngưỡng từ cùng một người bán trong ngày.",
        ),
        p(
          "Compare the payment threshold with VAT-inclusive amounts.",
          "So ngưỡng thanh toán với giá đã gồm GTGT.",
        ),
      ],
      [
        p(
          "An issued wrong rate is always cured by silently editing the ledger.",
          "Mọi hóa đơn đã lập sai thuế suất đều chỉ cần sửa sổ mà không lưu hồ sơ.",
        ),
        p(
          "All 10% goods automatically fell to 8% in December 2026.",
          "Mọi hàng hóa chịu 10% đều tự động xuống 8% tháng 12/2026.",
        ),
      ],
    ),
  ],
  cit: [
    check(
      "Select both defensible corporate tax reconciliation steps.",
      "Chọn cả hai bước hợp lý để đối chiếu thuế TNDN.",
      [
        p(
          "Add back a booked administrative penalty where non-deductible.",
          "Cộng lại khoản phạt hành chính đã ghi chi phí nhưng không được trừ.",
        ),
        p(
          "Test whether non-bank business loan interest exceeds the applicable legal limit.",
          "Kiểm tra lãi vay kinh doanh từ bên không phải tổ chức tín dụng có vượt giới hạn pháp luật áp dụng không.",
        ),
      ],
      [
        p(
          "Treat all inventory dispatched to an agent as sold.",
          "Coi mọi hàng đã gửi đại lý là đã bán.",
        ),
        p(
          "Apply the old 150%-of-base-rate shortcut without checking current law.",
          "Dùng ngay mức 150% lãi suất cơ bản mà không tra quy định hiện hành.",
        ),
      ],
    ),
  ],
  pit: [
    check(
      "A confirmed resident receives wages, private-loan interest from a company, cash dividends and ordinary bank-deposit interest. Select both correct treatments.",
      "Cá nhân cư trú nhận lương, lãi cho công ty vay, cổ tức tiền mặt và lãi tiền gửi ngân hàng thông thường. Chọn cả hai cách xử lý đúng.",
      [
        p(
          "A taxable company-loan interest payment is investment income.",
          "Lãi chịu thuế từ khoản cho công ty vay là thu nhập đầu tư vốn.",
        ),
        p(
          "Compute salary with resident employment bands without adding dividends to salary.",
          "Tính lương theo biểu dành cho tiền lương của cá nhân cư trú, không cộng cổ tức vào lương.",
        ),
      ],
      [
        p(
          "Treat ordinary bank-deposit interest the same as taxable private-loan interest.",
          "Tính lãi tiền gửi như lãi cho vay chịu thuế.",
        ),
        p(
          "Deduct the wage family allowance from each investment receipt.",
          "Trừ giảm trừ gia cảnh của lương vào từng khoản đầu tư.",
        ),
      ],
    ),
  ],
  administration: [
    check(
      "Select both items needed to decide a corrected invoice and overdue-tax case.",
      "Chọn cả hai nội dung cần xác định khi sửa hóa đơn và xử lý thuế quá hạn.",
      [
        p(
          "Identify which invoice was transmitted and retain its record.",
          "Xác định hóa đơn đã gửi và giữ hồ sơ gốc.",
        ),
        p(
          "Verify principal, statutory deadline and changes in balance before estimating the charge.",
          "Kiểm tra nợ gốc, hạn luật định và các lần thay đổi số dư trước khi tính tiền chậm nộp.",
        ),
      ],
      [
        p(
          "Use a draft spreadsheet as final proof of filing.",
          "Dùng bản tính nháp làm chứng từ cuối cùng đã nộp hồ sơ.",
        ),
        p(
          "A late-payment charge proves a separate administrative fine was imposed.",
          "Có tiền chậm nộp chứng minh đã bị phạt hành chính riêng.",
        ),
      ],
    ),
  ],
  reconciliation: [
    check(
      "Select both ways to prevent duplicate amounts in an integrated manufacturing case.",
      "Chọn cả hai cách tránh ghi trùng trong bài sản xuất tổng hợp.",
      [
        p(
          "Trace eligible import VAT from the customs document to one credit entry.",
          "Truy GTGT khâu nhập đủ điều kiện từ hồ sơ hải quan sang đúng một dòng khấu trừ.",
        ),
        p(
          "Track sold, exported, unfinished and unsold quantities separately.",
          "Theo dõi riêng lượng đã bán, đã xuất, dở dang và còn tồn.",
        ),
      ],
      [
        p(
          "Use the prior VAT refund again as current input tax.",
          "Lấy tiền hoàn GTGT kỳ trước làm thuế đầu vào kỳ này lần nữa.",
        ),
        p(
          "Add the customs payment to input VAT regardless of the tax type.",
          "Đưa toàn bộ tiền nộp hải quan vào GTGT đầu vào bất kể sắc thuế.",
        ),
      ],
    ),
  ],
};

const amount = (v: number) => {
  const en = String(Number(v.toFixed(3)));
  return p(en, en.replace(".", ","));
};
const statement = (en: string, vi: string, v: number) => {
  const [a, b] = amount(v);
  return p(`${en}: ${a}.`, `${vi}: ${b}.`);
};

function quantitativeCheck(key: TaxPool, i: number): Check {
  const ask = "Amounts in million VND. Select the two correct entries.";
  const askVi = "Đơn vị triệu đồng. Chọn hai dòng đúng.";
  const base = 100 + 10 * i;
  const given = (en: string, vi: string, yes: Check[1], no: Check[2]) =>
    check(`${en} ${ask}`, `${vi} ${askVi}`, yes, no);
  const duty = (v: number) => statement("Import duty", "Thuế nhập khẩu", v);
  const sct = (v: number) =>
    statement("Domestic SCT to pay", "TTĐB nội địa phải nộp", v);
  const vat = (v: number) =>
    statement("VAT payable on the return", "GTGT phải nộp trên tờ khai", v);
  const salary = (v: number) =>
    statement("Annual taxable wages", "Thu nhập tính thuế từ lương năm", v);
  const cit = (v: number) =>
    statement("Corporate tax before payments", "Thuế TNDN trước tạm nộp", v);
  const fx = (v: number) =>
    statement(
      "FX input to the customs calculation",
      "Tỷ giá dùng tính thuế hải quan",
      v,
    );
  switch (key) {
    case "foundations": {
      const land = base * 10;
      const registration = land + 200;
      const annual = (v: number) =>
        statement("Annual land tax", "Thuế sử dụng đất hằng năm", v);
      const fee = (v: number) =>
        statement("One-off registration fee", "Lệ phí trước bạ một lần", v);
      return given(
        `A residential parcel is within quota and not exempt. Its land tax base is ${land} at 0.03%; registration fee is assessed separately on ${registration} at 0.5%.`,
        `Đất ở trong hạn mức, không miễn. Căn cứ tính thuế đất ${land}, thuế suất 0,03%; căn cứ lệ phí trước bạ riêng ${registration}, mức thu 0,5%.`,
        [annual(land * 0.0003), fee(registration * 0.005)],
        [annual(registration * 0.0003), fee(land * 0.005)],
      );
    }
    case "customs": {
      const usd = base * 50;
      return given(
        `Imported goods have an accepted CIF value of USD ${usd}, all costs to the first import border included, 5% assumed duty, customs FX 25,000 and subsequent cash FX 24,800.`,
        `Hàng nhập có trị giá CIF được chấp nhận ${usd} USD, đã đủ chi phí đến cửa khẩu nhập đầu tiên, thuế suất giả định 5%, tỷ giá hải quan 25.000, tỷ giá thanh toán sau đó 24.800.`,
        [duty(usd * 0.025 * 0.05), fx(25000)],
        [duty(usd * 0.0248 * 0.05), fx(24800)],
      );
    }
    case "excise": {
      const gross = base * 1.35;
      const price = amount(gross);
      const taxBase = (v: number) => statement("SCT base", "Giá tính TTĐB", v);
      return given(
        `In December 2026, taxable domestic wine sales are ${price[0]} before VAT including 35% SCT. No other taxes in that price; eligible SCT deduction is 6.`,
        `Tháng 12/2026, rượu bán trong nước có giá ${price[1]} chưa GTGT, đã gồm TTĐB 35%. Không có khoản thuế khác trong giá; đủ điều kiện khấu trừ TTĐB 6.`,
        [taxBase(base), sct(base * 0.35 - 6)],
        [taxBase(gross), sct(base * 0.35)],
      );
    }
    case "vat": {
      const output = (v: number) =>
        statement("Total output VAT", "Tổng GTGT đầu ra", v);
      return given(
        `December 2026 sales ${base} at eligible 8% and 40 at excluded 10%, before VAT. All input VAT of 5 qualifies, no carry-in.`,
        `Doanh thu tháng 12/2026 ${base} đủ điều kiện 8% và 40 không được giảm, áp 10%; đều chưa thuế. GTGT đầu vào 5 đủ điều kiện; không có số chuyển kỳ trước.`,
        [output(base * 0.08 + 4), vat(base * 0.08 - 1)],
        [output((base + 40) * 0.08), vat(base * 0.08 + 4)],
      );
    }
    case "cit": {
      const tb = (v: number) =>
        statement("Taxable profit", "Thu nhập tính thuế", v);
      return given(
        `Book profit ${base} already includes a non-deductible expense of 10. The verified loss carryforward is 20; the rate is 20%; no incentives.`,
        `Lợi nhuận kế toán ${base} đã trừ chi phí không được trừ 10. Lỗ đủ điều kiện chuyển 20; thuế suất 20%; không ưu đãi.`,
        [tb(base - 10), cit((base - 10) * 0.2)],
        [tb(base - 20), cit((base + 10) * 0.2)],
      );
    }
    case "pit": {
      const wage = 850 + base;
      const capital = (v: number) =>
        statement("PIT on dividends", "Thuế TNCN đối với cổ tức", v);
      return given(
        `A 2026 resident has taxable wages before the personal deduction of ${wage}, with no other wage deductions. Personal deduction 186 and cash dividends ${base}, taxable at 5%.`,
        `Năm 2026, cá nhân cư trú có lương chịu thuế trước giảm trừ ${wage}, không có khoản giảm trừ lương khác. Giảm trừ bản thân 186 và cổ tức tiền mặt ${base} chịu thuế 5%.`,
        [salary(wage - 186), capital(base * 0.05)],
        [salary(wage + base - 186), capital(0)],
      );
    }
    case "administration": {
      const initial = (v: number) =>
        statement(
          "Charge for first interval",
          "Tiền chậm nộp giai đoạn đầu",
          v,
        );
      const full = (v: number) =>
        statement(
          "Charge for both intervals",
          "Tiền chậm nộp cả hai giai đoạn",
          v,
        );
      return given(
        `Verified debt is ${base} for 10 chargeable days, then 20 for another 5 days after a partial payment. Rate 0.03% per day; no exceptions.`,
        `Nợ quá hạn ${base} trong 10 ngày phải tính, còn 20 thêm 5 ngày sau khi nộp một phần. Mức 0,03% mỗi ngày; không có ngoại lệ.`,
        [initial(base * 0.003), full(base * 0.003 + 0.03)],
        [initial(base * 0.0045), full(base * 0.0045)],
      );
    }
    case "reconciliation": {
      const sold = 1000 - base;
      const cost = (v: number) =>
        statement("Cost of goods sold", "Giá vốn hàng bán", v);
      const unsold = (v: number) =>
        statement(
          "Remaining finished stock (cost)",
          "Giá vốn thành phẩm còn tồn",
          v,
        );
      return given(
        `A uniform batch of 1,000 units costs 250 total. Only ${sold} units sell; the rest are still held. No work in progress or later adjustment.`,
        `Một lô đồng nhất 1.000 sản phẩm có tổng giá vốn 250. Chỉ bán ${sold} sản phẩm; phần còn lại tồn kho. Không có sản phẩm dở dang hay điều chỉnh thêm.`,
        [cost(sold * 0.25), unsold(base * 0.25)],
        [cost(250), unsold(0)],
      );
    }
  }
}

export function taxExamQuestions(
  sessionId: string,
  keys: readonly string[],
): BankQuestion[] {
  return keys.flatMap((raw) => {
    const key = raw as TaxPool;
    const poolKey = `${taxCourseId}-${key}`;
    const id = (tag: string, i: number) =>
      createHash("sha256")
        .update(`${sessionId}:${key}:exam-v3:${tag}:${i}`)
        .digest("hex")
        .slice(0, 32);
    return Array.from({ length: 12 }, (_, i): BankQuestion[] => {
      const { prompt, result, aliases } = taxProblems[key](i);
      const accepted =
        typeof result === "number"
          ? [
              ...new Set(
                Array.from({ length: 4 }, (_, precision) =>
                  result.toFixed(precision),
                )
                  .filter(
                    (value) => Math.abs(Number(value) - result) < 0.0000001,
                  )
                  .flatMap((value) => [value, value.replace(".", ",")]),
              ),
            ]
          : [...new Set([...result, ...(aliases ?? [])])];
      const group = checks[key];
      const [multi, yes, no] = group[i] ?? quantitativeCheck(key, i);
      const order = i % 4;
      const tagged = [
        ...yes.map((option) => ({ option, right: true })),
        ...no.map((option) => ({ option, right: false })),
      ];
      const options = [...tagged.slice(order), ...tagged.slice(0, order)];
      const correct = options.flatMap(({ right }, j) => (right ? [j] : []));
      return [
        {
          id: id("calculation", i),
          poolKey,
          kind: "SHORT_ANSWER",
          difficulty: "HARD",
          prompt: prompt[0],
          promptVi: prompt[1],
          definition: { accepted, grading: "exact" },
          definitionVi: { accepted, grading: "exact" },
        },
        {
          id: id("multi", i),
          poolKey,
          kind: "MULTIPLE_CHOICE",
          difficulty: "MEDIUM",
          prompt: multi[0],
          promptVi: multi[1],
          definition: {
            options: options.map(({ option }) => option[0]),
            correct,
          },
          definitionVi: {
            options: options.map(({ option }) => option[1]),
            correct,
          },
        },
      ];
    }).flat();
  });
}
