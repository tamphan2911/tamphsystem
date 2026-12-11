import { readingBody, type Locale } from "../reading-structure";
import { p } from "../textbook-path/model";

export const claimsWorked = {
  first: 600,
  second: 300,
  preferred: 240,
  net: 1230,
  stress: 770,
};
export const claimsPractice = {
  first: 350,
  second: 200,
  preferred: 150,
  net: 530,
  stress: 640,
};

// The classroom cases specify one creditor per rank and net proceeds after all other claims.
export function distributeClaimProceeds(
  net: number,
  first: number,
  second: number,
  preferred: number,
) {
  const secured = Math.min(net, first);
  const unsecured = Math.min(net - secured, second);
  const preferredPaid = Math.min(net - secured - unsecured, preferred);
  return {
    secured,
    unsecured,
    preferred: preferredPaid,
    common: net - secured - unsecured - preferredPaid,
  };
}

export function claimsWorkshop(lang: Locale) {
  const base = claimsWorked;
  const tryIt = claimsPractice;
  const clean = distributeClaimProceeds(
    base.net,
    base.first,
    base.second,
    base.preferred,
  );
  const weak = distributeClaimProceeds(
    base.stress,
    base.first,
    base.second,
    base.preferred,
  );
  const junior = distributeClaimProceeds(
    tryIt.net,
    tryIt.first,
    tryIt.second,
    tryIt.preferred,
  );
  const better = distributeClaimProceeds(
    tryIt.stress,
    tryIt.first,
    tryIt.second,
    tryIt.preferred,
  );
  return readingBody(
    {
      concept: p(
        "A liquidation schedule divides proceeds already available for distribution. It does not estimate what a going concern is worth and it is not a forecast of default. The figures below are in **million VND**, not prices per security.",
        "Bảng phân chia khi thanh lý cho biết mỗi bên nhận bao nhiêu từ số tiền đã có để phân chia. Bảng này không định giá doanh nghiệp đang hoạt động và không dự báo xác suất vỡ nợ. Đơn vị trong bài là **triệu đồng**, không phải giá mỗi chứng khoán.",
      )[lang],
      method: p(
        "For each rank, pay the smaller of its stated claim and the amount still available. Subtract what was paid and move down the ranks. Record unpaid debt separately from the amount paid. Common shares receive the last remainder, with no fixed amount due.",
        "Ở mỗi thứ tự ưu tiên, lấy số nhỏ hơn giữa khoản được nhận theo điều khoản và số tiền còn lại. Trừ số đã trả rồi mới xét đến nhóm tiếp theo. Ghi phần nợ chưa trả ở cột riêng. Cổ đông phổ thông nhận phần còn lại sau cùng, không có mức chi trả cố định.",
      )[lang],
      limits: p(
        "There is one class at each rank. Net proceeds are after costs and all claims not listed. The first lender has enough eligible collateral to cover any amount assigned to it in these scenarios. The order is given for this exercise; do not assume that every security with the same label has these rights.",
        "Mỗi bậc chỉ có một nhóm. Số tiền đem chia đã trừ chi phí và các nghĩa vụ không liệt kê. Tài sản bảo đảm đủ để bên cho vay thứ nhất nhận số tiền tính được trong các kịch bản ở đây. Thứ tự đã được cho sẵn, không áp dụng máy móc cho mọi chứng khoán cùng tên.",
      )[lang],
      worked: p(
        `A packaging company sells its operating assets and has **${base.net} million VND** left to distribute.

| Rank | Stated claim (million VND) | Paid | Left after payment |
| --- | ---: | ---: | ---: |
| Secured lender | ${base.first} | ${clean.secured} | ${base.net - clean.secured} |
| Unsecured notes | ${base.second} | ${clean.unsecured} | ${base.net - clean.secured - clean.unsecured} |
| Preferred shares | ${base.preferred} | ${clean.preferred} | ${clean.common} |
| Common shares | Remainder only | ${clean.common} | 0 |

The creditors receive ${clean.secured + clean.unsecured} altogether. Preferred holders receive their full preference. The common holders receive ${clean.common}, not the amount that was available before debts were paid. The four payments sum back to ${base.net}.`,
        `Một công ty bao bì bán tài sản phục vụ kinh doanh và còn **${base.net} triệu đồng** để phân chia.

| Thứ tự | Khoản được nhận theo điều khoản (triệu đồng) | Thực nhận | Còn lại sau khi trả |
| --- | ---: | ---: | ---: |
| Bên cho vay có bảo đảm | ${base.first} | ${clean.secured} | ${base.net - clean.secured} |
| Trái chủ không có bảo đảm | ${base.second} | ${clean.unsecured} | ${base.net - clean.secured - clean.unsecured} |
| Cổ đông ưu đãi | ${base.preferred} | ${clean.preferred} | ${clean.common} |
| Cổ đông phổ thông | Chỉ nhận phần dư | ${clean.common} | 0 |

Hai nhóm chủ nợ nhận tổng cộng ${clean.secured + clean.unsecured} triệu đồng. Cổ đông ưu đãi nhận đủ mức đã thỏa thuận. Cổ đông phổ thông chỉ nhận ${clean.common} triệu đồng, không phải số tiền trước khi trả nợ. Cộng lại bốn khoản phải đúng ${base.net} triệu đồng.`,
      )[lang],
      variation: p(
        `If the asset sale leaves only ${base.stress} million VND, the secured lender still receives ${weak.secured}. Unsecured notes receive ${weak.unsecured}, or ${((100 * weak.unsecured) / base.second).toFixed(1)}% of their claim. Their shortfall is ${base.second - weak.unsecured}. Both types of equity receive zero. Preference over common does not mean preference over debt.`,
        `Nếu chỉ còn ${base.stress} triệu đồng, bên cho vay có bảo đảm vẫn nhận ${weak.secured}. Trái chủ không có bảo đảm nhận ${weak.unsecured} triệu đồng, tương đương ${((100 * weak.unsecured) / base.second).toFixed(1).replace(".", ",")}% khoản được nhận. Nợ còn thiếu ${base.second - weak.unsecured} triệu đồng. Cả hai nhóm cổ đông đều không nhận được gì. Ưu tiên hơn cổ đông phổ thông không có nghĩa là ưu tiên hơn chủ nợ.`,
      )[lang],
      practice: [
        p(
          `A parts supplier has a ${tryIt.first} million VND secured loan, ${tryIt.second} million in unsecured notes, and preferred shares with a ${tryIt.preferred} million liquidation preference. Apply the same rules and order as above. First, net proceeds are **${tryIt.net} million**; in an alternative case they are **${tryIt.stress} million**. Make two tables with the amount paid to each of the four groups and any unpaid debt. Identify which group receives the difference between the two sale outcomes. At what amount of net proceeds would common holders first receive anything?`,
          `Một công ty linh kiện có khoản vay bảo đảm ${tryIt.first} triệu đồng, trái phiếu không bảo đảm ${tryIt.second} triệu đồng và cổ phần ưu đãi được nhận tối đa ${tryIt.preferred} triệu đồng trước cổ phần phổ thông khi thanh lý. Dùng cùng thứ tự như ví dụ. Lần lượt xét số tiền đem chia **${tryIt.net} triệu** và **${tryIt.stress} triệu**. Lập hai bảng ghi số thực nhận của bốn nhóm và nợ còn thiếu. Nhóm nào nhận thêm khi tiền bán tài sản tăng? Số tiền đem chia phải vượt bao nhiêu thì cổ đông phổ thông mới nhận được tiền?`,
        ),
        p(
          `At ${tryIt.net}, the four payments are ${junior.secured}, ${junior.unsecured}, ${junior.preferred}, and ${junior.common}. Unsecured debt falls short by ${tryIt.second - junior.unsecured}. At ${tryIt.stress} the payments are ${better.secured}, ${better.unsecured}, ${better.preferred}, and ${better.common}; no debt remains unpaid. The extra ${tryIt.stress - tryIt.net} first covers ${tryIt.second - junior.unsecured} of unsecured debt, then pays ${better.preferred} to preferred holders. Common receives a positive amount only **above ${tryIt.first + tryIt.second + tryIt.preferred} million VND**. At the threshold itself nothing remains.`,
          `Với ${tryIt.net} triệu đồng, bốn nhóm lần lượt nhận ${junior.secured}, ${junior.unsecured}, ${junior.preferred} và ${junior.common} triệu. Trái chủ không có bảo đảm còn thiếu ${tryIt.second - junior.unsecured} triệu. Với ${tryIt.stress} triệu đồng, bốn khoản là ${better.secured}, ${better.unsecured}, ${better.preferred} và ${better.common} triệu; nợ đã trả đủ. Trong ${tryIt.stress - tryIt.net} triệu đồng tăng thêm, ${tryIt.second - junior.unsecured} triệu bù vào phần nợ thiếu, sau đó ${better.preferred} triệu trả cho cổ đông ưu đãi. Cổ đông phổ thông nhận tiền khi số đem chia **vượt ${tryIt.first + tryIt.second + tryIt.preferred} triệu đồng**. Đúng bằng ngưỡng đó thì không còn dư.`,
        ),
      ],
    },
    lang,
  );
}
