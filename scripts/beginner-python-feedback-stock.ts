import type { SessionType } from "@prisma/client";

// Identifies original bilingual checks and material after the notebook rollouts.
export const beginnerPythonFeedbackStock: Readonly<
  Record<string, [SessionType, string]>
> = {
  "python-finance-setup-first-program": [
    "LESSON_TEXT",
    "4feb484457dcb85abdec8d8b9cdbf96610cc6de3f923e07679e5160dfa264746",
  ],
  "ledger-signed-balances-trace": [
    "LESSON_TEXT",
    "9fb5a19fbdb6dfda6afed60db1ed78c2765bf982098d63a158c90a6467b63c42",
  ],
  "ledger-signed-balances-lab": [
    "LESSON_INTERACTIVE",
    "86d3db91f3b71c19277794abe489e4db41071b360fd37586d17e20f57a5a9467",
  ],
  "ledger-signed-balances-practice": [
    "LESSON_WORKSHOP",
    "c30ff86a892e5cf3b8214b2a837d40d68ed5fdccac8e9075d2046f4722717234",
  ],
  "python-finance-numbers-type-choices": [
    "LESSON_TEXT",
    "0160044ece6c11b2fd33a5a91c3afccd56b20b50c487e0f776149ba01d3c7d50",
  ],
  "ledger-integer-money-trace": [
    "LESSON_TEXT",
    "4d8260fd9f0c27cd3eebb525b751355de1dcc2e1b5ce616a45b246c696321bcd",
  ],
  "ledger-integer-money-lab": [
    "LESSON_INTERACTIVE",
    "e4accb09932681cfae4ca5985e360d406c7ee0698c1a9fd2ddc71cee67c5e2e8",
  ],
  "ledger-integer-money-practice": [
    "LESSON_WORKSHOP",
    "d800890cd66e89b0a51c0718c22a122dd7f70e31dd7ccb7f9348d8de78ff65d1",
  ],
  "python-finance-control-if-else": [
    "LESSON_TEXT",
    "8d9986bb8c9928d4c5ebdc6302dd01aef8dc5943c0a71ad285d0dd97b010ec24",
  ],
  "ledger-overdraft-boundary-trace": [
    "LESSON_TEXT",
    "d6683e38ca4803ce2ab0526a1563309f238e31429a60be6e7ad511d71b7447b1",
  ],
  "ledger-overdraft-boundary-lab": [
    "LESSON_INTERACTIVE",
    "2daad887e54068265886f3625207785fa86ab7e3dc2e06ab0dad53c4ee6c1026",
  ],
  "ledger-overdraft-boundary-practice": [
    "LESSON_WORKSHOP",
    "51fb73871ece1a0582faf3b078df5aadcdae732bedb21fd1a68cb929f26efa72",
  ],
  "python-finance-functions-define-and-call": [
    "LESSON_TEXT",
    "60362a505631f644cf311a4ad18a47c26ca8cb23cf729bcdc414c27c885166d9",
  ],
  "ledger-interest-function-trace": [
    "LESSON_TEXT",
    "9909556587a57a694ea7b017d1aea3d72563aa096854848025f3086223c14114",
  ],
  "ledger-interest-function-lab": [
    "LESSON_INTERACTIVE",
    "3d26127246f5d774c111625cfd8992c3086ebeb9a270c73efe03b88c3b33c7ff",
  ],
  "ledger-interest-function-practice": [
    "LESSON_WORKSHOP",
    "d2ead18974222bf001af601fe35a854202208fa8422da0e03cbfe86dc2458c51",
  ],
  "python-finance-strings-string-positions": [
    "LESSON_TEXT",
    "7e115baaa9de33eb73c2d0ca6906e204877d111d867f57948fcde9eb59794acb",
  ],
  "ledger-reference-format-trace": [
    "LESSON_TEXT",
    "582516fa43b580c5e8ecad1d9347187dbc7f478ee32528484cf14d746c5b379c",
  ],
  "ledger-reference-format-lab": [
    "LESSON_INTERACTIVE",
    "d528d5ad7dead5fe5360fa4dca4317d2532cd5d20db0d78d90534d1909e1d4c4",
  ],
  "ledger-reference-format-practice": [
    "LESSON_WORKSHOP",
    "1a4208c760005bd740bec34a1793bc0a868623ef8fe525d98016ad789cb4132a",
  ],
  "ledger-quote-label-trace": [
    "LESSON_TEXT",
    "9f7d11af7e42d85a2dadf6a8238950121ab51d0ba32eb3b78a5357565247b366",
  ],
  "ledger-quote-label-lab": [
    "LESSON_INTERACTIVE",
    "291b6ccbebe25dad8a00c563770411cea64560d3fc9960b27907eb446fb28a05",
  ],
  "ledger-quote-label-practice": [
    "LESSON_WORKSHOP",
    "0579b86e12c2e3767aaf0eef8c8948a611f9b8fbebab28bfc8d2a930fb592be5",
  ],
  "python-finance-lists-slicing-and-sorting": [
    "LESSON_TEXT",
    "620a07375b3179489f170ece1874ff6f4d55507c6239ee768fdddab63b768249",
  ],
  "ledger-minimum-cash-trace": [
    "LESSON_TEXT",
    "18ef9d3a92c8e96ae2ad4b29e33998f328d44ac053e9627d265b85e1df9d8675",
  ],
  "ledger-minimum-cash-lab": [
    "LESSON_INTERACTIVE",
    "a550f5b6cc3b34085019c6f5688dd459eb9a6adc74d4f69aec491b49cf424774",
  ],
  "ledger-minimum-cash-practice": [
    "LESSON_WORKSHOP",
    "84473b39107c5a6c7944b0c50b700ee07431c108e9cab9b65105ebe5aebdc5bc",
  ],
  "ledger-csv-reconcile-trace": [
    "LESSON_TEXT",
    "36e59f991d7244a9b1e0eb7747e4ea0f7403eefa96214493941b47284e5d8c02",
  ],
  "ledger-csv-reconcile-lab": [
    "LESSON_INTERACTIVE",
    "40f94780a5b00b5cadf218a1c2173aa6fef8a53dbc934a5f29c836f68b62a238",
  ],
  "ledger-csv-reconcile-practice": [
    "LESSON_WORKSHOP",
    "97d21488ef90bec46f84b40966a9d1a2fb02ae1720193eca10bb3fd61a6449d4",
  ],
  "python-finance-files-sample-ledger": [
    "LESSON_DOCUMENT",
    "d905dbdc690d31ec128c805c1a27f34dc5f97793b40f903d484184ffe0832568",
  ],
  "python-finance-tkinter-desktop-and-events": [
    "LESSON_TEXT",
    "0010c1dd3763002d0fcb5afe96e33ec93693d32098a104c3322ebc8c8abefba0",
  ],
  "ledger-gui-validation-trace": [
    "LESSON_TEXT",
    "a6eedf8efefe1bb027528da60b3f2ec391378cf0408c0d057377751093b02a4a",
  ],
  "ledger-gui-validation-lab": [
    "LESSON_INTERACTIVE",
    "0b1e06b83c162882f26f28060599ae9f615a2750e0b9853238f743f8e056b216",
  ],
  "ledger-gui-validation-practice": [
    "LESSON_WORKSHOP",
    "8ca7a8d26c470f7222fac9b5ec53ff582807e10b54222971e1b49da811a45c00",
  ],
};
