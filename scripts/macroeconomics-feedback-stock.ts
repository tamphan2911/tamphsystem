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
  "expenditure-consumption": [
    "LESSON_TEXT",
    "b3c7d82073fe9454af5b61ed4c745c164c5af6e8ef638533bfb2412b0202882b",
  ],
  "expenditure-inventories": [
    "LESSON_TEXT",
    "6d8991201e9416b3448dfd594e3775b688d0e21ed36d0a92874a89e60753b072",
  ],
  "expenditure-multiplier": [
    "LESSON_TEXT",
    "f924da6b65ed937eaf813d215542ab8cbef10ed6e93b38ce3ab1da37e29cc5b3",
  ],
  "expenditure-thrift": [
    "LESSON_TEXT",
    "c0f4de1fe65defc1cae106874d9f8657ba735d3532b577287b7d75b9ea583b4f",
  ],
  "expenditure-inventory-forecast": [
    "LESSON_WORKSHOP",
    "5e5bfcdcd73fe0a9ec8015138d71858df0cfff2d8ad9db0671cd136ae9f74d73",
  ],
  "expenditure-study-studios-v1-macro-inventory-reading": [
    "LESSON_TEXT",
    "dba8434d139e9655a063f7e2352719908b0973bfaa39f6f611c505379c812742",
  ],
  "expenditure-study-studios-v1-macro-inventory-lab": [
    "LESSON_INTERACTIVE",
    "368949c87d55417fbc36ccfc8562f5dfafc24c9ccf3411f7c807aa59b71b00cd",
  ],
  "expenditure-study-studios-v1-macro-inventory-practice": [
    "LESSON_WORKSHOP",
    "7c42b3111275780cdaf549ccfc86f53e043264201d9c1679b5961b6b17f6193a",
  ],
  "expenditure-lab-keynesian-cross": [
    "LESSON_INTERACTIVE",
    "36910e3f9242027c80566037cb7b73ffa73d897f1ab3b70903548b0c9e32ba09",
  ],
  "expenditure-study-studios-v1-macro-leakage-reading": [
    "LESSON_TEXT",
    "dbd3b9c9837fc49c595536dcda46d64eb726d5a218ef85b5fcc48c258f7c243a",
  ],
  "expenditure-study-studios-v1-macro-leakage-lab": [
    "LESSON_INTERACTIVE",
    "094e54d07bf4f193fb0f90f4c0cdcbf69ce140f77842107dfc69f27fac6a15b5",
  ],
  "expenditure-study-studios-v1-macro-leakage-practice": [
    "LESSON_WORKSHOP",
    "2f5dd2783674c5ee88425e5ce6b82e2b32963d258eeee71372b7acd445db595b",
  ],
  "expenditure-quarterly-policy-case-v1": [
    "LESSON_WORKSHOP",
    "e0f5b6286a710aaecc8fd8c6e3b214c46483d310ba8c99352dd4c4d37ae17e87",
  ],
  "expenditure-compare-mpc": [
    "LESSON_WORKSHOP",
    "508b84ca7221172b8692b45b329abea0fa514c1098c2b22b9c5e0d59d61ad827",
  ],
  "fiscal-instruments": [
    "LESSON_TEXT",
    "6cda06e37b54dc0819db272c42dc6fc6ed6f2a83aa69704094667bf45ae5ba3a",
  ],
  "fiscal-stabilizers": [
    "LESSON_TEXT",
    "5944277047148961d5741366250d0b80c35d878645727c5a92f432143d39d192",
  ],
  "fiscal-leakages": [
    "LESSON_TEXT",
    "103559404a3f474799e9c98305925f89f3b632e7d5849f4f69a20e12d4975d7d",
  ],
  "fiscal-target": [
    "LESSON_TEXT",
    "24f3b9ce276252ef03d7c842b4057a9c85cca6f905fddbeb42c95d3b7beae92e",
  ],
  "fiscal-budget-brief": [
    "LESSON_WORKSHOP",
    "869ace71cf5f1a2bc43b7b46cc1f780ef6721cfce98b41a79fee9f35f2df2879",
  ],
  "fiscal-study-studios-v1-macro-primary-reading": [
    "LESSON_TEXT",
    "bc3b82e0e1a861e584f1d2222a735c91656f47f5a7fb5aa5d81a5129a7b867ed",
  ],
  "fiscal-study-studios-v1-macro-primary-lab": [
    "LESSON_INTERACTIVE",
    "cce47fe05171ddbb275a344fd35ec032cb6476e78e009a9815ee0ad7ccd8542f",
  ],
  "fiscal-study-studios-v1-macro-primary-practice": [
    "LESSON_WORKSHOP",
    "843d917ead5286e59da22a1ccd6188acb95490b0d60d44fe71eeff4305418d35",
  ],
  "fiscal-lab-fiscal-cross": [
    "LESSON_INTERACTIVE",
    "468d31365a98dfd32c59875306d1ba5ff71c40b5f4ba845e6d4fcdc3e20fc3de",
  ],
  "fiscal-study-studios-v1-macro-stabilizer-reading": [
    "LESSON_TEXT",
    "22a5f26b33d791cfd4b96f2e721b4de42408cee14769dd8a80f8f2303e83be29",
  ],
  "fiscal-study-studios-v1-macro-stabilizer-lab": [
    "LESSON_INTERACTIVE",
    "37a309207d5fde86b427a2eae1ededd256d42141494490a0347c26096ea12851",
  ],
  "fiscal-study-studios-v1-macro-stabilizer-practice": [
    "LESSON_WORKSHOP",
    "62ea81a3760807e11b3a0feae938ba037cbe3137eca3af580b518a52d7e606a8",
  ],
  "fiscal-quarterly-policy-case-v1": [
    "LESSON_WORKSHOP",
    "6fb913008e898251245964b5332e39fd9fd92a133d05b319bec512dbb64f6d17",
  ],
  "fiscal-stabilization-memo": [
    "LESSON_WORKSHOP",
    "b9100f580f826909768ba22dfe85349d94da750a2dec3e2e399cdecd88c573ee",
  ],
  "money-definitions": [
    "LESSON_TEXT",
    "48da09303e21f0fccbf5ff38166bec828f5678f908e5a464ff7bd70e4d1ea196",
  ],
  "money-banks": [
    "LESSON_TEXT",
    "b404b748c86ed60357bd5548c190ade0b4bf12fab89a87318b13fc1c324168f3",
  ],
  "money-multiplier": [
    "LESSON_TEXT",
    "61b699a5c5ec29cebc63f38f27e29950ea0df000806b0cd64e7b90fd113ac8f3",
  ],
  "money-transmission": [
    "LESSON_TEXT",
    "b34ce14390367487403c2caf7e3a076ef2eb05c5dc824b8712ae60b1e9c2e9e5",
  ],
  "money-bank-ledger": [
    "LESSON_WORKSHOP",
    "d307ad9b4bbd97bfebbfaeb809b14a69d78c8b48752bb1032d49a0b0949c3dea",
  ],
  "money-study-studios-v1-macro-real-rate-reading": [
    "LESSON_TEXT",
    "80564e5282ddbdd995b8deb2352d70a5a235f8143b7d0f2e260fb5f562382af8",
  ],
  "money-study-studios-v1-macro-real-rate-lab": [
    "LESSON_INTERACTIVE",
    "948a69897146c2b26be0460843377eff9804c8d69532eacd54b05ac91a4ead5c",
  ],
  "money-study-studios-v1-macro-real-rate-practice": [
    "LESSON_WORKSHOP",
    "8ad69fb0948701926c378bbd57c9b1d7b2e7f663a7b5cfbb8e2db4c850006721",
  ],
  "money-lab-money-market": [
    "LESSON_INTERACTIVE",
    "12b1bdd12dadb1b9ae2f86ad4106b4be9522d1cd80a81839a4c43a7b5c10cd5a",
  ],
  "money-study-studios-v1-macro-reserves-reading": [
    "LESSON_TEXT",
    "5418c3caab9caf868fa102e49222330426068ac65c06c455e1f145d28810d6fb",
  ],
  "money-study-studios-v1-macro-reserves-lab": [
    "LESSON_INTERACTIVE",
    "7ac25535e5e78f852fb88e1e8b88f36c6079a8d607de99d4a8c828f41c7fa8ae",
  ],
  "money-study-studios-v1-macro-reserves-practice": [
    "LESSON_WORKSHOP",
    "058f59b7b49577d0c7266f56a98147e01c20cd879a67e19ada256f03b8be4fd1",
  ],
  "money-quarterly-policy-case-v1": [
    "LESSON_WORKSHOP",
    "3531c943ec4f6f868afe06371697608ead4c60aa62d7fb3abef7baf29fa898d0",
  ],
  "money-policy-rates-case": [
    "LESSON_WORKSHOP",
    "742011d18c303f8df2aa4275a8ef3474ac411da577e84913041abe0fc1983aca",
  ],
  "islm-is": [
    "LESSON_TEXT",
    "97b8d8c526e943be16d87f6e09503300ed25767202ebf177be338b1ee56c9c0c",
  ],
  "islm-lm": [
    "LESSON_TEXT",
    "54133ebd568429c09ed354ba8527ca126eae0e6af400d2ef6849275b0f8b3efa",
  ],
  "islm-joint": [
    "LESSON_TEXT",
    "c42f92ec35e93d7217b05396c3269990a6a8dd6a0d57d0d6c4c5f9a053f11a8a",
  ],
  "islm-crowding": [
    "LESSON_TEXT",
    "04a92fb0e41bd66738b7642aa1c68dfdf0a7b2bfd8cd75e56c51f44dc70f2757",
  ],
  "islm-policy-coordination": [
    "LESSON_WORKSHOP",
    "fe47305449b27b44eb23a532b936cdb9ced3a411b8ff8dd701643453cc7e63d1",
  ],
  "islm-study-studios-v1-macro-is-interest-reading": [
    "LESSON_TEXT",
    "9c51fa642c3f34cfd57576d6d4f1d0105241bf173ac09876a58b09a204864fb5",
  ],
  "islm-study-studios-v1-macro-is-interest-lab": [
    "LESSON_INTERACTIVE",
    "f5006d96fd77b503b3bbb4289c9c0ceaa19ab63903b13e56125e895665b4c571",
  ],
  "islm-study-studios-v1-macro-is-interest-practice": [
    "LESSON_WORKSHOP",
    "3661410ae68ab7f0ee1a7a6fd026d05bbdd51bc66dd8ff2efcae8e0277a19bef",
  ],
  "islm-lab-is-lm": [
    "LESSON_INTERACTIVE",
    "00f6b062cdf26f4409b9b830770c8580ee831c281d10cd30b6acf125ca59ed07",
  ],
  "islm-study-studios-v1-macro-lm-balance-reading": [
    "LESSON_TEXT",
    "a53dcc68c5a88acce193b7b43499e113a6381739fba27c162dcad91cbe1307a0",
  ],
  "islm-study-studios-v1-macro-lm-balance-lab": [
    "LESSON_INTERACTIVE",
    "2e7e36977afff83e8a230f3551826bfbe39f301ce1987abe83017c24266e542c",
  ],
  "islm-study-studios-v1-macro-lm-balance-practice": [
    "LESSON_WORKSHOP",
    "4aa914f67a74950c3cdb331d23fb83a629b148a561d9d4b6c12b3450928ab1e5",
  ],
  "islm-quarterly-policy-case-v1": [
    "LESSON_WORKSHOP",
    "2d8fd221480f78895bda8947fac15d62929cb335f6b41361c68abe10ae741fb5",
  ],
  "islm-model-choice": [
    "LESSON_WORKSHOP",
    "bd768c6cfeeb589440e8f588424294b1930ce890b32b099d6985e43ce36b8967",
  ],
  "inflation-unemployment-types": [
    "LESSON_TEXT",
    "123eb6184196c4d6c9e0fe1068d27071de10e26b1b1fa7739cf8701687aa3496",
  ],
  "inflation-inflation-types": [
    "LESSON_TEXT",
    "b7d6f83c77a82570dfdc1e69883fa94ed6772a0744683cb8d0b093605bb3b628",
  ],
  "inflation-redistribution": [
    "LESSON_TEXT",
    "0ef9e6ede21a868ae71fb1cc747df55b2d1ab1944fad55199f99fb8f83b37f47",
  ],
  "inflation-expectations": [
    "LESSON_TEXT",
    "dad413a329074ca2c49765fb34c6f5ca127d4c9cc0a53dcf0e78ec1b902f4fef",
  ],
  "inflation-inflation-case": [
    "LESSON_WORKSHOP",
    "09e66e78ddda70c68a52bc3aa555925ac1f0d145dd1ce1bb40efc6d46ce886dc",
  ],
  "inflation-study-studios-v1-macro-disinflation-reading": [
    "LESSON_TEXT",
    "c11d55a2e805313878dd382b5874b71c4aa6a790cc329739c77e994105aab269",
  ],
  "inflation-study-studios-v1-macro-disinflation-lab": [
    "LESSON_INTERACTIVE",
    "84f611595a22b48254a17f26284af774e2f1267ac33ab72c270df5f172c796dd",
  ],
  "inflation-study-studios-v1-macro-disinflation-practice": [
    "LESSON_WORKSHOP",
    "dc8973868003b2a5da49674f8edde5d2b6f508b7fdec34f6b96d2111f1486910",
  ],
  "inflation-study-studios-v1-macro-phillips-shock-reading": [
    "LESSON_TEXT",
    "e936e2337921903277bde9c725f3a8a229668f83df6ae906bfb58e478cc227a1",
  ],
  "inflation-study-studios-v1-macro-phillips-shock-lab": [
    "LESSON_INTERACTIVE",
    "afa393da2c89bb31997588559a2ad8742dce39e1836819db9d99ff4eb9876738",
  ],
  "inflation-study-studios-v1-macro-phillips-shock-practice": [
    "LESSON_WORKSHOP",
    "471b2b737258acba0513dfc13b52c5d58b8ffffe90637a2d55759c2f736b8c4b",
  ],
  "inflation-lab-phillips": [
    "LESSON_INTERACTIVE",
    "2618e30939783a77ec349192a4ef6570aefaa2f020831c5f48c2de895006c478",
  ],
  "inflation-quarterly-policy-case-v1": [
    "LESSON_WORKSHOP",
    "ce521e8dcac8886d3410388d2985da83bedc69ec1945180944a8843216423876",
  ],
  "inflation-phillips-data-case": [
    "LESSON_WORKSHOP",
    "850fc3f1e33aeadbe60bc69e1d736e6f307f60855e727d0d9451a4127a2d1414",
  ],
  "open-trade": [
    "LESSON_TEXT",
    "2356299595236f60d92d8ffb32b9945743781d45081e9652ad2266577fec2540",
  ],
  "open-balance-of-payments": [
    "LESSON_TEXT",
    "a11c2be0564db006de7fb9d4694c84cf9d2ee7a265e54d19288a1de7c05d5a9b",
  ],
  "open-exchange-rates": [
    "LESSON_TEXT",
    "f367a964efa1a944d5c61f5f5c3ff141473898bd2254edd2bac6fa68e3257bb7",
  ],
  "open-regimes": [
    "LESSON_TEXT",
    "c7759163777ed2020ecebc692b7ddcb9c1efe5679ac410547a9a56f75ed77a5d",
  ],
  "open-contract-exposure": [
    "LESSON_WORKSHOP",
    "b9e3159bf6033e6bffe6fea3c17be02d9a53858366742d9f0c39cb5a32832e95",
  ],
  "open-study-studios-v1-macro-exchange-quote-reading": [
    "LESSON_TEXT",
    "5de0c1f7e0b98e53b802bbc2cedb0688f90de32d9220a6c6a1dc468ff60d7de2",
  ],
  "open-study-studios-v1-macro-exchange-quote-lab": [
    "LESSON_INTERACTIVE",
    "5a2174770ca30fffb89824110c1d593b498b60d871d24395341635367d88f0a6",
  ],
  "open-study-studios-v1-macro-exchange-quote-practice": [
    "LESSON_WORKSHOP",
    "1b232cdca5a581629aa0318d6541417ddb7f5bf06a57caf4688f83c51242754b",
  ],
  "open-lab-forex": [
    "LESSON_INTERACTIVE",
    "a3e71dfc2afdf8bf83963b6603f01643bf738429a9796485a6327a2f833eb8d7",
  ],
  "open-study-studios-v1-macro-saving-investment-reading": [
    "LESSON_TEXT",
    "44fff20e1ec3abc32dd853d526fe0436a2bff47a193ac0e6efa8d9ad8b50226c",
  ],
  "open-study-studios-v1-macro-saving-investment-lab": [
    "LESSON_INTERACTIVE",
    "625cf531d12f67372895848f1ab91d4f3e0d0db45c3ab36b0c30cb6478c4d6fb",
  ],
  "open-study-studios-v1-macro-saving-investment-practice": [
    "LESSON_WORKSHOP",
    "4202d5778a8666993e5d74dc1175fc70212a2c9179f5654f42241083de8eda9a",
  ],
  "open-quarterly-policy-case-v1": [
    "LESSON_WORKSHOP",
    "839d867df8e167c2816b6030d96362d76f42423006eb6bec6dafafe2900ec724",
  ],
  "open-policy-regime-brief": [
    "LESSON_WORKSHOP",
    "24f1f60481dcd4e43316016037d00a65b7dc763b6b14019f237f81f2301df22c",
  ],
  "open-regional-policy-synthesis-v1": [
    "LESSON_WORKSHOP",
    "8044b925c1d9dc3442bdd9ec94be2b2915c92fb9174b2b247b53173e165f6e6e",
  ],
};
