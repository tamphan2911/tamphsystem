import { outlineFor } from "../uel/outlines";
import { canvas } from "./canvas";
import { canvasDecisionWorkshop } from "./canvas-decision-workshop";
import { canvasDelivery } from "./canvas-delivery";
import { canvasDesign } from "./canvas-design";
import { canvasEvidence } from "./canvas-evidence";
import { canvasExperimentDesign } from "./canvas-experiment-design";
import { canvasWorkshop } from "./canvas-workshop";
import { capital } from "./capital";
import { cohortCashWorkshop } from "./cohort-cash-workshop";
import { commitmentLimits } from "./commitment-limits";
import { competitiveEvidence } from "./competitive-evidence";
import { competition } from "./competition";
import { credit } from "./credit";
import { capacity, concentration } from "./credit-decisions";
import { dataFlowReview } from "./data-flow-review";
import { discovery } from "./discovery";
import { discoveryCommitments } from "./discovery-commitments";
import { discoveryDecisions } from "./discovery-decisions";
import { discoveryMeasures } from "./discovery-measures";
import { discoveryRecords } from "./discovery-records";
import { discoveryWorkshop } from "./discovery-workshop";
import { economics } from "./economics";
import { economicsCohorts } from "./economics-cohorts";
import { economicsDrivers } from "./economics-drivers";
import { ecosystem } from "./ecosystem";
import { ecosystemAccess } from "./ecosystem-access";
import { ecosystemLedgers } from "./ecosystem-ledgers";
import { ecosystemRoles } from "./ecosystem-roles";
import { ecosystemServiceEvidence } from "./ecosystem-service-evidence";
import { experiments } from "./experiments";
import { financingSequence } from "./financing-sequence";
import { financingWorkshop } from "./financing-workshop";
import { funding } from "./funding";
import { fundingConversion } from "./funding-conversion";
import { fundingReviewEvidence } from "./funding-review-evidence";
import { fundingTermsWorkshop } from "./funding-terms-workshop";
import { governance } from "./governance";
import { investmentTerms } from "./investment-terms";
import { interviewDesign } from "./interview-design";
import { mixAndCapacity } from "./mix-and-capacity";
import { fintechCourseId } from "./model";
import { monitoring } from "./monitoring";
import { monitoringDiagnostics } from "./monitoring-diagnostics";
import { monitoringDecisions } from "./monitoring-decisions";
import { monitoringFoundations } from "./monitoring-foundations";
import { monitoringPortfolio } from "./monitoring-portfolio";
import { opportunity } from "./opportunity";
import { originationCash } from "./origination-cash";
import { originationControls } from "./origination-controls";
import { originationEvidence } from "./origination-evidence";
import { originationTerms } from "./origination-foundation";
import { originationRisk } from "./origination-risk";
import { paymentAdjustments } from "./payment-adjustments";
import { payoutWorkshop } from "./payout-workshop";
import { partnerContracts } from "./partner-contracts";
import { partnerDataControls } from "./partner-data-controls";
import { partnerExit } from "./partner-exit";
import { partnerOperation } from "./partner-operation";
import { pilotControls } from "./pilot-controls";
import { pitchEvidence } from "./pitch-evidence";
import { pricing } from "./pricing";
import { pricingWorkshop } from "./pricing-workshop";
import { problemEvidence } from "./problem-evidence";
import { providerWorkshop } from "./provider-workshop";
import { runway } from "./runway";
import { restartWorkshop } from "./restart-workshop";
import { riskTriggers } from "./risk-triggers";
import { segments } from "./segments";
import { sectors } from "./sectors";
import { statusMovement } from "./status-movement";
import { throughput } from "./throughput";
import { underwritingPolicy } from "./underwriting-policy";
import { underwritingWorkshop } from "./underwriting-workshop";

const authored = {
  ecosystem: [
    ecosystem[0]!,
    ecosystemLedgers[0]!,
    ecosystem[1]!,
    paymentAdjustments,
    ecosystemRoles[0]!,
    ...ecosystemLedgers.slice(1),
    payoutWorkshop,
    ecosystemServiceEvidence[1]!,
    sectors[0]!,
    ecosystemServiceEvidence[0]!,
    ecosystemRoles[1]!,
    sectors[1]!,
    opportunity[0]!,
    ecosystemServiceEvidence[2]!,
    opportunity[1]!,
    ecosystemAccess,
  ],
  competition: [
    competition[0]!,
    competitiveEvidence[0]!,
    competitiveEvidence[1]!,
    partnerContracts[0]!,
    competitiveEvidence[2]!,
    competition[2]!,
    ...governance,
    partnerDataControls[0]!,
    dataFlowReview,
    partnerOperation[0]!,
    competition[1]!,
    ...partnerOperation.slice(1),
    partnerContracts[1]!,
    partnerDataControls[1]!,
    partnerExit,
    providerWorkshop,
  ],
  discovery: [
    ...discovery,
    interviewDesign[0]!,
    ...discoveryRecords.slice(0, 2),
    interviewDesign[1]!,
    discoveryRecords[2]!,
    segments[0]!,
    problemEvidence[0]!,
    discoveryMeasures[0]!,
    problemEvidence[1]!,
    discoveryCommitments[0]!,
    segments[1]!,
    ...discoveryMeasures.slice(1),
    discoveryWorkshop,
    discoveryCommitments[1]!,
    discoveryDecisions,
  ],
  canvas: [
    ...canvasDesign.slice(0, 2),
    canvasEvidence[0]!,
    ...canvasDesign.slice(2, 4),
    canvasExperimentDesign[0]!,
    canvasDelivery[0]!,
    ...canvas,
    canvasEvidence[1]!,
    canvasDesign[4]!,
    ...canvasExperimentDesign.slice(1),
    ...experiments,
    canvasDelivery[1]!,
    canvasWorkshop,
    canvasEvidence[2]!,
    canvasDecisionWorkshop,
  ],
  economics: [
    ...pricing.slice(0, 1),
    ...economicsDrivers.slice(0, 3),
    ...economics,
    ...pricing.slice(1),
    ...mixAndCapacity,
    economicsDrivers[3]!,
    throughput,
    economicsCohorts[0]!,
    pricingWorkshop,
    ...runway,
    ...economicsCohorts.slice(1),
    cohortCashWorkshop,
  ],
  funding: [
    ...capital,
    ...funding,
    ...financingSequence.slice(0, 2),
    fundingReviewEvidence[0]!,
    fundingConversion[0]!,
    ...investmentTerms,
    fundingConversion[1]!,
    ...financingSequence.slice(2),
    ...pitchEvidence,
    ...fundingReviewEvidence.slice(1),
    financingWorkshop,
    fundingTermsWorkshop,
  ],
  underwriting: [
    ...originationTerms,
    ...originationCash.slice(0, 2),
    originationEvidence[0]!,
    capacity,
    originationCash[2]!,
    originationEvidence[1]!,
    ...originationRisk,
    commitmentLimits,
    ...credit,
    underwritingPolicy[0]!,
    originationControls[0]!,
    underwritingPolicy[1]!,
    ...originationControls.slice(1),
    underwritingWorkshop,
  ],
  risk: [
    ...monitoringFoundations.slice(0, 3),
    riskTriggers[0]!,
    monitoringFoundations[3]!,
    monitoringDiagnostics[2]!,
    ...monitoringPortfolio.slice(0, 3),
    ...monitoring,
    ...monitoringDiagnostics.slice(0, 2),
    statusMovement,
    monitoringPortfolio[3]!,
    concentration,
    riskTriggers[1]!,
    monitoringDecisions[0]!,
    riskTriggers[2]!,
    ...monitoringDecisions.slice(1, 3),
    pilotControls,
    monitoringDecisions[3]!,
    restartWorkshop,
  ],
};

// This is the editorial order. Release assembly adds reviews, exams and the capstone.
export const fintechDraft = outlineFor(fintechCourseId).chapters.map(
  ([key, title]) => {
    if (!Object.hasOwn(authored, key))
      throw new Error(`Missing draft section: ${key}`);
    return { key, title, lessons: authored[key as keyof typeof authored] };
  },
);
