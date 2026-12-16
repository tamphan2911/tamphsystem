import { finance5Studies } from "./international-finance/studies";
import { finance4Studies } from "./market-structure/studies";
import { finance3Studies } from "./equity-portfolios/studies";
import { finance2Studies } from "./corporate-decisions/studies";
import { finance1Studies } from "./bank-performance/studies";
import type { Group, Paper, Topic } from "../model";
import type { MarketStudy } from "../market-labs/studies";
import type { LocalText } from "../../fields";
import type { Novelty } from "../novelty";
import { feeds, journals } from "../expansion-model";

export type FinanceStudy = MarketStudy & {
  slug: string;
  question: LocalText;
  method: string;
  design: LocalText;
  population: LocalText;
  product: LocalText;
  novelty: Novelty;
  feed: keyof typeof feeds;
  background: keyof typeof journals;
  paper: Paper;
  analysis: LocalText;
  dataNote: LocalText;
  sourceId?: number;
};

export const financeStudies: Record<number, FinanceStudy> = {};
export const financeGroups: Group[] = [];

function register(start: number, slug: string, label: LocalText, studies: FinanceStudy[]) {
  const topics = studies.map((s, index): Topic => {
    const id = start + index;
    financeStudies[id] = s;
    return {
      id, slug:s.slug, region:"VN", title:s.title, question:s.question, sample:s.population,
      method:s.method, design:s.design, product:s.product, novelty:s.novelty,
      sources:feeds[s.feed], paper:journals[s.background], evidence:s.analysis,
    };
  });
  financeGroups.push({slug, label, topics});
}

register(225, "bank-performance", ["Bank performance and risk","Hiệu quả hoạt động và rủi ro ngân hàng"], finance1Studies);

register(235, "corporate-decisions", ["Corporate financial decisions","Quyết định tài chính doanh nghiệp"], finance2Studies);

register(245, "equity-portfolios", ["Equity portfolios and risk","Danh mục cổ phiếu và quản trị rủi ro"], finance3Studies);

register(255, "market-structure", ["Trading and fixed income","Giao dịch và thị trường trái phiếu"], finance4Studies);

register(265, "international-finance", ["International finance and Vietnam","Tài chính quốc tế và Việt Nam"], finance5Studies);
