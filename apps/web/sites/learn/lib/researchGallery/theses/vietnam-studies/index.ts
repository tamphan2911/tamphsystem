import {banking} from "./banking/studies";
import {defineGroup,type VietnamStudy} from "./schema";

export const vietnamStudies:Partial<Record<number,VietnamStudy>>=Object.fromEntries(
  [...banking].map(s=>[s.id,s]),
);
export const vietnamGroups=[
  defineGroup("banking-evidence",["Banking: credit cycles and transformation","Ngân hàng: chu kỳ tín dụng và chuyển đổi"],banking),
];
