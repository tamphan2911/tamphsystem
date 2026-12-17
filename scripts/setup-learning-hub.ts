import {
  PrismaClient,
  type LearnQuestionKind,
  type LearnDifficulty,
  type Prisma,
} from "@prisma/client";
import { isDeepStrictEqual } from "node:util";
import { provisionAptis } from "./provision-aptis";
import { aptisCourseIds } from "../packages/db/prisma/learning-content/aptis/access";
import {
  chapters,
  pythonFinance,
} from "../packages/db/prisma/learning-content/python-finance";
import vi from "../packages/db/prisma/learning-content/python-finance.vi.json";
import { modulePlans } from "../packages/db/prisma/learning-content/python-finance-lessons";
import { appliedChecks } from "../packages/db/prisma/learning-content/python-finance-lessons/checks";
import {
  courseIcons,
  getCourseIcon,
} from "../apps/web/sites/learn/lib/courseIcons";
import {
  attachVietnamese,
  type Definition,
  type FrozenQuestion,
  type Rule,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { provisionPythonFinanceCurriculum } from "./provision-python-finance-curriculum";
import { provisionLearningCompletion } from "./provision-learning-completion";
import { provisionMicroeconomics } from "./provision-microeconomics";
import {
  enrichMicroeconomics,
  provisionMacroeconomics,
} from "./provision-economics-lessons";
import { macroeconomics } from "../packages/db/prisma/learning-content/macroeconomics";
import { researchMethods } from "../packages/db/prisma/learning-content/research-methods";
import {
  expandResearchMethods,
  provisionResearchMethods,
} from "./provision-research-methods";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { provisionStudyStudios } from "./provision-study-studios";
import { provisionReadingEnrichment } from "./provision-reading-enrichment";
import { provisionWorkedSolutions } from "./provision-worked-solutions";
import {
  provisionCourseIntroductions,
  provisionFinanceCourseTitles,
} from "./provision-course-introductions";
import { provisionLessonVisuals } from "./provision-lesson-visuals";
import { provisionReadingFigures } from "./provision-reading-figures";
import { provisionReadingSamples } from "./provision-reading-samples";
import { provisionStructuredReadings } from "./provision-structured-readings";
import { provisionLessonCodeCorrections } from "./provision-lesson-code";
import { provisionReadingDepth } from "./provision-reading-depth";
import {
  provisionRAppliedSections,
  provisionRFinanceSections,
  provisionRReturnsSection,
  provisionRSeriesSection,
  provisionRVisualizationSection,
} from "./provision-r-finance-sections";
import { provisionRFoundationsVi } from "./provision-r-foundations-vi";
import { provisionRSectionExplorations } from "./provision-r-foundations-explorations";
import { provisionRStandaloneLessons } from "./provision-r-standalone-lessons";
import { provisionRLessonAids } from "./provision-r-lesson-aids";
import { provisionRTeachingFormat } from "./provision-r-teaching-format";
import { provisionRFinanceRemaster } from "./provision-r-finance-remaster";
import { provisionPythonFinancePractice } from "./provision-python-finance-practice";
import { provisionBeginnerPythonRemaster } from "./provision-beginner-python-remaster";
import {
  provisionBeginnerPythonDiagnostics,
  provisionBeginnerPythonEvidence,
} from "./provision-beginner-python-evidence";
import { provisionBeginnerPythonCapstone } from "./provision-beginner-python-capstone";
import { provisionBeginnerPythonLanguage } from "./provision-beginner-python-language";
import { provisionBeginnerPythonLegacyPractice } from "./provision-beginner-python-legacy-practice";
import {
  provisionBeginnerPythonMedia,
  provisionBeginnerPythonMediaNotebooks,
} from "./provision-beginner-python-media";
import { provisionBeginnerPythonTheory } from "./provision-beginner-python-theory";
import { provisionBeginnerPythonApplicationTheory } from "./provision-beginner-python-application-theory";
import { provisionBeginnerPythonStrings } from "./provision-beginner-python-strings";
import { provisionBeginnerPythonControl } from "./provision-beginner-python-control";
import { provisionBeginnerPythonData } from "./provision-beginner-python-data";
import { provisionBeginnerPythonBasics } from "./provision-beginner-python-basics";
import { provisionBeginnerPythonDesktop } from "./provision-beginner-python-desktop";
import { provisionBeginnerPythonGuided } from "./provision-beginner-python-guided";
import { provisionBeginnerPythonBoundaries } from "./provision-beginner-python-boundaries";
import { provisionBeginnerPythonConsole } from "./provision-beginner-python-console";
import {
  provisionBeginnerPythonStudioNotebooks,
  provisionBeginnerPythonStudioOverviews,
} from "./provision-beginner-python-studio-notebooks";
import { provisionBeginnerPythonLedgerContracts } from "./provision-beginner-python-ledger-contracts";
import { provisionBeginnerPythonFoundationsNotebooks } from "./provision-beginner-python-foundations-notebooks";
import { provisionBeginnerPythonFeedback } from "./provision-beginner-python-feedback";
import { provisionPythonWorkspace } from "./provision-python-workspace";
import { provisionPythonKernelLesson } from "./provision-python-kernel-lesson";
import { provisionDesktopSetup } from "./provision-desktop-setup";
import { pythonSetupBody, pythonSetupTitles } from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-setup";
import { provisionBeginnerPythonWalkthroughs } from "./provision-beginner-python-walkthroughs";
import { provisionBeginnerReconciliation } from "./provision-beginner-python-reconciliation";
import { provisionMachineLearningRemaster } from "./provision-machine-learning-remaster";
import { provisionMlTeachingDepth } from "./provision-ml-teaching-depth";
import { provisionMlLessonNotebooks } from "./provision-ml-lesson-notebooks";
import { provisionMlConceptGuides } from "./provision-ml-concept-guides";
import { provisionMlModelCaseNotebooks } from "./provision-ml-model-case-notebooks";
import { provisionMlAppliedNotebooks } from "./provision-ml-applied-notebooks";
import {
  provisionMlEvidenceBank,
  provisionMlRegressionBank,
} from "./provision-ml-evidence-bank";
import { provisionMlSyllabusLessons } from "./provision-ml-syllabus-lessons";
import { provisionMlTheoryFirst } from "./provision-ml-theory-first";
import {
  provisionDataMiningTeaching,
  provisionDataMiningWebQuestions,
} from "./provision-data-mining-teaching";
import { provisionDataMiningWebPractice } from "./provision-data-mining-web-practice";
import { provisionDataMiningFeedback } from "./provision-data-mining-feedback";
import { provisionDataMiningConceptDepth } from "./provision-data-mining-concept-depth";
import { provisionModelClinics } from "./provision-model-clinics";
import { provisionLegacyAlignment } from "./provision-legacy-alignment";
import { provisionMiningDepth } from "./provision-mining-depth";
import { provisionMiningRevision } from "./provision-mining-revision";
import { provisionDataMiningManualAudit } from "./provision-data-mining-manual-audit";
import { provisionMiningAssessments } from "./provision-mining-assessments";
import { provisionMiningWeightingDepth } from "./provision-mining-weighting-depth";
import { provisionMiningContinuity } from "./provision-mining-continuity";
import { provisionDataMiningRemaster } from "./provision-data-mining-remaster";
import { provisionDataMiningTheory } from "./provision-data-mining-theory";
import { provisionDataMiningPracticeAids } from "./provision-data-mining-practice-aids";
import { provisionMicroeconomicsRemaster } from "./provision-microeconomics-remaster";
import { provisionMicroeconomicsBankDistractors } from "./provision-microeconomics-bank-distractors";
import { provisionMicroeconomicsFirmBank } from "./provision-microeconomics-firm-bank";
import { provisionMicroeconomicsFeedback } from "./provision-microeconomics-feedback";
import { provisionMicroShortReadingPractice } from "./provision-micro-short-reading-practice";
import { provisionMicroFoundationsDepth } from "./provision-micro-foundations-depth";
import { provisionMicroFoundationsVisuals } from "./provision-micro-foundations-visuals";
import { provisionMicroChapterVisuals } from "./provision-micro-chapter-visuals";
import { provisionMicroSectionOpenings } from "./provision-micro-section-openings";
import { provisionSectionOpenings } from "./provision-section-openings";
import { provisionMacroCaseDepth, provisionMacroTextbookVisuals } from "./provision-macroeconomics-textbook-visuals";
import { provisionTheoryDepth } from "./provision-theory-depth";
import { provisionMicroeconomicsGraphWalkthroughs } from "./provision-microeconomics-graph-walkthroughs";
import { provisionMicroeconomicsWorkshopPractice } from "./provision-microeconomics-workshop-practice";
import { provisionMicroeconomicsStudioInterpretation } from "./provision-microeconomics-studio-interpretation";
import { provisionMicroeconomicsTheory } from "./provision-microeconomics-theory";
import { provisionMicroeconomicsMediaPractice } from "./provision-microeconomics-media-practice";
import {
  provisionMicroeconomicsChapterPractice,
  provisionMicroeconomicsInherited,
} from "./provision-microeconomics-inherited";
import { provisionMacroeconomicsRemaster } from "./provision-macroeconomics-remaster";
import { provisionMacroeconomicsGraphWalkthroughs } from "./provision-macroeconomics-graph-walkthroughs";
import { provisionMacroeconomicsPolicyReasoning } from "./provision-macroeconomics-policy-reasoning";
import { provisionMacroeconomicsWorkshopTransfer } from "./provision-macroeconomics-workshop-transfer";
import { provisionMacroeconomicsStudioInterpretation } from "./provision-macroeconomics-studio-interpretation";
import { provisionMacroeconomicsTheoryPractice } from "./provision-macroeconomics-theory-practice";
import { provisionMacroeconomicsMediaPractice } from "./provision-macroeconomics-media-practice";
import { provisionMacroeconomicsFoundations } from "./provision-macroeconomics-foundations";
import { provisionMacroeconomicsFeedback } from "./provision-macroeconomics-feedback";
import { provisionMacroShortReadingPractice } from "./provision-macro-short-reading-practice";
import { provisionMacroeconomicsTwoAssessments, provisionMacroeconomicsTwoDraft, provisionMacroeconomicsTwoIntroductions, releaseMacroeconomicsTwo } from "./provision-macroeconomics-2";
import { provisionMacroeconomicsTwoTheory } from "./provision-macroeconomics-2-theory";
import { provisionTheoryCoherence } from "./provision-theory-coherence";
import { provisionMacroeconomicsTheoryReadings } from "./provision-macroeconomics-measurement-readings";
import { provisionMacroeconomicsReasoningBank } from "./provision-macroeconomics-reasoning-bank";
import { provisionMacroClinicSolutions } from "./provision-macroeconomics-clinic-solutions";
import { provisionMacroTwoOpeningDepth, provisionMacroTwoOpeningBank } from "./provision-macroeconomics-2-opening-depth";
import { provisionMacroTwoPolicyDepth } from "./provision-macroeconomics-2-policy-depth";
import { provisionMacroTwoFinanceDepth } from "./provision-macroeconomics-2-finance-depth";
import { provisionMacroTwoOutcomeDepth } from "./provision-macroeconomics-2-outcome-depth";
import { provisionMacroTwoMemoPractice } from "./provision-macroeconomics-2-memo-practice";
import { provisionMacroTwoFeedback } from "./provision-macroeconomics-2-feedback";
import {
  provisionDataMiningTextbookPath,
  provisionMacroTwoTextbookPath,
  provisionCoreTextbookPaths,
  provisionBusinessAnalysisTextbookPath,
} from "./provision-textbook-path";
import { provisionAnalyticsFoundations } from "./provision-analytics-foundations";
import { provisionAnalyticsMissingness } from "./provision-analytics-missingness";
import { provisionAnalyticsFeedback } from "./provision-analytics-feedback";
import { extendCrowdfundingDraft, provisionCrowdfundingDraft, releaseCrowdfundingCourse, renameCrowdfundingCourse } from "./provision-crowdfunding";
import { provisionCrowdfundingTextbook } from "./provision-crowdfunding-textbook";
import { provisionCrowdfundingBanking } from "./provision-crowdfunding-banking";
import { provisionCrowdfundingSources } from "./provision-crowdfunding-sources";
import { provisionCrowdfundingHistory } from "./provision-crowdfunding-history";
import { provisionCrowdfundingFeedback } from "./provision-crowdfunding-feedback";
import { provisionCrowdfundingIndustry } from "./provision-crowdfunding-industry";
import { provisionCrowdfundingPracticeClarity } from "./provision-crowdfunding-practice-clarity";
import { provisionBusinessAnalysisDraft, releaseBusinessAnalysisCourse } from "./provision-business-analysis";
import { provisionBusinessAnalysisFeedback } from "./provision-business-analysis-feedback";
import { provisionBAManualAudit } from "./provision-ba-manual-audit";
import { provisionBasicDataManualAudit } from "./provision-basic-data-manual-audit";
import { provisionIntroPythonManualAudit } from "./provision-intro-python-manual-audit";
import { provisionFinancePythonManualAudit } from "./provision-finance-python-manual-audit";
import { provisionRManualAudit } from "./provision-r-manual-audit";
import { provisionScienceManualAudit } from "./provision-science-manual-audit";
import { provisionFintechDraft, releaseFintechCourse } from "./provision-fintech-entrepreneurship";
import { provisionProfessionalEthics, remasterProfessionalEthics } from "./provision-professional-ethics";
import { provisionCoursePrograms, refineEcommerceProgramTags } from "./provision-course-programs";
import { provisionEcommerce } from "./provision-ecommerce";
import { provisionFintechExitReading } from "./provision-fintech-exit-reading";
import { provisionWebDesignDraft, releaseWebDesignCourse } from "./provision-web-design";
import { provisionEconometricsDraft, releaseEconometricsCourse } from "./provision-econometrics";
import { provisionEconometricsLabSolutions } from "./provision-econometrics-lab-solutions";
import { provisionEconometricsManualAudit } from "./provision-econometrics-manual-audit";
import { provisionEconometricsTwoManualAudit } from "./provision-econometrics-two-manual-audit";
import { provisionMacroTwoManualAudit } from "./provision-macro-two-manual-audit";
import { provisionMacroOneManualAudit } from "./provision-macro-one-manual-audit";
import { provisionMicroManualAudit } from "./provision-micro-manual-audit";
import { provisionInvestmentManualAudit } from "./provision-investment-manual-audit";
import { provisionTaxationManualAudit } from "./provision-taxation-manual-audit";
import { provisionDerivativesManualAudit } from "./provision-derivatives-manual-audit";
import { provisionSecuritiesManualAudit } from "./provision-securities-manual-audit";
import { provisionCrowdManualAudit } from "./provision-crowdfunding-manual-audit";
import { provisionResearchManualAudit } from "./provision-research-manual-audit";
import { provisionBigDataManualAudit } from "./provision-big-data-manual-audit";
import { provisionWebManualAudit } from "./provision-web-manual-audit";
import { completeEconometricsTwoDraft, provisionEconometricsTwoDid, provisionEconometricsTwoDiscontinuity, provisionEconometricsTwoDraft, provisionEconometricsTwoGraphs, provisionEconometricsTwoInstruments, provisionEconometricsTwoOverlap, provisionEconometricsTwoPanel, provisionEconometricsTwoStaggered, provisionEconometricsTwoSynthetic, provisionEconometricsTwoTimeSeries, releaseEconometricsTwo } from "./provision-econometrics-two";
import { provisionBusinessInformationSystems } from "./provision-business-information-systems";
import { provisionBusinessInformationWorkshopDownloads } from "./provision-business-information-workshop-downloads";
import { provisionStatistics } from "./provision-statistics";
import { completeAccountingDraft, provisionAccountingAdjustments, provisionAccountingCapital, provisionAccountingCashFlow, provisionAccountingCashReceivables, provisionAccountingClosing, provisionAccountingDraft, provisionAccountingInventory, provisionAccountingTransactions, releaseAccountingCourse } from "./provision-principles-of-accounting";
import { completeCorporateFinanceDraft, provisionCorporateFinanceBudget, provisionCorporateFinanceDraft, provisionCorporateFinanceLiquidity, provisionCorporateFinanceRisk, provisionCorporateFinanceStructure, provisionCorporateFinanceTimeValue, provisionCorporateFinanceValuation, releaseCorporateFinanceCourse } from "./provision-corporate-finance";
import { completeSecuritiesAnalysisDraft, provisionSecuritiesAnalysisDraft, provisionSecuritiesBondPricing, provisionSecuritiesBondRisk, provisionSecuritiesCashFlows, provisionSecuritiesComparatives, provisionSecuritiesDividends, provisionSecuritiesIssuer, provisionSecuritiesValuationFoundations, releaseSecuritiesAnalysisCourse } from "./provision-securities-analysis";
import { provisionSecuritiesVietnam } from "./provision-securities-vietnam";
import { provisionVietnamMarketOrderBook, provisionVietnamMarketTradingBank, provisionVietnamMarketTradingDetail, provisionVietnamSecuritiesMarkets } from "./provision-vietnam-securities-markets";
import { provisionLearnQualityPass } from "./provision-learn-quality-pass";
import { provisionBisManualAudit } from "./provision-bis-manual-audit";
import { provisionAccountingManualAudit } from "./provision-accounting-manual-audit";
import { provisionCorporateFinanceManualAudit } from "./provision-corporate-finance-manual-audit";
import { provisionVietnamMarketDepth } from "./provision-vietnam-market-depth";
import { provisionVietnamMarketAssessmentPreparation } from "./provision-vietnam-market-assessment-preparation";
import { provisionSqlSectionWorkshops } from "./provision-sql-section-workshops";
import { provisionSqlManualAudit } from "./provision-sql-manual-audit";
import { provisionStatisticsManualAudit } from "./provision-statistics-manual-audit";
import { provisionFintechManualAudit } from "./provision-fintech-manual-audit";
import { provisionMlOpeningDepth } from "./provision-ml-opening-depth";
import { provisionMlManualAudit } from "./provision-ml-manual-audit";
import { provisionDatavizGalleryIndexDepth } from "./provision-dataviz-gallery-index-depth";
import { provisionDatavizManualAudit } from "./provision-dataviz-manual-audit";
import { provisionWebOpeningDepth } from "./provision-web-opening-depth";
import { provisionBigDataOpeningDepth } from "./provision-big-data-opening-depth";
import { provisionDerivativesVietnam, reviseMarketFamilyBanks } from "./provision-market-family";
import { completeFinancialInvestmentDraft, provisionFinancialInvestmentDraft, provisionInvestmentBondCurrency, provisionInvestmentDiversification, provisionInvestmentFactors, provisionInvestmentGovernance, provisionInvestmentPerformance, provisionInvestmentRebalancing, provisionInvestmentReturns, releaseFinancialInvestmentCourse } from "./provision-financial-investment";
import { completeDerivativesAnalysisDraft, provisionDerivativeBinomial, provisionDerivativeBsm, provisionDerivativeControls, provisionDerivativeForward, provisionDerivativeHedging, provisionDerivativeOptions, provisionDerivativeSwaps, provisionDerivativesAnalysisDraft, releaseDerivativesAnalysis } from "./provision-derivatives-analysis";
import { completeDataVisualizationDraft, provisionDataVisualizationComparisons, provisionDataVisualizationDistributions, provisionDataVisualizationDraft, provisionDataVisualizationRelationships, provisionDataVisualizationTimeSeries, releaseDataVisualization } from "./provision-data-visualization";
import { provisionDatavizPythonGallery } from "./provision-dataviz-python-gallery";
import { alignTaxationTextbookMap, expandTaxationDepth, provisionTaxCalculationWorkshops, provisionTaxationCitClinic, provisionTaxationCustomsClinic, provisionTaxationExciseClinic, provisionTaxationInVietnam, provisionTaxationMockFinal, provisionTaxationPitClinic, provisionTaxationVatClinic, reviseTaxationExamPrep, reviseVietnamVat } from "./provision-taxation-in-vietnam";
import {
  provisionSqlAggregateUnit,
  provisionSqlDraft,
  provisionSqlImportUnit,
  provisionSqlJoinUnit,
  provisionSqlPeriodUnit,
  provisionSqlReconciliationUnit,
  provisionSqlViewUnit,
  provisionSqlWindowUnit,
  releaseSqlCourse,
} from "./provision-sql";
import {
  provisionAnalyticsDraft,
  releaseAnalyticsCourse,
  renameAnalyticsCourse,
} from "./provision-large-scale-data-analytics";
import { provisionReadingHeadings } from "./provision-reading-headings";
import { provisionUELCourses } from "./provision-uel-courses";
import { provisionGradingTrial } from "./provision-grading-trial";
import { gradingTrialCourse } from "../apps/web/sites/learn/lib/gradingTrial";
import {
  provisionCourseAssessments,
  provisionCourseEnrollmentCodes,
} from "./provision-course-assessments";
import {
  polishAppliedQuestionBanks,
  provisionAppliedDataScience,
  provisionAppliedFinance,
  provisionFinanceRotationCapacity,
} from "./provision-applied-learning";

const db = new PrismaClient();
const adminFingerprint =
  "7a41c8c2c18d536529cfbf0c12efde6a23683be84cd8ea9eaa013bb6e7a5d09d";
const json = (value: unknown) => value as Prisma.InputJsonValue;

const blueprint: Rule[] = [
  { kind: "SINGLE_CHOICE", difficulty: "EASY", count: 1, points: 1 },
  { kind: "TRUE_FALSE", difficulty: "EASY", count: 1, points: 1 },
  { kind: "MULTIPLE_CHOICE", difficulty: "MEDIUM", count: 1, points: 2 },
  { kind: "SHORT_ANSWER", difficulty: "MEDIUM", count: 1, points: 2 },
  { kind: "MATCHING", difficulty: "MEDIUM", count: 1, points: 2 },
  { kind: "ESSAY", difficulty: "HARD", count: 1, points: 2 },
];

function chapterQuestions(
  chapter: (typeof chapters)[number],
  translation?: (typeof vi.chapters)[number],
) {
  const rows: {
    kind: LearnQuestionKind;
    difficulty: LearnDifficulty;
    prompt: string;
    definition: Prisma.InputJsonValue;
  }[] = [];
  const add = (
    kind: LearnQuestionKind,
    difficulty: LearnDifficulty,
    prompt: string,
    definition: Definition,
  ) => rows.push({ kind, difficulty, prompt, definition: json(definition) });
  const concepts = chapter.concepts.map(({ term, meaning }, index) => ({
    term,
    meaning: translation?.concepts[index] ?? meaning,
  }));
  const pairs = concepts.map(({ term, meaning }) => ({
    left: term,
    right: meaning,
  }));
  for (const [index, { term, meaning }] of concepts.entries()) {
    const options = concepts.map(({ term }) => term);
    const next = concepts[(index + 1) % concepts.length]!;
    add(
      "SINGLE_CHOICE",
      "EASY",
      translation
        ? `Thuật ngữ nào phù hợp với mô tả sau? ${meaning}`
        : `Which term fits this description? ${meaning}`,
      { options, correct: [index] },
    );
    add(
      "TRUE_FALSE",
      "EASY",
      translation
        ? `Trong chương này, "${term}" có nghĩa là: ${index % 2 ? next.meaning : meaning}`
        : `In this chapter, "${term}" means: ${index % 2 ? next.meaning : meaning}`,
      {
        options: translation ? ["Đúng", "Sai"] : ["True", "False"],
        correct: [index % 2],
      },
    );
    add(
      "SHORT_ANSWER",
      "MEDIUM",
      translation
        ? `Viết thuật ngữ hoặc tên định danh Python theo mô tả sau: ${meaning}`
        : `Write the Python term or identifier described here: ${meaning}`,
      { accepted: [term, `${term}()`] },
    );
    add(
      "MULTIPLE_CHOICE",
      "MEDIUM",
      translation
        ? `Chọn hai thuật ngữ phù hợp với hai mô tả sau.\n1. ${meaning}\n2. ${next.meaning}`
        : `Choose both terms that match these descriptions.\n1. ${meaning}\n2. ${next.meaning}`,
      { options, correct: [index, (index + 1) % options.length] },
    );
    add(
      "MATCHING",
      "MEDIUM",
      translation
        ? "Ghép mỗi thuật ngữ với mô tả tương ứng."
        : "Match each term to its meaning.",
      {
        pairs: pairs.filter((_, position) => position !== index),
      },
    );
  }
  for (const { prompt, rubric } of translation?.scenarios ?? chapter.scenarios)
    add("ESSAY", "HARD", prompt, { rubric });
  return rows;
}

async function localizePythonFinance(tx: Prisma.TransactionClient) {
  const key = "python-finance-vi-v1";
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return;
  const course = await tx.course.findUnique({
    where: { id: pythonFinance.id },
    include: {
      modules: {
        include: {
          sessions: {
            include: { learnBank: { include: { questions: true } } },
          },
        },
      },
    },
  });
  if (!course) return;
  await tx.course.update({
    where: { id: course.id },
    data: {
      titleVi: course.titleVi ?? vi.course.title,
      descriptionVi: course.descriptionVi ?? vi.course.description,
    },
  });
  const overrides: Record<string, number> = {
    "control-conditional-walkthrough": 15,
    "control-loop-walkthrough": 12,
    "files-csv-walkthrough": 24,
    "tkinter-desktop-capstone": 90,
    "setup-desktop-setup": 30,
    "control-ledger-lab": 15,
    "files-read-and-report": 18,
  };
  for (const [index, chapter] of chapters.entries()) {
    const localized = vi.chapters[index]!;
    const plan = modulePlans[index]!;
    const module =
      course.modules.find(({ title }) => title === chapter.title) ??
      course.modules.find(({ order }) => order === index + 1);
    if (!module) continue;
    if (!module.titleVi)
      await tx.module.update({
        where: { id: module.id },
        data: { titleVi: localized.title },
      });
    const update = async (
      session: (typeof module.sessions)[number] | undefined,
      titleVi: string,
      contentVi?: string,
      estimatedMinutes?: number,
    ) => {
      if (!session) return;
      await tx.session.update({
        where: { id: session.id },
        data: {
          titleVi: session.titleVi ?? titleVi,
          contentVi: session.contentVi ?? contentVi,
          estimatedMinutes: session.estimatedMinutes ?? estimatedMinutes,
        },
      });
    };
    await update(
      module.sessions.find(
        (s) => s.title === chapter.title && s.type === "LESSON_TEXT",
      ),
      localized.title,
      localized.lesson,
    );
    await update(
      module.sessions.find(
        (s) => s.title === chapter.lab.title && s.type === "EXERCISE_CODING",
      ),
      localized.lab.title,
      localized.lab.prompt,
    );
    const quiz = module.sessions.find(
      (s) => s.title === `${chapter.title} exercise` && s.learnBank,
    );
    await update(quiz, `Bài kiểm tra: ${localized.title}`);
    for (const lesson of plan.lessons) {
      if (typeof lesson === "string") continue;
      const source = vi.modules[index] as Record<
        string,
        { title: string; content: string }
      >;
      const row =
        plan.key === "setup" && lesson.key === "desktop-setup"
          ? { title: pythonSetupTitles[1], content: pythonSetupBody[1] }
          : source[lesson.key]!;
      const slug = `${plan.key}-${lesson.key}`;
      await update(
        module.sessions.find((s) => s.id === `python-finance-${slug}`),
        row.title,
        row.content,
        overrides[slug],
      );
    }
    if (!quiz?.learnBank) continue;
    const bank = quiz.learnBank;
    if (!bank.titleVi)
      await tx.learnTestBank.update({
        where: { id: bank.id },
        data: { titleVi: `Ngân hàng câu hỏi: ${localized.title}` },
      });
    const translated = chapterQuestions(chapter, localized);
    for (const [position, source] of chapterQuestions(chapter).entries()) {
      const match = bank.questions.find(
        (q) =>
          !q.promptVi &&
          q.kind === source.kind &&
          q.prompt === source.prompt &&
          isDeepStrictEqual(q.definition, source.definition),
      );
      if (match)
        await tx.learnBankQuestion.update({
          where: { id: match.id },
          data: {
            promptVi: translated[position]!.prompt,
            definitionVi: translated[position]!.definition,
          },
        });
    }
    for (const [position, source] of appliedChecks[index]!.entries()) {
      const question = vi.applied[index]![position]!;
      await tx.learnBankQuestion.updateMany({
        where: {
          id: `python-finance-${plan.key}-applied-${position + 1}`,
          prompt: source.prompt,
          promptVi: null,
        },
        data: {
          promptVi: question.prompt,
          definitionVi: json({
            ...source.definition,
            ...("options" in question && { options: question.options }),
            ...("accepted" in question && { accepted: question.accepted }),
          }),
        },
      });
    }
  }

  const active = await tx.learnExerciseAttempt.findMany({
    where: {
      submittedAt: null,
      deadlineAt: { gt: new Date() },
      exercise: { session: { module: { courseId: course.id } } },
    },
    select: { id: true, questions: true },
  });
  for (const attempt of active) {
    const questions = attempt.questions as unknown as FrozenQuestion[];
    const source = await tx.learnBankQuestion.findMany({
      where: {
        id: { in: questions.map((q) => q.id) },
        promptVi: { not: null },
      },
    });
    const localized = questions.map((q) => {
      const current = source.find((row) => row.id === q.id);
      if (
        !current ||
        current.prompt !== q.prompt ||
        !isDeepStrictEqual(current.definition, q.definition)
      )
        return q;
      return attachVietnamese(
        q,
        current.promptVi,
        current.definitionVi as Definition | null,
      );
    });
    if (localized.some((q, index) => q !== questions[index])) {
      await tx.learnExerciseAttempt.update({
        where: { id: attempt.id },
        data: { questions: json(localized) },
      });
    }
  }
  await tx.learnProvisioning.create({ data: { key } });
}

async function localizeDemoCourse(tx: Prisma.TransactionClient) {
  const course = await tx.course.findFirst({
    where: { title: "Python for Data Science Masterclass" },
    select: { id: true },
  });
  if (!course) return;
  await tx.course.updateMany({
    where: { id: course.id, titleVi: null },
    data: {
      titleVi: "Python cho khoa học dữ liệu",
      descriptionVi:
        "Học Python từ đầu và làm quen với các thư viện khoa học dữ liệu như Pandas và NumPy.",
    },
  });
  await tx.module.updateMany({
    where: {
      courseId: course.id,
      title: "Section 1: Introduction to Python",
      titleVi: null,
    },
    data: { titleVi: "Giới thiệu Python" },
  });
  for (const [title, titleVi, contentVi] of [
    [
      "Welcome to the Course",
      "Chào mừng đến với khóa học",
      "# Chào mừng đến với Python!\n\nKhóa học này hướng dẫn Python từ những kiến thức cơ bản. Đây là một bài đọc mà giảng viên có thể soạn bằng Markdown.",
    ],
    ["How Python Works (Video)", "Video: Python hoạt động như thế nào?"],
    ["Your First Python Program", "Chương trình Python đầu tiên của bạn"],
  ])
    await tx.session.updateMany({
      where: { module: { courseId: course.id }, title, titleVi: null },
      data: { titleVi, contentVi },
    });
}

async function migrateLegacyExercises(tx: Prisma.TransactionClient) {
  const quizzes = await tx.quiz.findMany({
    where: { sessionId: { not: null }, session: { learnExercise: null } },
    include: { questions: { include: { answers: true } }, attempts: true },
  });
  for (const quiz of quizzes) {
    if (!quiz.sessionId) continue;
    const questions = quiz.questions.flatMap((question) => {
      const options = question.answers.map(({ text }) => text);
      const correct = question.answers.flatMap((answer, index) =>
        answer.isCorrect ? [index] : [],
      );
      if (!correct.length) return [];
      const kind: LearnQuestionKind =
        question.type === "TEXT"
          ? "SHORT_ANSWER"
          : correct.length === 1
            ? "SINGLE_CHOICE"
            : "MULTIPLE_CHOICE";
      return [
        {
          kind,
          difficulty: "EASY" as const,
          prompt: question.text,
          definition: json(
            kind === "SHORT_ANSWER"
              ? { accepted: correct.map((index) => options[index]) }
              : { options, correct },
          ),
        },
      ];
    });
    if (!questions.length) continue;
    const rules: Rule[] = [...new Set(questions.map(({ kind }) => kind))].map(
      (kind) => ({
        kind,
        difficulty: "EASY",
        count: Math.min(
          5,
          questions.filter((question) => question.kind === kind).length,
        ),
        points: 1,
      }),
    );
    await tx.learnTestBank.upsert({
      where: { sessionId: quiz.sessionId },
      update: {},
      create: {
        sessionId: quiz.sessionId,
        title: quiz.title,
        questions: { create: questions },
      },
    });
    await tx.learnExercise.create({
      data: {
        sessionId: quiz.sessionId,
        seconds: Math.max(
          300,
          rules.reduce((sum, { count }) => sum + count, 0) * 60,
        ),
        blueprint: json(rules),
        attempts: {
          create: quiz.attempts.map((attempt) => ({
            id: `legacy-${attempt.id}`,
            userId: attempt.userId,
            startedAt: attempt.attemptedAt,
            deadlineAt: new Date(attempt.attemptedAt.getTime() + 60_000),
            submittedAt: attempt.attemptedAt,
            score: attempt.score / 10,
            questions: [],
          })),
        },
      },
    });
  }
}

async function main() {
  await db.$transaction(
    async (tx) => {
      await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext('learn-initial-content-v1'))`;
      const [designated] = await tx.$queryRaw<{ id: string }[]>`
      SELECT "id" FROM "User" WHERE "emailVerified" IS NOT NULL
      AND encode(sha256(convert_to(lower("email"), 'UTF8')), 'hex') = ${adminFingerprint}
      LIMIT 1
    `;
      const grant = await tx.learnProvisioning.findUnique({
        where: { key: "initial-learn-admin" },
      });
      if (designated && !grant) {
        await tx.user.update({
          where: { id: designated.id },
          data: { canManageLearn: true },
        });
        await tx.learnProvisioning.create({
          data: { key: "initial-learn-admin" },
        });
      }

      const courseSeed = await tx.learnProvisioning.findUnique({
        where: { key: pythonFinance.id },
      });
      const author =
        designated ??
        (await tx.user.findFirst({
          where: { roles: { has: "ADMIN" }, emailVerified: { not: null } },
          orderBy: { createdAt: "asc" },
          select: { id: true },
        }));
      if (!courseSeed && author) {
        const course = await tx.course.create({
          data: {
            ...pythonFinance,
            authorId: author.id,
            isPublished: true,
            learnIcon: "python-finance",
          },
        });
        for (const [index, chapter] of chapters.entries()) {
          const module = await tx.module.create({
            data: {
              courseId: course.id,
              title: chapter.title,
              order: index + 1,
            },
          });
          await tx.session.createMany({
            data: [
              {
                moduleId: module.id,
                order: 1,
                type: "LESSON_TEXT",
                title: chapter.title,
                content: chapter.lesson,
              },
              {
                moduleId: module.id,
                order: 2,
                type: "EXERCISE_CODING",
                title: chapter.lab.title,
                content: chapter.lab.prompt,
                initialCode: chapter.lab.code,
                expectedOutput: chapter.lab.output,
                codingLanguage: "python",
              },
            ],
          });
          await tx.session.create({
            data: {
              moduleId: module.id,
              order: 3,
              type: "EXERCISE_QUIZ",
              title: `${chapter.title} exercise`,
              learnExercise: {
                create: {
                  seconds: chapter.hours === 6 ? 900 : 720,
                  blueprint: json(blueprint),
                },
              },
              learnBank: {
                create: {
                  title: `${chapter.title} question bank`,
                  questions: { create: chapterQuestions(chapter) },
                },
              },
            },
          });
        }
        await tx.learnProvisioning.create({ data: { key: pythonFinance.id } });
      } else if (!courseSeed) {
        console.warn(
          "Learning Hub course provisioning requires a verified course author.",
        );
      }
      if (!designated && !grant)
        console.warn(
          "Learning Hub admin provisioning is waiting for the verified account.",
        );

      await provisionPythonFinanceCurriculum(tx, blueprint);
      await localizePythonFinance(tx);
      await localizeDemoCourse(tx);
      await migrateLegacyExercises(tx);
      await provisionLearningCompletion(tx);
      await provisionAppliedFinance(tx, blueprint);
      await provisionFinanceRotationCapacity(tx);
      await provisionAppliedDataScience(tx);
      await polishAppliedQuestionBanks(tx);
      await provisionMicroeconomics(tx, author?.id);
      await enrichMicroeconomics(tx);
      const macroCreated = await provisionMacroeconomics(tx, author?.id);
      const researchCreated = await provisionResearchMethods(tx, author?.id);
      await provisionCourseEnrollmentCodes(tx);
      await provisionCourseAssessments(tx);
      await expandResearchMethods(tx);
      await provisionStudyStudios(tx);
      await provisionReadingEnrichment(tx);
      await provisionWorkedSolutions(tx);
      await provisionUELCourses(tx, author?.id);
      await provisionCourseIntroductions(tx);
      await provisionFinanceCourseTitles(tx);
      await provisionLessonVisuals(tx);
      await provisionReadingFigures(tx);
      await provisionReadingSamples(tx);
      await provisionRFinanceSections(tx);
      await provisionRFoundationsVi(tx);
      await provisionRReturnsSection(tx);
      await provisionRVisualizationSection(tx);
      await provisionRSeriesSection(tx);
      await provisionRAppliedSections(tx);
      await provisionRSectionExplorations(tx);
      await provisionStructuredReadings(tx);
      await provisionLessonCodeCorrections(tx);
      await provisionReadingDepth(tx);
      await provisionReadingHeadings(tx);
      await provisionRStandaloneLessons(tx);
      await provisionRLessonAids(tx);
      await provisionRTeachingFormat(tx);
      await provisionRFinanceRemaster(tx);
      await provisionPythonFinancePractice(tx);
      await provisionBeginnerPythonRemaster(tx);
      await provisionBeginnerPythonEvidence(tx);
      await provisionBeginnerPythonDiagnostics(tx);
      await provisionBeginnerReconciliation(tx);
      await provisionBeginnerPythonWalkthroughs(tx);
      await provisionBeginnerPythonLanguage(tx);
      await provisionBeginnerPythonLegacyPractice(tx);
      await provisionBeginnerPythonCapstone(tx);
      await provisionBeginnerPythonMedia(tx);
      await provisionBeginnerPythonMediaNotebooks(tx);
      await provisionBeginnerPythonTheory(tx);
      await provisionBeginnerPythonApplicationTheory(tx);
      await provisionBeginnerPythonStrings(tx);
      await provisionBeginnerPythonControl(tx);
      await provisionBeginnerPythonData(tx);
      await provisionBeginnerPythonBasics(tx);
      await provisionBeginnerPythonDesktop(tx);
      await provisionBeginnerPythonGuided(tx);
      await provisionBeginnerPythonBoundaries(tx);
      await provisionBeginnerPythonConsole(tx);
      await provisionBeginnerPythonStudioNotebooks(tx);
      await provisionBeginnerPythonStudioOverviews(tx);
      await provisionBeginnerPythonLedgerContracts(tx);
      await provisionBeginnerPythonFoundationsNotebooks(tx);
      await provisionBeginnerPythonFeedback(tx);
      await provisionMachineLearningRemaster(tx);
      await provisionMlTeachingDepth(tx);
      await provisionMlLessonNotebooks(tx);
      await provisionMlAppliedNotebooks(tx);
      await provisionMlEvidenceBank(tx);
      await provisionMlTheoryFirst(tx);
      await provisionMlRegressionBank(tx);
      await provisionMlSyllabusLessons(tx);
      await provisionMlConceptGuides(tx);
      await provisionMlModelCaseNotebooks(tx);
      await provisionDataMiningRemaster(tx);
      await provisionDataMiningTeaching(tx);
      await provisionDataMiningTheory(tx);
      await provisionDataMiningPracticeAids(tx);
      await provisionMicroeconomicsRemaster(tx);
      await provisionMicroeconomicsGraphWalkthroughs(tx);
      await provisionMicroeconomicsWorkshopPractice(tx);
      await provisionMicroeconomicsStudioInterpretation(tx);
      await provisionMicroeconomicsBankDistractors(tx);
      await provisionMicroeconomicsTheory(tx);
      await provisionMicroeconomicsMediaPractice(tx);
      await provisionMacroeconomicsRemaster(tx);
      await provisionMacroeconomicsGraphWalkthroughs(tx);
      await provisionMacroeconomicsPolicyReasoning(tx);
      await provisionMacroeconomicsWorkshopTransfer(tx);
      await provisionMacroeconomicsStudioInterpretation(tx);
      await provisionMacroeconomicsTheoryPractice(tx);
      await provisionMacroeconomicsMediaPractice(tx);
      await provisionMacroeconomicsFoundations(tx);
      await provisionMacroeconomicsTwoDraft(tx, author?.id);
      await provisionMacroeconomicsTwoAssessments(tx);
      await releaseMacroeconomicsTwo(tx);
      await provisionMacroeconomicsTwoIntroductions(tx);
      await provisionMacroeconomicsTwoTheory(tx);
      await provisionAnalyticsDraft(tx, author?.id);
      await renameAnalyticsCourse(tx);
      await releaseAnalyticsCourse(tx);
      await provisionAnalyticsFoundations(tx);
      await provisionAnalyticsMissingness(tx);
      await provisionAnalyticsFeedback(tx);
      await provisionCrowdfundingDraft(tx, author?.id);
      await extendCrowdfundingDraft(tx);
      await releaseCrowdfundingCourse(tx);
      await renameCrowdfundingCourse(tx);
      await provisionCrowdfundingTextbook(tx);
      await provisionCrowdfundingBanking(tx);
      await provisionCrowdfundingSources(tx);
      await provisionCrowdfundingHistory(tx);
      await provisionCrowdfundingFeedback(tx);
      await provisionCrowdfundingIndustry(tx);
      await provisionCrowdfundingPracticeClarity(tx);
      await provisionBusinessAnalysisDraft(tx, author?.id);
      await releaseBusinessAnalysisCourse(tx);
      await provisionBusinessAnalysisTextbookPath(tx);
      await provisionBusinessAnalysisFeedback(tx);
      await provisionFintechDraft(tx, author?.id);
      await releaseFintechCourse(tx);
      await provisionProfessionalEthics(tx, author?.id);
      await remasterProfessionalEthics(tx);
      await provisionFintechExitReading(tx);
      await provisionWebDesignDraft(tx, author?.id);
      await releaseWebDesignCourse(tx);
      await provisionEconometricsDraft(tx, author?.id);
      await releaseEconometricsCourse(tx);
      await provisionEconometricsLabSolutions(tx);
      await provisionEconometricsTwoDraft(tx, author?.id);
      await provisionEconometricsTwoGraphs(tx);
      await provisionEconometricsTwoOverlap(tx);
      await provisionEconometricsTwoDiscontinuity(tx);
      await provisionEconometricsTwoInstruments(tx);
      await provisionEconometricsTwoPanel(tx);
      await provisionEconometricsTwoDid(tx);
      await provisionEconometricsTwoStaggered(tx);
      await provisionEconometricsTwoSynthetic(tx);
      await provisionEconometricsTwoTimeSeries(tx);
      await completeEconometricsTwoDraft(tx);
      await releaseEconometricsTwo(tx);
      await provisionBusinessInformationSystems(tx, author?.id);
      await provisionBusinessInformationWorkshopDownloads(tx);
      await provisionStatistics(tx, author?.id);
      await provisionAccountingDraft(tx, author?.id);
      await provisionAccountingTransactions(tx);
      await provisionAccountingAdjustments(tx);
      await provisionAccountingClosing(tx);
      await provisionAccountingInventory(tx);
      await provisionAccountingCashReceivables(tx);
      await provisionAccountingCapital(tx);
      await provisionAccountingCashFlow(tx);
      await completeAccountingDraft(tx);
      await releaseAccountingCourse(tx);
      await provisionCorporateFinanceDraft(tx, author?.id);
      await provisionCorporateFinanceTimeValue(tx);
      await provisionCorporateFinanceBudget(tx);
      await provisionCorporateFinanceRisk(tx);
      await provisionCorporateFinanceValuation(tx);
      await provisionCorporateFinanceStructure(tx);
      await provisionCorporateFinanceLiquidity(tx);
      await completeCorporateFinanceDraft(tx);
      await releaseCorporateFinanceCourse(tx);
      await provisionSecuritiesAnalysisDraft(tx, author?.id);
      await provisionSecuritiesIssuer(tx);
      await provisionSecuritiesValuationFoundations(tx);
      await provisionSecuritiesDividends(tx);
      await provisionSecuritiesCashFlows(tx);
      await provisionSecuritiesComparatives(tx);
      await provisionSecuritiesBondPricing(tx);
      await provisionSecuritiesBondRisk(tx);
      await completeSecuritiesAnalysisDraft(tx);
      await releaseSecuritiesAnalysisCourse(tx);
      await provisionSecuritiesVietnam(tx);
      await provisionFinancialInvestmentDraft(tx, author?.id);
      await provisionInvestmentReturns(tx);
      await provisionInvestmentDiversification(tx);
      await provisionInvestmentFactors(tx);
      await provisionInvestmentBondCurrency(tx);
      await provisionInvestmentRebalancing(tx);
      await provisionInvestmentPerformance(tx);
      await provisionInvestmentGovernance(tx);
      await completeFinancialInvestmentDraft(tx);
      await releaseFinancialInvestmentCourse(tx);
      await provisionDerivativesAnalysisDraft(tx, author?.id);
      await provisionDerivativeHedging(tx);
      await provisionDerivativeForward(tx);
      await provisionDerivativeSwaps(tx);
      await provisionDerivativeOptions(tx);
      await provisionDerivativeBinomial(tx);
      await provisionDerivativeBsm(tx);
      await provisionDerivativeControls(tx);
      await completeDerivativesAnalysisDraft(tx);
      await releaseDerivativesAnalysis(tx);
      await provisionVietnamSecuritiesMarkets(tx, author?.id);
      await provisionVietnamMarketTradingDetail(tx);
      await provisionVietnamMarketOrderBook(tx);
      await provisionVietnamMarketTradingBank(tx);
      await provisionDerivativesVietnam(tx);
      await reviseMarketFamilyBanks(tx);
      await provisionSqlDraft(tx, author?.id);
      await provisionSqlImportUnit(tx);
      await provisionSqlJoinUnit(tx);
      await provisionSqlAggregateUnit(tx);
      await provisionSqlPeriodUnit(tx);
      await provisionSqlWindowUnit(tx);
      await provisionSqlViewUnit(tx);
      await provisionSqlReconciliationUnit(tx);
      await releaseSqlCourse(tx);
      await provisionDataVisualizationDraft(tx, author?.id);
      await provisionDataVisualizationComparisons(tx);
      await provisionDataVisualizationDistributions(tx);
      await provisionDataVisualizationRelationships(tx);
      await provisionDataVisualizationTimeSeries(tx);
      await completeDataVisualizationDraft(tx);
      await releaseDataVisualization(tx);
      const pythonGallery = await provisionDatavizPythonGallery(tx);
      if (pythonGallery) console.info("Data Visualization Python gallery:", pythonGallery);
      if (await provisionTaxationInVietnam(tx, author?.id)) console.info("Published bilingual Taxation in Vietnam course.");
      await alignTaxationTextbookMap(tx);
      await reviseVietnamVat(tx);
      await reviseTaxationExamPrep(tx);
      await provisionTaxationMockFinal(tx);
      await expandTaxationDepth(tx);
      await provisionTaxationCustomsClinic(tx);
      await provisionTaxationExciseClinic(tx);
      await provisionTaxationVatClinic(tx);
      await provisionTaxationCitClinic(tx);
      await provisionTaxationPitClinic(tx);
      await provisionTaxCalculationWorkshops(tx);
      await provisionPythonWorkspace(tx);
      await provisionPythonKernelLesson(tx);
      await provisionDesktopSetup(tx);
      await provisionTheoryCoherence(tx);
      await provisionCoreTextbookPaths(tx);
      await provisionMacroeconomicsTheoryReadings(tx);
      await provisionMacroClinicSolutions(tx);
      await provisionMacroeconomicsFeedback(tx);
      await provisionMacroeconomicsReasoningBank(tx);
      await provisionMacroShortReadingPractice(tx);
      await provisionMicroeconomicsInherited(tx);
      await provisionMicroeconomicsChapterPractice(tx);
      await provisionMicroeconomicsFirmBank(tx);
      await provisionMicroeconomicsFeedback(tx);
      await provisionMicroShortReadingPractice(tx);
      await provisionMicroFoundationsDepth(tx);
      await provisionMicroFoundationsVisuals(tx);
      await provisionMicroChapterVisuals(tx);
      await provisionMicroSectionOpenings(tx);
      await provisionMacroTwoTextbookPath(tx);
      await provisionMacroTwoOpeningDepth(tx);
      await provisionMacroTwoOpeningBank(tx);
      await provisionMacroTwoPolicyDepth(tx);
      await provisionMacroTwoFinanceDepth(tx);
      await provisionMacroTwoOutcomeDepth(tx);
      await provisionMacroTwoMemoPractice(tx);
      await provisionMacroTwoFeedback(tx);
      const openings = await provisionSectionOpenings(tx);
      if (Object.keys(openings).length) console.info("Section introductions:", openings);
      const macroTextbookReadings = await provisionMacroTextbookVisuals(tx);
      if (macroTextbookReadings) console.info(`Macroeconomics I: ${macroTextbookReadings} expanded textbook lessons.`);
      const macroCases = await provisionMacroCaseDepth(tx);
      if (macroCases) console.info(`Macroeconomics I: ${macroCases} expanded policy cases.`);
      await provisionDataMiningTextbookPath(tx);
      await provisionDataMiningWebPractice(tx);
      await provisionDataMiningWebQuestions(tx);
      await provisionDataMiningFeedback(tx);
      await provisionDataMiningConceptDepth(tx);
      const theoryDepth = await provisionTheoryDepth(tx);
      if (Object.keys(theoryDepth).length) console.info("Expanded theory sessions:", theoryDepth);
      const modelClinics = await provisionModelClinics(tx);
      if (Object.keys(modelClinics).length) console.info("Model clinics:", modelClinics);
      const legacyAlignment = await provisionLegacyAlignment(tx);
      if (legacyAlignment) console.info("Legacy course alignment:", legacyAlignment);
      const miningDepth = await provisionMiningDepth(tx);
      if (miningDepth) console.info("Data Mining visualization and theory:", miningDepth);
      const miningRevision = await provisionMiningRevision(tx);
      if (miningRevision) console.info("Data Mining instructional structure:", miningRevision);
      const miningContinuity = await provisionMiningContinuity(tx);
      if (miningContinuity) console.info("Data Mining cases and applications:", miningContinuity);
      const miningAssessments = await provisionMiningAssessments(tx);
      if (miningAssessments) console.info("Data Mining assessment evidence:", miningAssessments);
      const miningWeighting = await provisionMiningWeightingDepth(tx);
      if (miningWeighting) console.info("Data Mining text weighting lessons:", miningWeighting);
      const lessonQualityChanges = await provisionLearnQualityPass(tx);
      if (Object.keys(lessonQualityChanges).length) console.info("Learn lesson quality updates:", lessonQualityChanges);
      const miningManualAudit = await provisionDataMiningManualAudit(tx);
      if (miningManualAudit) console.info("Data Mining manual review updates:", miningManualAudit);
      const bisManualAudit = await provisionBisManualAudit(tx);
      if (bisManualAudit) console.info("Business Information Systems manual audit:", bisManualAudit);
      const accountingManualAudit = await provisionAccountingManualAudit(tx);
      if (accountingManualAudit) console.info("Principles of Accounting manual audit:", accountingManualAudit);
      const corporateFinanceManualAudit = await provisionCorporateFinanceManualAudit(tx);
      if (corporateFinanceManualAudit) console.info("Corporate Finance manual audit:", corporateFinanceManualAudit);
      const marketDepthChanges = await provisionVietnamMarketDepth(tx);
      if (marketDepthChanges) console.info("Securities Markets lesson depth:", marketDepthChanges);
      const marketAssessmentPrep = await provisionVietnamMarketAssessmentPreparation(tx);
      if (marketAssessmentPrep) console.info("Securities Markets assessment preparation:", marketAssessmentPrep);
      const sqlWorkshops = await provisionSqlSectionWorkshops(tx);
      if (sqlWorkshops) console.info("SQL section workshop readings:", sqlWorkshops);
      const sqlManualAudit = await provisionSqlManualAudit(tx);
      if (sqlManualAudit) console.info("SQL manual review updates:", sqlManualAudit);
      const statisticsManualAudit = await provisionStatisticsManualAudit(tx);
      if (statisticsManualAudit) console.info("Statistics manual review updates:", statisticsManualAudit);
      const fintechManualAudit = await provisionFintechManualAudit(tx);
      if (fintechManualAudit) console.info("FinTech Entrepreneurship manual review updates:", fintechManualAudit);
      const mlOpeningChanges = await provisionMlOpeningDepth(tx);
      if (mlOpeningChanges) console.info("Machine Learning opening depth:", mlOpeningChanges);
      const mlManualAudit = await provisionMlManualAudit(tx);
      if (mlManualAudit) console.info("Machine Learning manual review updates:", mlManualAudit);
      const galleryIndexChanges = await provisionDatavizGalleryIndexDepth(tx);
      if (galleryIndexChanges) console.info("Data Visualization gallery index depth:", galleryIndexChanges);
      const datavizManualAudit = await provisionDatavizManualAudit(tx);
      if (datavizManualAudit) console.info("Data Visualization manual review updates:", datavizManualAudit);
      const econometricsManualAudit = await provisionEconometricsManualAudit(tx);
      if (econometricsManualAudit) console.info("Econometrics I manual review updates:", econometricsManualAudit);
      const econometricsTwoManualAudit = await provisionEconometricsTwoManualAudit(tx);
      if (econometricsTwoManualAudit) console.info("Econometrics II manual review updates:", econometricsTwoManualAudit);
      const macroTwoManualAudit = await provisionMacroTwoManualAudit(tx);
      if (macroTwoManualAudit) console.info("Macroeconomics II manual review updates:", macroTwoManualAudit);
      const macroOneManualAudit = await provisionMacroOneManualAudit(tx);
      if (macroOneManualAudit) console.info("Macroeconomics I manual review updates:", macroOneManualAudit);
      const microManualAudit = await provisionMicroManualAudit(tx);
      if (microManualAudit) console.info("Microeconomics manual review updates:", microManualAudit);
      const investmentManualAudit = await provisionInvestmentManualAudit(tx);
      if (investmentManualAudit) console.info("Financial Investment manual review updates:", investmentManualAudit);
      const taxationManualAudit = await provisionTaxationManualAudit(tx);
      if (taxationManualAudit) console.info("Taxation in Vietnam manual review updates:", taxationManualAudit);
      const derivativesManualAudit = await provisionDerivativesManualAudit(tx);
      if (derivativesManualAudit) console.info("Derivatives Analysis manual review updates:", derivativesManualAudit);
      const securitiesManualAudit = await provisionSecuritiesManualAudit(tx);
      if (securitiesManualAudit) console.info("Securities Analysis manual review updates:", securitiesManualAudit);
      const crowdManualAudit = await provisionCrowdManualAudit(tx);
      if (crowdManualAudit) console.info("Crowdfunding manual review updates:", crowdManualAudit);
      const researchManualAudit = await provisionResearchManualAudit(tx);
      if (researchManualAudit) console.info("Learn Research Methods manual review updates:", researchManualAudit);
      const webOpeningChanges = await provisionWebOpeningDepth(tx);
      if (webOpeningChanges) console.info("Web Design opening depth:", webOpeningChanges);
      const webManualAudit = await provisionWebManualAudit(tx);
      if (webManualAudit) console.info("Web Design manual review updates:", webManualAudit);
      const baManualAudit = await provisionBAManualAudit(tx);
      if (baManualAudit) console.info("Business Analysis manual review updates:", baManualAudit);
      const basicDataManualAudit = await provisionBasicDataManualAudit(tx);
      if (basicDataManualAudit) console.info("Foundations of Data Analysis manual review updates:", basicDataManualAudit);
      const introPythonManualAudit = await provisionIntroPythonManualAudit(tx);
      if (introPythonManualAudit) console.info("Introduction to Python manual review updates:", introPythonManualAudit);
      const financePythonManualAudit = await provisionFinancePythonManualAudit(tx);
      if (financePythonManualAudit) console.info("Python for Finance manual review updates:", financePythonManualAudit);
      const rManualAudit = await provisionRManualAudit(tx);
      if (rManualAudit) console.info("R for Finance manual review updates:", rManualAudit);
      const scienceManualAudit = await provisionScienceManualAudit(tx);
      if (scienceManualAudit) console.info("Masterclass lesson and assessment audit:", scienceManualAudit);
      const bigDataOpeningChanges = await provisionBigDataOpeningDepth(tx);
      if (bigDataOpeningChanges) console.info("Big Data opening depth:", bigDataOpeningChanges);
      const bigDataManualAudit = await provisionBigDataManualAudit(tx);
      if (bigDataManualAudit) console.info("Big Data manual review updates:", bigDataManualAudit);
      for (const courseId of [
        ...(macroCreated ? [macroeconomics.id] : []),
        ...(researchCreated ? [researchMethods.id] : []),
      ]) {
        await validateCourseAssessments(tx, courseId);
        await tx.course.update({
          where: { id: courseId },
          data: { isPublished: true },
        });
      }
      await provisionCoursePrograms(tx);
      await refineEcommerceProgramTags(tx);
      await provisionEcommerce(tx, author?.id);
      await provisionAptis(tx);
      const courses = await tx.course.findMany({
        where: { id: { notIn: [gradingTrialCourse, ...aptisCourseIds] } },
        orderBy: { createdAt: "asc" },
        select: { id: true, title: true, learnIcon: true },
      });
      const available = new Set(Object.keys(courseIcons));
      for (const course of courses)
        if (course.learnIcon) available.delete(course.learnIcon);
      for (const course of courses.filter(({ learnIcon }) => !learnIcon)) {
        const preferred = getCourseIcon(null, course.title);
        const icon =
          [...available].find(
            (key) => courseIcons[key as keyof typeof courseIcons] === preferred,
          ) ?? available.values().next().value;
        if (icon) {
          await tx.course.update({
            where: { id: course.id },
            data: { learnIcon: icon },
          });
          available.delete(icon);
        }
      }
      if (designated) await provisionGradingTrial(tx, designated.id);
    },
    { timeout: 60_000 },
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
