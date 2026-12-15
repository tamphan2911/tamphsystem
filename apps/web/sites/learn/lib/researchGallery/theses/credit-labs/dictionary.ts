import { bi, type LocalText } from "../../fields";
import {panelSpec} from "./data";

const variables:Record<string,LocalText>={
  nim:bi("Published net interest margin (%)","Biên lãi ròng công bố (%)"),
  gap:bi("Published cumulative gap / assets (%)","Chênh lệch lũy kế trên tài sản theo nguồn (%)"),
  capital:bi("100 × equity / assets, not CAR","100 × vốn chủ / tài sản, không phải CAR"),
  funding:bi("100 × deposits / assets","100 × tiền gửi / tài sản"),
  cost:bi("100 × interest expense / ending deposits","100 × chi phí lãi / tiền gửi cuối kỳ"),
  liquidShare:bi("100 × liquid assets / assets","100 × tài sản thanh khoản / tài sản"),
  nplShare:bi("100 × nonperforming loans / loans","100 × nợ xấu / dư nợ"),
  llpShare:bi("100 × loan loss provisions / loans","100 × dự phòng tín dụng / dư nợ"),
  loanGrowth:bi("100 × (loans / previous loans − 1)","100 × (dư nợ / dư nợ năm trước − 1)"),
  badChange:bi("Current minus previous nplShare (pp)","Chênh lệch nplShare so với năm trước (điểm %)"),
  marginChange:bi("Current minus previous NIM (pp)","Chênh lệch NIM so với năm trước (điểm %)"),
  reserveChange:bi("Current minus previous llpShare (pp)","Chênh lệch llpShare so với năm trước (điểm %)"),
  mix:bi("100 × noninterest income / positive total income","100 × thu ngoài lãi / tổng thu nhập dương"),
  roa:bi("Published return on assets (%)","Tỷ suất sinh lời trên tài sản công bố (%)"),
  roaMove:bi("Absolute year-on-year change in ROA (pp)","Trị tuyệt đối của thay đổi ROA so với năm trước (điểm %)"),
  feeChange:bi("100 × change in noninterest income / opening assets","100 × thay đổi thu ngoài lãi / tài sản đầu kỳ"),
};

export function dictionary(id:number,l:0|1){
  const spec=panelSpec[id];
  return !spec?[]:[spec.target,...spec.predictors].map(key=>[key,variables[key]![l]] as const);
}
