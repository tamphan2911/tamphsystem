import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import {
  applyBankingEvent,
  equity,
  openingBanks,
  totalAssets,
} from "./banking-ledger";
import { t } from "./model";
import type { Card, Case } from "./review";

const card = (term: Bilingual, meaning: Bilingual): Card => ({ term, meaning });
const num = (n: number) => t(String(n), String(n));
const withValue = (label: Bilingual, n: number) =>
  t(`${label[0]}: ${n}`, `${label[1]}: ${n}`);
const single = (prompt: Bilingual, answer: number, ...wrong: number[]) => ({
  prompt,
  correct: [num(answer)],
  wrong: wrong.map(num),
});
const two = (
  prompt: Bilingual,
  label: Bilingual,
  n: number,
  incorrect: number,
  right: Bilingual,
  wrong: Bilingual,
) => ({
  prompt: t(
    prompt[0] + " Select two statements.",
    prompt[1] + " Chọn hai nhận định đúng.",
  ),
  correct: [withValue(label, n), right],
  wrong: [withValue(label, incorrect), wrong],
});
const reserves = t("A's final reserves", "Dự trữ cuối cùng của A");
const capital = t("Final equity", "Vốn chủ cuối cùng");
const deposits = t(
  "Change in system deposits",
  "Thay đổi tổng tiền gửi hệ thống",
);

const easy: Case[] = [
  (i) => {
    const amount = 3 + 2 * i;
    return single(
      t(
        `A has 25 in reserves. A customer pays ${amount} to a customer of B. With immediate settlement, how many reserves does A have afterward?`,
        `A có dự trữ 25. Khách của A trả ${amount} cho khách ở B. Nếu quyết toán ngay, dự trữ của A còn bao nhiêu?`,
      ),
      25 - amount,
      25 + amount,
      25,
      amount,
    );
  },
  (i) => {
    const amount = 4 + i;
    return single(
      t(
        `Bank A originates a loan of ${amount} by crediting a customer's account, with no other event. How much do the bank's deposit liabilities increase?`,
        `A cấp vay ${amount} bằng cách ghi có tài khoản khách hàng; không có giao dịch khác. Nợ tiền gửi của ngân hàng tăng bao nhiêu?`,
      ),
      amount,
      0,
      -amount,
      2 * amount,
    );
  },
  (i) => {
    const assets = 101 + 5 * i;
    return single(
      t(
        `A bank has assets of ${assets}, customer deposits of 80, and other funding of 15. What is equity?`,
        `Ngân hàng có tài sản ${assets}, tiền gửi khách hàng 80 và nợ vay khác 15. Vốn chủ sở hữu bằng bao nhiêu?`,
      ),
      assets - 95,
      assets - 80,
      assets - 15,
      assets + 95,
    );
  },
  (i) => {
    const before = 20 + 2 * i;
    return single(
      t(
        `The bank holds ${before} in reserves. It recognizes a loan loss of 6 and there is no transfer or withdrawal. What is its new reserve balance?`,
        `Ngân hàng có dự trữ ${before}. Ngân hàng ghi khoản lỗ cho vay 6; không có ai rút hay chuyển tiền. Số dư dự trữ mới là bao nhiêu?`,
      ),
      before,
      before - 6,
      before + 6,
      6,
    );
  },
];

const medium: Case[] = [
  (i) => {
    const amount = 3 + i;
    return two(
      t(
        `A borrows ${amount} directly from the central bank. Initial reserves at A are 20. No customer makes a payment.`,
        `A vay trực tiếp ${amount} từ ngân hàng trung ương. Ban đầu A có dự trữ 20. Không có khách thanh toán.`,
      ),
      reserves,
      20 + amount,
      20,
      t(
        "The new reserve asset is matched by a borrowing liability at A.",
        "Tài sản dự trữ tăng đi kèm một khoản nợ vay của A.",
      ),
      t(
        "A's equity rises by the amount borrowed.",
        "Vốn chủ của A tăng bằng khoản vay.",
      ),
    );
  },
  (i) => {
    const amount = 2 + i;
    return two(
      t(
        `A borrower repays ${amount} of principal from its deposit at its lender. There is no interest payment or new lending.`,
        `Người vay trả ${amount} tiền gốc từ tài khoản tại chính ngân hàng cho vay. Không trả lãi và không có khoản vay mới.`,
      ),
      deposits,
      -amount,
      amount,
      t(
        "The lender's loan asset falls by the same amount as its deposit liability.",
        "Tài sản cho vay và nợ tiền gửi của ngân hàng giảm cùng một lượng.",
      ),
      t(
        "The repayment reduces that bank's equity by the full principal amount.",
        "Trả gốc làm vốn chủ ngân hàng giảm đúng bằng số gốc đã trả.",
      ),
    );
  },
  (i) => {
    const amount = 4 + i;
    return two(
      t(
        `B holds 30 of reserves. A customer of A sends ${amount} to a supplier at B from existing deposits.`,
        `B có dự trữ 30. Khách của A dùng tiền gửi có sẵn để chuyển ${amount} cho nhà cung cấp ở B.`,
      ),
      t("B's reserves after settlement", "Dự trữ của B sau quyết toán"),
      30 + amount,
      30 - amount,
      t(
        "Joint reserves remain unchanged after this interbank payment.",
        "Tổng dự trữ của hai ngân hàng không đổi sau thanh toán liên ngân hàng này.",
      ),
      t(
        "Joint deposits rise by the amount paid because B credits the supplier.",
        "Tổng tiền gửi tăng bằng khoản thanh toán vì B ghi có cho nhà cung cấp.",
      ),
    );
  },
  (i) => {
    const amount = 3 + i;
    return two(
      t(
        `A starts with reserves of 20 and sells ${amount} of securities directly to the central bank at carrying value. Ignore fees, and assume the central bank credits reserves.`,
        `A có dự trữ 20 và bán trực tiếp ${amount} chứng khoán cho ngân hàng trung ương theo giá trị sổ sách. Bỏ qua phí; ngân hàng trung ương ghi có dự trữ.`,
      ),
      reserves,
      20 + amount,
      20 - amount,
      t(
        "A changes the mix of its assets without adding a new loan liability.",
        "A đổi cơ cấu tài sản mà không phát sinh nợ vay mới.",
      ),
      t(
        "The purchase directly credits a nonbank customer's deposit at A.",
        "Giao dịch trực tiếp tăng tiền gửi của một khách ngoài ngân hàng tại A.",
      ),
    );
  },
];

const hard: Case[] = [
  (i) => {
    const amount = 7 + i;
    const opened = applyBankingEvent(openingBanks, {
      kind: "originate",
      bank: "A",
      amount,
    });
    const paid = applyBankingEvent(opened, {
      kind: "transfer",
      bank: "A",
      amount,
    });
    return two(
      t(
        `A begins with reserves of 20. It lends ${amount} and the borrower sends the full amount to a supplier at B. Compare with before the loan.`,
        `A có dự trữ 20, cấp vay ${amount}, rồi người vay chuyển toàn bộ tiền sang nhà cung cấp ở B. So với trước khi cho vay.`,
      ),
      reserves,
      paid.A.reserves,
      20,
      t(
        "A's deposits end unchanged but system deposits increase.",
        "Tiền gửi tại A cuối cùng không đổi nhưng tổng tiền gửi hệ thống tăng.",
      ),
      t(
        "Sending the money to B cancels the loan asset at A.",
        "Chuyển tiền sang B xóa tài sản cho vay tại A.",
      ),
    );
  },
  (i) => {
    const loss = 13 + i;
    const written = applyBankingEvent(openingBanks, {
      kind: "writedown",
      bank: "A",
      amount: loss,
    });
    const funded = applyBankingEvent(written, {
      kind: "central-bank-loan",
      bank: "A",
      amount: 7,
    });
    return two(
      t(
        `A starts with equity of 12 and reserves of 20. A loan write-down of ${loss} is followed by 7 in central bank funding. What can be concluded from these entries?`,
        `A bắt đầu với vốn chủ 12 và dự trữ 20. Ngân hàng ghi lỗ cho vay ${loss} rồi vay ngân hàng trung ương 7. Các bút toán cho phép kết luận gì?`,
      ),
      capital,
      equity(funded.A),
      12 - loss + 7,
      t(
        "The reserve loan improves liquidity in this example but does not repair the asset loss.",
        "Khoản vay dự trữ cải thiện thanh khoản trong ví dụ nhưng không bù khoản lỗ tài sản.",
      ),
      t(
        "Now that reserves are positive, A must also have positive equity.",
        "Dự trữ dương chứng tỏ vốn chủ của A cũng dương.",
      ),
    );
  },
  (i) => {
    const amount = 20 + i;
    const funded = applyBankingEvent(openingBanks, {
      kind: "central-bank-loan",
      bank: "A",
      amount,
    });
    const w = applyBankingEvent(funded, {
      kind: "writedown",
      bank: "A",
      amount: 6,
    });
    return two(
      t(
        `A starts with assets of 100 and equity of 12. It borrows ${amount} from the central bank, then writes down 6 in loans. Which balances and interpretation fit?`,
        `A có tài sản ban đầu 100 và vốn chủ 12. Ngân hàng vay ngân hàng trung ương ${amount}, sau đó ghi giảm 6 giá trị cho vay. Nhận định nào khớp số liệu?`,
      ),
      t("Final assets", "Tài sản cuối cùng"),
      totalAssets(w.A),
      100 + amount,
      t(
        "Leverage increases relative to just before the write-down because equity shrinks proportionally more than assets.",
        "Đòn bẩy tăng so với ngay trước khi ghi lỗ vì vốn chủ giảm theo tỷ lệ lớn hơn tài sản.",
      ),
      t(
        "The write-down reduces recorded liabilities by the same amount as loans.",
        "Ghi lỗ làm nợ phải trả đã ghi nhận giảm đúng bằng phần cho vay giảm.",
      ),
    );
  },
  (i) => {
    const issued = 10 + i;
    return two(
      t(
        `During the day, banks originate ${issued} in new loans by crediting deposits, borrowers repay 4 of principal from their lenders' deposits, and customers transfer 6 across banks. There are no other changes.`,
        `Trong ngày, các ngân hàng cấp vay mới ${issued} bằng cách ghi có tiền gửi, người vay trả 4 tiền gốc từ tài khoản ở ngân hàng cho vay, và khách chuyển 6 giữa hai ngân hàng. Không có thay đổi khác.`,
      ),
      deposits,
      issued - 4,
      issued + 2,
      t(
        "Payments change which bank owes deposits, not this net system change.",
        "Thanh toán làm đổi ngân hàng nào nợ tiền gửi, không đổi mức tăng ròng của cả hệ thống.",
      ),
      t(
        "The net deposit change always measures gross new lending.",
        "Mức đổi ròng tiền gửi luôn đo đúng tổng khoản vay mới.",
      ),
    );
  },
];

export const bankingReview = {
  easy,
  medium,
  hard,
  cards: [
    card(
      t(
        "A shop holds a positive bank account balance",
        "Cửa hàng có số dư tiền gửi dương tại ngân hàng",
      ),
      t(
        "The balance is an asset of the shop and a liability of its commercial bank.",
        "Số dư là tài sản của cửa hàng và là nợ phải trả của ngân hàng thương mại.",
      ),
    ),
    card(
      t(
        "A bank holds funds in its central bank reserve account",
        "Ngân hàng có số dư trong tài khoản dự trữ tại ngân hàng trung ương",
      ),
      t(
        "The funds are an asset of the bank and a liability of the central bank.",
        "Số dư là tài sản của ngân hàng và là nợ phải trả của ngân hàng trung ương.",
      ),
    ),
    card(
      t(
        "A lender credits a deposit when it grants a new loan",
        "Ngân hàng ghi có tiền gửi khi cấp khoản vay mới",
      ),
      t(
        "Both the commercial bank's loan assets and customer deposit liabilities rise.",
        "Tài sản cho vay và nợ tiền gửi khách hàng ở ngân hàng thương mại đều tăng.",
      ),
    ),
    card(
      t(
        "A borrower repays principal from an account at the same lender",
        "Khách trả tiền gốc từ tài khoản tại chính ngân hàng cho vay",
      ),
      t(
        "Loan assets and deposit liabilities both fall; there is no reserve transfer.",
        "Tài sản cho vay và nợ tiền gửi cùng giảm, không chuyển dự trữ.",
      ),
    ),
    card(
      t(
        "A customer pays another customer at the same bank",
        "Khách trả tiền cho một khách khác tại cùng ngân hàng",
      ),
      t(
        "Deposit balances change between customers without interbank settlement.",
        "Tiền gửi chuyển giữa hai khách mà không có quyết toán liên ngân hàng.",
      ),
    ),
    card(
      t(
        "The central bank records a new loan to a commercial bank",
        "Ngân hàng trung ương cấp khoản vay mới cho ngân hàng thương mại",
      ),
      t(
        "Its loan assets and reserve liabilities rise together.",
        "Tài sản cho vay và nghĩa vụ dự trữ của ngân hàng trung ương tăng cùng nhau.",
      ),
    ),
    card(
      t(
        "The value of a loan falls and a bank recognizes the loss",
        "Giá trị một khoản cho vay giảm và ngân hàng ghi nhận lỗ",
      ),
      t(
        "The bank's assets and equity fall without an immediate reserve movement.",
        "Tài sản và vốn chủ giảm mà dự trữ không dịch chuyển ngay.",
      ),
    ),
  ],
  transfer: [
    card(
      t(
        "A loan is created at A and its entire deposit is transferred to B immediately",
        "A cấp vay và toàn bộ tiền gửi mới được chuyển ngay sang B",
      ),
      t(
        "The loan stays with A, while the new deposit is held at B.",
        "Khoản cho vay vẫn ở A, tiền gửi mới ở B.",
      ),
    ),
    card(
      t(
        "The bank has enough reserves this morning but its assets are worth less than its liabilities",
        "Ngân hàng còn đủ dự trữ sáng nay nhưng tài sản có giá trị thấp hơn nợ phải trả",
      ),
      t(
        "The ability to settle today does not establish solvency.",
        "Khả năng thanh toán hôm nay không chứng tỏ ngân hàng đủ tài sản trang trải nợ.",
      ),
    ),
    card(
      t(
        "The central bank buys an existing bond directly from A at carrying value",
        "Ngân hàng trung ương mua trái phiếu có sẵn trực tiếp từ A theo giá trị sổ sách",
      ),
      t(
        "Reserves replace securities on A's balance sheet; no new borrowing occurs.",
        "Dự trữ thay chứng khoán trên bảng cân đối của A; A không vay thêm.",
      ),
    ),
    card(
      t(
        "The central bank lends reserves to A after a payment outflow",
        "Ngân hàng trung ương cho A vay dự trữ sau khi tiền thanh toán rời A",
      ),
      t(
        "The new funding can replenish liquidity, with a matched liability and no equity increase.",
        "Nguồn vốn mới có thể bổ sung thanh khoản, đi kèm nợ vay tương ứng và không làm tăng vốn chủ.",
      ),
    ),
    card(
      t(
        "Combined reserves are adequate but the paying bank has less than its outgoing instruction",
        "Tổng dự trữ đủ nhưng ngân hàng chuyển đi có dự trữ thấp hơn khoản cần trả",
      ),
      t(
        "The distribution and timing of settlement balances matter, not just the aggregate.",
        "Cần xem dự trữ nằm ở đâu và khi nào cần quyết toán, không chỉ nhìn tổng.",
      ),
    ),
    card(
      t(
        "A bank reports rising leverage after a large loan loss",
        "Ngân hàng báo đòn bẩy tăng sau khi ghi lỗ cho vay lớn",
      ),
      t(
        "Assets can fall and the ratio still rise when positive equity shrinks proportionally more.",
        "Tài sản vẫn có thể giảm mà tỷ số tăng nếu vốn chủ còn dương nhưng giảm mạnh hơn theo tỷ lệ.",
      ),
    ),
    card(
      t(
        "System deposits rise by less than the amount of newly granted loans",
        "Tiền gửi toàn hệ thống tăng ít hơn tổng khoản vay mới",
      ),
      t(
        "Check principal repayments and other offsetting transactions before reconciling deposits.",
        "Kiểm tra tiền gốc đã trả và các giao dịch bù trừ trước khi đối chiếu tiền gửi.",
      ),
    ),
  ],
};
