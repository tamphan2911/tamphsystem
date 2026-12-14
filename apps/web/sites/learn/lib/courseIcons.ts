import {
  ArrowLeftRight,
  Banknote,
  BookOpen,
  BookSearch,
  BrainCircuit,
  Braces,
  Calculator,
  ChartColumn,
  ChartScatter,
  ChartSpline,
  CircleDollarSign,
  Database,
  FileSpreadsheet,
  FileText,
  FunctionSquare,
  Globe,
  Globe2,
  Landmark,
  LineChart,
  Network,
  Pickaxe,
  PieChart,
  Scale,
  ReceiptText,
  Sigma,
  Terminal,
  Wallet,
  Workflow,
} from "lucide-react";

export const courseIcons = {
  "python-finance": LineChart,
  "data-science": Braces,
  microeconomics: ArrowLeftRight,
  macroeconomics: Globe2,
  "research-methods": BookSearch,
  accounting: Calculator,
  banking: Landmark,
  markets: ChartColumn,
  "vietnam-markets": Landmark,
  investing: PieChart,
  economics: Globe,
  money: Banknote,
  budgeting: Wallet,
  statistics: Sigma,
  spreadsheets: FileSpreadsheet,
  databases: Database,
  sql: Database,
  "data-visualization": ChartColumn,
  "taxation-in-vietnam": ReceiptText,
  "econometrics-2": ChartScatter,
  proposals: FileText,
  regulation: Scale,
  fintech: CircleDollarSign,
  networks: Network,
  programming: Terminal,
  automation: Workflow,
  "data-mining": Pickaxe,
  "r-finance": ChartSpline,
  "financial-python": FunctionSquare,
  "machine-learning": BrainCircuit,
  "basic-analytics": ChartScatter,
  "business-systems": Workflow,
  "crowd-markets": Network,
  fundamentals: BookOpen,
};

export function getCourseIcon(icon: string | null, title: string) {
  if (icon && Object.hasOwn(courseIcons, icon))
    return courseIcons[icon as keyof typeof courseIcons];
  if (/python|data science/i.test(title)) return courseIcons["data-science"];
  if (/bank/i.test(title)) return courseIcons.banking;
  if (/crowd\s*funding/i.test(title)) return courseIcons["crowd-markets"];
  if (/financ|market/i.test(title)) return courseIcons.markets;
  return courseIcons.fundamentals;
}
