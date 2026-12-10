import {
  type ReadingPractice,
  independentPractice,
  readingSection,
} from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";

export const bisCourseId = "business-information-systems";
const bookRoot = "https://bcs.wiley.com/he-bcs/Books";
const studentEdition = "bcsId=6599&itemId=0470478446";
const chapterIds = [
  71379, 71380, 71381, 71382, 71383, 71384, 71385, 71386, 71387,
] as const;
const sapRoot =
  "https://learning.sap.com/courses/exploring-end-to-end-business-processes-in-sap/";

export const bisTextbook = {
  author: "Simha R. Magal and Jeffrey Word",
  title: "Integrated Business Processes with ERP Systems",
  edition: p("1st edition, Wiley", "Ấn bản thứ nhất, Wiley"),
  url: `${bookRoot}?action=contents&${studentEdition}`,
};

export function bookChapter(chapter: number, heading: string) {
  const chapterId = chapterIds[chapter - 1];
  if (!chapterId) throw new Error(`Unknown ERP textbook chapter: ${chapter}`);
  return [
    `Magal and Word, Ch. ${chapter}: ${heading}`,
    `${bookRoot}?action=chapter&chapterId=${chapterId}&${studentEdition}`,
  ] as const;
}

export const bisOpen = {
  processes: [
    "SAP Learning: Interconnection of Business Processes",
    `${sapRoot}discussing-business-processes-on-management-level_d8e6b5ee-cba3-4756-8779-1e21d6e0b0b8`,
  ],
  systems: [
    "SAP Learning: Components of the Autonomous Enterprise",
    `${sapRoot}identifying-the-key-components-of-the-autonomous-enterprise_f7f94f9f-e53c-4226-88d8-afb7fe5d28a3`,
  ],
  structure: [
    "SAP Learning: Enterprise Structure",
    `${sapRoot}providing-a-general-definition-of-the-enterprise-structure-in-sap-s-4hana_caeaf054-4564-4e5b-8824-86ac6b03cf5b`,
  ],
  accounting: [
    "SAP Learning: Financial and Management Accounting",
    `${sapRoot}identifying-the-areas-of-financial-and-management-accounting_e3512e3e-753c-4fc0-8e21-4391145368ef`,
  ],
  procurement: [
    "SAP Learning: The Procurement Process",
    `${sapRoot}identifying-the-areas-in-procurement_f5d58dec-c7fa-4a42-92aa-546934e4d244`,
  ],
  sales: [
    "SAP Learning: Mapping Sales to Lead-to-Cash",
    `${sapRoot}mapping-the-sales-business-processes-to-the-lead-to-cash-process_d7351a67-36e6-4919-82c0-a89097ae5b92`,
  ],
  orderManagement: [
    "SAP Learning: Sales Order Management",
    `${sapRoot}describing-sales-order-management_ca7b816e-af6f-4a03-bd88-1a5bb42cef84`,
  ],
  fulfillment: [
    "SAP Learning: Delivery, Goods Issue, and Billing",
    "https://learning.sap.com/courses/applying-business-processes-in-sap-s-4hana-sales-execution-and-order-management/processing-delivery-goods-issue-and-billing-in-sell-from-stock_1f5c7b3d-8a2e-4c9f-9b4d-3e6a1f8c2d0b",
  ],
  billing: [
    "SAP Learning: Describing Customer Billing",
    `${sapRoot}describing-customer-billing_babef18b-01ed-4b71-b54b-c2e9b0588768`,
  ],
  customerPayments: [
    "SAP Learning: Managing Customer Payments",
    "https://learning.sap.com/courses/exploring-end-to-end-business-processes-in-sap-business-suite/managing-customer-payments_a450820a-8266-40ea-b571-247b89ce003d",
  ],
  production: [
    "SAP Learning: The Production Process",
    `${sapRoot}identifying-the-areas-in-production_a5ab59c6-90b0-4ec0-a0bc-cd688264e0ce`,
  ],
  planning: [
    "SAP Learning: Material Requirements Planning",
    `${sapRoot}analyzing-material-requirements-planning-mrp-_cf433b5f-83cf-4c45-a9f8-54c0e6ca0aa5`,
  ],
} as const;

type Text = ReturnType<typeof p>;

export function workshop(input: {
  key: string;
  title: Text;
  setup: Text;
  attempt: ReadingPractice;
  minutes?: number;
}) {
  const body = (lang: 0 | 1) =>
    [
      readingSection(
        p("Records and roles", "Hồ sơ và vai trò"),
        input.setup[lang],
        lang,
      ),
      independentPractice(input.attempt, lang),
    ].join("\n\n");
  return {
    key: input.key,
    title: input.title[0],
    titleVi: input.title[1],
    type: "LESSON_WORKSHOP" as const,
    content: body(0),
    contentVi: body(1),
    estimatedMinutes: input.minutes ?? 25,
  };
}

export function chapterRows(
  section: TextbookSection,
  title: Text,
  outcomes: readonly Text[],
  labs: readonly ReturnType<typeof workshop>[],
) {
  const { texts, review } = lessonRows({
    ...section,
    concepts: section.concepts.map((concept) => ({
      ...concept,
      passageHeading: p(
        "Textbook reference (Wiley chapter guide)",
        "Tham khảo giáo trình (mục chương trên Wiley)",
      ),
    })),
  });
  const introduction = (lang: 0 | 1) =>
    [
      textbookMap(section, lang),
      readingSection(
        p("What you will be able to do", "Kết quả cần đạt"),
        outcomes.map((item) => "- " + item[lang]).join("\n"),
        lang,
      ),
    ].join("\n\n");
  return [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      type: "LESSON_INTRODUCTION" as const,
      estimatedMinutes: 5,
      content: introduction(0),
      contentVi: introduction(1),
    },
    ...texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    ...labs,
    { ...review, type: "LESSON_EXPLORATION" as const },
  ];
}
