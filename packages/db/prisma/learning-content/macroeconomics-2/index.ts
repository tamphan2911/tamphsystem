import { macroTwoDemand } from "./demand";
import { macroTwoLabor } from "./labor";
import { macroTwoId } from "./model";
import { macroTwoInflation } from "./inflation";
import { macroTwoFiscal } from "./fiscal";
import { macroTwoBanking } from "./banking";
import { macroTwoOpen } from "./open-economy";
import { macroTwoCrisis } from "./crisis";
import { macroTwoGrowth } from "./growth";

export const macroTwoCourse = {
  id: macroTwoId,
  title: "Macroeconomics II",
  titleVi: "Kinh tế vĩ mô II",
  description:
    "Build on Macroeconomics I with evidence-based work on employment, spending, inflation, policy, finance, and growth. Uses algebra, graphs and spreadsheets; no coding required. Primary text: CORE Econ, The Economy 2.0: Macroeconomics.",
  descriptionVi:
    "Tiếp nối Kinh tế vĩ mô I, dùng số liệu để phân tích việc làm, chi tiêu, lạm phát, chính sách vĩ mô, tài chính và tăng trưởng. Dùng đại số, đồ thị và bảng tính; không cần lập trình. Giáo trình chính: The Economy 2.0: Macroeconomics của CORE Econ.",
  level: "INTERMEDIATE",
} as const;

export const macroTwoOpening = [macroTwoLabor, macroTwoDemand] as const;
export const macroTwoDraft = [
  ...macroTwoOpening,
  macroTwoInflation,
  macroTwoFiscal,
  macroTwoBanking,
  macroTwoOpen,
  macroTwoCrisis,
  macroTwoGrowth,
] as const;
