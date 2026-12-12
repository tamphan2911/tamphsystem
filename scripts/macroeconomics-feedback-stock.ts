import type { SessionType } from "@prisma/client";

// Fingerprints from the populated course, after the theory and practice releases.
export const macroFeedbackStock: Readonly<
  Record<string, [SessionType, string]>
> = {
  "overview-potential": [
    "LESSON_TEXT",
    "e7be79173df66087066e8a7527d76ee4230053fcf7381834134d3750c90b81e3",
  ],
  "overview-aggregate-curves": [
    "LESSON_TEXT",
    "8bb171878207a7713703d7e18c5a4113c82cc74cfdf38956c2ab099e08ec7d39",
  ],
  "overview-diagnose-quarter": [
    "LESSON_WORKSHOP",
    "e4bf41d3a2d6c9d1087c480fbba9d4017f91422fea8ec5d02a6954080e17687f",
  ],
  "overview-guided-calculation-a": [
    "LESSON_WORKSHOP",
    "a5abe6c6754f83f30f9f9bda3b8feccd1bb8ef0b7c40732510cc6244af613cf3",
  ],
  "overview-study-studios-v1-macro-gap-reading": [
    "LESSON_TEXT",
    "b45ce06ea9669ef77f0a90d66dbfc10b8c8073ea4553946feefccdac6231b69c",
  ],
  "overview-study-studios-v1-macro-gap-lab": [
    "LESSON_INTERACTIVE",
    "40e7bface21aba7deeea6a0e3288dcfbb115b92c55262f1c49271bcadb4e5f0d",
  ],
  "overview-study-studios-v1-macro-gap-practice": [
    "LESSON_WORKSHOP",
    "484b2714f0b46cffa1b75454cb0331008eb28abd4f7410ea747916571fa2a815",
  ],
  "overview-lab-ad-as": [
    "LESSON_INTERACTIVE",
    "ab55ca18171c74788d92396d5b9c8b231d8d3767a68083896f51d00ac3a40b32",
  ],
  "overview-study-studios-v1-macro-stocks-reading": [
    "LESSON_TEXT",
    "36097fa4ef4f125b106b6ff796687554002edd3e61046b6e81d9c426f31226a5",
  ],
  "overview-study-studios-v1-macro-stocks-lab": [
    "LESSON_INTERACTIVE",
    "bfac57ea8c5a240afb4a09268ada745a5b080edbd00ce5590ccf99f0be83f373",
  ],
  "overview-study-studios-v1-macro-stocks-practice": [
    "LESSON_WORKSHOP",
    "c28c0f3d21c328bb69e70fb333a2363d105a57dc98b0b15d8d932f9e0a29f39b",
  ],
  "overview-lab-supply-shock": [
    "LESSON_INTERACTIVE",
    "46d6e2544ca3688302a0c3f7df22aa9aac4b87980928e7bb32ce6b540667dbd8",
  ],
  "overview-guided-calculation-b": [
    "LESSON_WORKSHOP",
    "0c519e468841549ae1b93f1f0b2a6912bc78230a3c09dcdce26a145572ca5d53",
  ],
  "overview-quarterly-policy-case-v1": [
    "LESSON_WORKSHOP",
    "4e818e932c084a224a9d958b3d71b585d0bad075ee01093fbe667aa983dbb348",
  ],
  "overview-potential-revision": [
    "LESSON_WORKSHOP",
    "589c156565e298980925db841e1069fe7856cc063ec0bbf21db312f5def9201e",
  ],
  "measurement-gdp": [
    "LESSON_TEXT",
    "194c8debefaeaaa4d75fbf54054843173c1a7d377fb0c8d059c1eed60c49f414",
  ],
  "measurement-accounts": [
    "LESSON_TEXT",
    "9ae1b02ed425a3b3efcd779ab83b8a3a67f7b46e81f4586246e4596080a96d53",
  ],
  "measurement-jobs": [
    "LESSON_TEXT",
    "910610017913483bb45921f10935aa011b9eb17d1c6202752db3ab971b67e0ae",
  ],
  "measurement-prices": [
    "LESSON_TEXT",
    "15328df7d67c01f54be65eff6e4245742fe76500e990de71e6900f8ebc268bf5",
  ],
  "measurement-basket-audit": [
    "LESSON_WORKSHOP",
    "1d1651114f09c28ff6ed321c36297ecf31609b1078ac28cca5854876eb8736af",
  ],
  "measurement-study-studios-v1-macro-deflate-reading": [
    "LESSON_TEXT",
    "9150f00a113c2c6aa63032690ec0e99630b912bc41c1962cdb7cf67b7a0d16c1",
  ],
  "measurement-study-studios-v1-macro-deflate-lab": [
    "LESSON_INTERACTIVE",
    "645bf0a5cdf62368a75170128a1b905b9ed4a0e310e4c1645922c86eeac4e46a",
  ],
  "measurement-study-studios-v1-macro-deflate-practice": [
    "LESSON_WORKSHOP",
    "f59afd5742c0d82d5dbf8468be00f9f7a326467a85cbc2cc8d782b3faf799292",
  ],
  "measurement-guided-calculation-a": [
    "LESSON_WORKSHOP",
    "3900eec9d36cdf63e8c2cd6242224735219c81340117308a2cb89946e9358822",
  ],
  "measurement-lab-deflator": [
    "LESSON_INTERACTIVE",
    "e3bae651c0bd45010c846abf53877d5bc1083c30a45b5750ee5eaec1be1df305",
  ],
  "measurement-study-studios-v1-macro-participation-reading": [
    "LESSON_TEXT",
    "47c3ce48eb94d22d235a2933eb307a6a1e60ea319f22e54184793361495ce697",
  ],
  "measurement-study-studios-v1-macro-participation-lab": [
    "LESSON_INTERACTIVE",
    "6ec4687362b2564f8208f680fe025178cbff1f5901bddaeaa2e4c59b1816a58a",
  ],
  "measurement-study-studios-v1-macro-participation-practice": [
    "LESSON_WORKSHOP",
    "544d17514830f683c8c298271b9d10966cebc6782d31d47c09b4805406b7c259",
  ],
  "measurement-guided-calculation-b": [
    "LESSON_WORKSHOP",
    "a49607b97c5bcc073c388b3b889c1a3ac5515cd04722e40f2f5870138ee7fada",
  ],
  "measurement-quarterly-policy-case-v1": [
    "LESSON_WORKSHOP",
    "0002b3fdadaff3b5232a3b8cb9afc0bc6dc2326b6e3fe3bcdff70321fed95ea6",
  ],
  "measurement-national-ledger": [
    "LESSON_WORKSHOP",
    "57ec46d7235bf9695c08714c883524b73e07b7d0b12983228303095ad80dfbdc",
  ],
  "expenditure-guided-calculation-a": [
    "LESSON_WORKSHOP",
    "01617b0db89da773cc35ab64dc41e882d98214564078474830b3612e1ca5f40a",
  ],
  "expenditure-guided-calculation-b": [
    "LESSON_WORKSHOP",
    "ff270854b3b24e5778859bdf3d74eb0afeb8045ff34bae8406d9196001b30b80",
  ],
  "fiscal-guided-calculation-a": [
    "LESSON_WORKSHOP",
    "dedf9e9c359e19b864d0100c490b9d125681fa0a78b32b12c8c9192ede92d553",
  ],
  "fiscal-guided-calculation-b": [
    "LESSON_WORKSHOP",
    "69fcea5acbbeb6949d6611f242084ad8893e793b74942df130fcadb789ed6b95",
  ],
  "money-guided-calculation-a": [
    "LESSON_WORKSHOP",
    "bbffa49445612938a90bb847915f61590fd7feae00140aa318c513a0a53f5c57",
  ],
  "money-guided-calculation-b": [
    "LESSON_WORKSHOP",
    "1c7b3542d5956e8f1f75aa8ba65bb96bc28afe9c37d8d956fdd87a909e15e2b3",
  ],
  "islm-guided-calculation-a": [
    "LESSON_WORKSHOP",
    "f34a6cc1061b61e40f39904dbba270b802fcbb792e6c8457886a37e7631d497e",
  ],
  "islm-guided-calculation-b": [
    "LESSON_WORKSHOP",
    "5ce1eb82634ca9441fc51c41cef71af2ffc574355afb182b40e4e60a93ec91f0",
  ],
  "inflation-guided-calculation-a": [
    "LESSON_WORKSHOP",
    "8c97410482fe3ac5750813fa7dbea670c940376ca3f0e0063459e1edfb8c1c7c",
  ],
  "inflation-guided-calculation-b": [
    "LESSON_WORKSHOP",
    "345338589f3eb281625c5578c37c1ca95e64a7a14ca4d7b100fc8190c2cfc423",
  ],
  "open-guided-calculation-a": [
    "LESSON_WORKSHOP",
    "3f9249a0a686731f0276f333d40811d5fc417f4b73f4a7b478cccbc0f6962683",
  ],
  "open-guided-calculation-b": [
    "LESSON_WORKSHOP",
    "f0c0785067ed9734fce580886dbfd749a5f51f91cac69e4ed3b48663f7a961f8",
  ],
};
