import {banking} from "./banking/studies";
import {corporate} from "./corporate/studies";
import {markets} from "./markets/studies";
import {defineGroup,type VietnamStudy} from "./schema";

export const vietnamStudies:Partial<Record<number,VietnamStudy>>=Object.fromEntries(
  [...banking,...corporate,...markets].map(s=>[s.id,s]),
);
export const vietnamGroups=[
  defineGroup("banking-evidence",["Banking: credit cycles and transformation","Ngân hàng: chu kỳ tín dụng và chuyển đổi"],banking),
  defineGroup("corporate-evidence",["Corporate reporting and liquidity","Báo cáo doanh nghiệp và thanh khoản"],corporate),
  defineGroup("climate-markets",["Climate, markets and recovery","Khí hậu, thị trường và phục hồi"],markets),
];
