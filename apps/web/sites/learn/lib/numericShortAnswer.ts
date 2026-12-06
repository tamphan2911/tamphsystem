import type { FrozenQuestion } from "./exerciseRules";
import type { WrittenGrade } from "./gradingRules";

const numberToken = String.raw`[+−-]?\d+(?:[.,]\d+)?`;
const resultOnlyEnding = String.raw`(?:\s+(?:credits?|points?|units?|điểm|đơn vị))?\s*[.!]?$`;
const bareNumber = new RegExp(`^(${numberToken})${resultOnlyEnding}`, "iu");
const ending = new RegExp(`^${resultOnlyEnding}`, "iu");
const bareEquation = new RegExp(
  String.raw`^${numberToken}(?:\s*[+−*/×÷-]\s*${numberToken})+\s*=\s*(${numberToken})[.!]?$`,
  "u",
);
const statedResult = new RegExp(
  String.raw`(?:^|[.!?;\n])\s*(?:(?:the\s+)?(?:correct\s+)?(?:answer|result|output|quotient|remainder|ending balance|remaining (?:balance|amount|credits))\s*(?:is|equals|:)|(?:kết quả|đáp án|số dư(?: cuối kỳ)?|số (?:điểm|tiền) còn lại|phần còn lại)\s*(?:là|bằng|:))\s*(${numberToken})(?![\p{L}\p{N}/%:]|[.,]\d)`,
  "giu",
);
const scaledOrExpression =
  /^\s*(?:[+−–*/×÷%-]|(?:percent|basis points|bps|thousand|million|billion|phần trăm|điểm cơ bản|nghìn|triệu|tỷ)(?!\p{L}))/iu;

function canonicalDecimal(raw: string) {
  const match = /^([+−-]?)(\d+)(?:\.(\d+))?$/.exec(raw);
  if (!match) return null;
  const [, sign, integer, decimals] = match;
  const whole = integer!.replace(/^0+(?=\d)/, "");
  const fraction = decimals?.replace(/0+$/, "");
  const value = fraction ? `${whole}.${fraction}` : whole;
  return value !== "0" && (sign === "-" || sign === "−") ? `-${value}` : value;
}

type IncorrectNumber = { submitted: string; maxFraction: 0 | 0.5 };

export function incorrectNumericShortAnswer(
  question: Pick<FrozenQuestion, "kind" | "definition">,
  answer: string,
): IncorrectNumber | null {
  if (question.kind !== "SHORT_ANSWER") return null;
  const references = (question.definition.accepted ?? []).map((value) =>
    canonicalDecimal(value.trim()),
  );
  const [expected] = references;
  // Do not infer a numeric key for tuples, mixed references, or alternate values.
  if (!expected || references.some((value) => value !== expected)) return null;

  const source = answer.normalize("NFC").trim();
  const bare = bareNumber.exec(source)?.[1];
  const equation = bareEquation.exec(source)?.[1];
  const claims =
    bare || equation ? [] : Array.from(source.matchAll(statedResult));
  const matches =
    bare || equation
      ? [bare ?? equation!]
      : claims.map((match) =>
          scaledOrExpression.test(source.slice(match.index + match[0].length))
            ? null
            : match[1]!,
        );
  const values = matches.map((value) => {
    if (!value || /,\d{3,}$/.test(value)) return null;
    return canonicalDecimal(value.replace(",", "."));
  });
  const [value] = values;
  if (
    !value ||
    value === expected ||
    values.some((candidate) => candidate !== value)
  )
    return null;
  const [claim] = claims;
  const resultOnly =
    bare ||
    (claims.length === 1 &&
      claim?.index === 0 &&
      ending.test(source.slice(claim[0].length)));
  return { submitted: matches[0]!, maxFraction: resultOnly ? 0 : 0.5 };
}

export function capIncorrectNumericGrade(
  grade: WrittenGrade,
  mismatch: IncorrectNumber,
): WrittenGrade {
  if (!("language" in grade.feedback)) return grade;
  const { language } = grade.feedback;
  const fraction = Math.min(grade.fraction, mismatch.maxFraction);
  const { submitted } = mismatch;
  return {
    ...grade,
    fraction,
    feedback: {
      language,
      text:
        language === "vi"
          ? `Kết quả ${submitted} không khớp với giá trị được chấp nhận. ${fraction > 0 ? "Bài làm được tính điểm một phần, nhưng em cần kiểm tra lại phép tính để sửa kết quả cuối cùng." : "Hãy kiểm tra lại phép tính và đối chiếu kết quả cuối cùng với yêu cầu của đề bài."}`
          : `The reported result, ${submitted}, does not match the accepted value. ${fraction > 0 ? "Partial credit was awarded, but recheck your calculation and correct the final result." : "Recheck your calculation and verify the final value against what the question asks for."}`,
    },
  };
}
