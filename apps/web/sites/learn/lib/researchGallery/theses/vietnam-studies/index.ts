import {banking} from "./banking/studies";
import {corporate} from "./corporate/studies";
import {defineGroup,type VietnamStudy} from "./schema";

export const vietnamStudies:Partial<Record<number,VietnamStudy>>=Object.fromEntries(
  [...banking,...corporate].map(s=>[s.id,s]),
);
export const vietnamGroups=[
  defineGroup("banking-evidence",["Banking: credit cycles and transformation","Ngân hàng: chu kỳ tín dụng và chuyển đổi"],banking),
  defineGroup("corporate-evidence",["Corporate reporting and liquidity","Báo cáo doanh nghiệp và thanh khoản"],corporate),
];
