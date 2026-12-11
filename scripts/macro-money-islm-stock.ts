import type { MoneyIslmKey } from "../packages/db/prisma/learning-content/macroeconomics/money-islm-readings";

export const moneyIslmStock = {
  "money-definitions": [
    "What distinguishes money from other assets?",
    "Điều gì phân biệt tiền với tài sản khác?",
    "1acd70be84bea49a15b3bdf4f8b7b85f7d894012dcec431e99eb51d245d92bd6",
    "466b030a6641f7c3295230004d46fb77c4f48e3c9947e5c8dd9959089f987512",
  ],
  "money-banks": [
    "Loans, deposits, capital, and reserves",
    "Cho vay, tiền gửi, vốn và dự trữ",
    "135a0ce57367859ede8c6a035473a8fda530751ada3722f02a0fee82967ee7b1",
    "47c9008795415bf183bfda44d8e67ed6f94772a40d6958ee38bbb4d02c71db5f",
  ],
  "money-multiplier": [
    "A multiplier with cash and excess reserves",
    "Số nhân khi có tiền mặt và dự trữ vượt mức",
    "68343818ab83aa52aa9118cd851557d4aeb1f4f8bc7bbe0bd89ee93094ab82cb",
    "03c489e581d90572111909078e79acbc298735fc8245aa8820695dd6443fdf93",
    "7b239e880b80260b865a1ec3f46f36da17b5e1eb9b9ad47aaeed5dc44dec93fb",
    "ef3e4bda454b2d30591fec42aa26c5535c49b4731b8d17ec6c3aaaab04b04f86",
    "5f4ddef3d049fcb248b33000a35bb1fb4afc2b8b9de23cd68f6964871b64353e",
  ],
  "money-transmission": [
    "From central-bank tools to spending",
    "Từ công cụ NHTW đến chi tiêu",
    "35fda3ff81c49d9505edc70ac312c242316269e0854707d64ba7b1eba3144abd",
    "6f87f86fec1ad957b15f3dc04f2ca8afd2505898d085e20856194d2de3e8f032",
  ],
  "islm-is": [
    "Build IS from the goods market",
    "Dựng IS từ thị trường hàng hóa",
    "d57549b3c0fe9455ce97f08b549d2d3673ce0ee0a6f742726a8df203df10078c",
    "cc9f108ad161a61bbf3a9ca7dc9c1c4ca8925c6fadcf50489caeb86cb281be15",
    "0ee529d2c256cc46904ebd91f6d83c46480de3724c2694e753f1fc08191aa2be",
  ],
  "islm-lm": [
    "Build LM from liquidity preference",
    "Dựng LM từ ưa thích thanh khoản",
    "33620eec4a1dc421948cc363be1cd82d9f2c2d2df715017b4cb60b25f10116b0",
    "8ff1ea511ab526a836580335f4110dd3f4bf0c775dea992b94c168ff45a74203",
    "68748921b09ab2218e4d9972272aaba31f391dd31336d15fe5a78a27bdff190d",
  ],
  "islm-joint": [
    "Solve both markets, then check both",
    "Giải hai thị trường rồi kiểm tra lại",
    "1f9d601414e045e0f11f50ff96f705ff45ffebdfa9a68442b42692127e38adac",
    "54f1b12bf7f3c66e3284372f0ed3c5f66c4e4e22d7b74fcaa62179dfcd0bac6a",
  ],
  "islm-crowding": [
    "Crowding out, accommodation, and limits",
    "Lấn át, hỗ trợ tiền tệ và giới hạn mô hình",
    "8c95654d83fe1bc140eb563c28e269262f9b07b4eea298d00dd737c3450e234d",
    "4a23133bfda72e5229192b7b5db5ea4a6386b0377c177d4001c6a3a230a580ab",
    "4239cbe8dea4eb2d6a2d2388ef6639160c7d62dad391bb5f1c5bf84299b9d10a",
    "5cffcddad699d9eda7a8caf23fe56b267d60bf9ffb15164045f0b90db43c80ca",
    "385a26c42280ba45739691e7691126a166f423ba41f331c4df959be4a169d05c",
  ],
} satisfies Record<MoneyIslmKey, readonly [string, string, ...string[]]>;
