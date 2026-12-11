import type { OpeningWorkshopKey } from "../packages/db/prisma/learning-content/macroeconomics/opening-workshops";

export const openingWorkshopStock = {
  "overview-diagnose-quarter": [
    "Workshop: is this demand or supply?",
    "Thực hành: cú sốc cầu hay cung?",
    "c643dcc5ef73f5624d7f6b56c40130d81d62332117ef04754a953f8233cc66d8",
    "dada56d7639e9bc9a853739fc5e75ac8da484d6f040d4921211aadf3f4ca60c9",
    "915cd27973602f1dc0d7ae7037b2c1af4d79a6c736b4814a73d824c3e18400e5",
    "d9a311427ec8e964c16f0c6f02c3c5ec72ed8a06d2460f4bd82f92b42f0386a0",
  ],
  "overview-potential-revision": [
    "Workshop: revise a noisy output gap",
    "Thực hành: điều chỉnh ước tính chênh lệch sản lượng",
    "e2482415d7ef4ccdf83382fc892348fdcf4ceda27829717ce2d1ef48bf73c364",
    "b37cfa0327b1ce2715c867328a0e8eec3f4eb11d1d681f01ad5d5e4547bb7a42",
    "6d23e92149db750fd981f82884ec78ea4cdd6bd3ce34f2a48d0f517951c4629a",
    "f8c8c10ffca6671d16a2a2b22bfcb7f948ffbf99aff002396467e677df005717",
  ],
  "measurement-basket-audit": [
    "Workshop: reconstruct a household basket",
    "Thực hành: lập lại giỏ hàng tiêu dùng",
    "b47f7e7c42f83193b75a6c5a4d45ee543e40c33909edce658961f4cc97751c60",
    "b9cf433be51365687c0653b106dcd354eff83d107d47cb5fd013017a87478a1c",
    "c95a48bfa46c6b6a3b397ebceec43ae4e26893f316b6592aade3b61157578a30",
  ],
  "measurement-national-ledger": [
    "Workshop: audit a national accounts ledger",
    "Thực hành: kiểm tra bảng tài khoản quốc gia",
    "29ea29cdbbef5b91e8e2e160aa9d0534cf5f06566a58d2c2eda1fa1c64e3dfe0",
    "02150f586599470ee9e76efc76e42de5c1df99f5986c0392c3cba3050db356e3",
    "ba46c282ad3564ff9b34d764b68596f5b0601648f993ee42b0735597fe8a3382",
  ],
  "overview-quarterly-policy-case-v1": [
    "Diagnose the quarter before choosing a policy",
    "Đọc số liệu của quý trước khi chọn chính sách",
    "7e39e86f1df650864241f9b18325853f54f62cd05ff1c762d6441402895883b8",
    "deede341f5508a0da8f00423224112578012d3f167a2e3c57f811ec9cbd477ed",
  ],
  "measurement-quarterly-policy-case-v1": [
    "Separate price, production, and employment changes",
    "Tách biến động giá, sản lượng và việc làm",
    "1bab8498d31d41d147f0c2b7a79e2da95509205d9fdec0b0a9bb370f73f0da12",
    "c8e87c03c99a19c8d9c5c6509ad5fb35f20cae5ca11b8e77b9d924157fc11942",
  ],
} satisfies Record<OpeningWorkshopKey, readonly [string, string, ...string[]]>;
