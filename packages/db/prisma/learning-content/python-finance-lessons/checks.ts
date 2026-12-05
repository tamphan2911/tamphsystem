import type { LearnDifficulty, LearnQuestionKind } from "@prisma/client";
import type { Definition } from "../../../../../apps/web/sites/learn/lib/exerciseRules";

type AppliedQuestion = {
  kind: LearnQuestionKind;
  difficulty: LearnDifficulty;
  prompt: string;
  definition: Definition;
};

const choose = (
  prompt: string,
  options: string[],
  correct: number,
): AppliedQuestion => ({
  kind: "SINGLE_CHOICE",
  difficulty: "MEDIUM",
  prompt,
  definition: { options, correct: [correct] },
});

const predict = (prompt: string, ...accepted: string[]): AppliedQuestion => ({
  kind: "SHORT_ANSWER",
  difficulty: "HARD",
  prompt,
  definition: { accepted },
});

export const appliedChecks: readonly (readonly AppliedQuestion[])[] = [
  [
    choose(
      "A program adds a 75 deposit to 300. Which test best detects accidentally subtracting instead of adding?",
      [
        "Only test a deposit of zero.",
        "Expect 375 for the 75 deposit.",
        "Check that the program prints any number.",
        "Check that the file name ends in .py.",
      ],
      1,
    ),
    choose(
      "This code raises NameError: opening = 100; ending = opening + 20; print(endng). What is the smallest useful fix?",
      [
        "Install another editor.",
        "Remove the assignment to opening.",
        "Print the existing variable ending.",
        "Change the addition to subtraction.",
      ],
      2,
    ),
    choose(
      "A correct script runs in the terminal, but PyCharm runs a different file. Which setting should you check first?",
      [
        "The run configuration's target script.",
        "The number of empty lines.",
        "The type of the balance variable.",
        "The monitor resolution.",
      ],
      0,
    ),
    predict(
      "A script assigns opening = 665 and withdrawal = 85. It runs print(opening - withdrawal). Write only the value it prints.",
      "580",
    ),
    predict(
      "A script prints the balance after these operations: start at 850, add 180, subtract 75, and subtract a fixed fee of 16. Write only the value.",
      "939",
    ),
    predict(
      "A test starts at 100 and deposits 0. A bug subtracts the deposit. The test still passes. To distinguish the bad and good formula, what input characteristic must change? Give one word.",
      "nonzero",
      "non-zero",
      "positive",
      "nonzero deposit",
      "non-zero deposit",
      "positive deposit",
    ),
  ],
  [
    choose(
      'A system exports account codes such as "0008". What should you do to preserve the code and still process integer share counts?',
      [
        "Convert both fields to float.",
        "Keep the code as str and convert the count to int.",
        "Convert the code to int and the share count to bool.",
        "Remove leading zeros from both fields.",
      ],
      1,
    ),
    choose(
      "A script receives 6 for a 6% annual rate. Which factor should it multiply the principal by for one period?",
      ["6", "1.6", "1.06", "0.06"],
      2,
    ),
    choose(
      'Why does int("2.5") raise an exception rather than return 2?',
      [
        "The string is not a valid integer literal.",
        "All text conversions are forbidden.",
        "The number is too large for Python.",
        "The decimal point is interpreted as a new line.",
      ],
      0,
    ),
    predict(
      "Compute the printed trade total to exactly two decimals: quantity 7, unit price 12.50, and a separate fixed fee of 1.25. Write only the number.",
      "88.75",
    ),
    predict(
      "A script prints f'{750 * (1 + 4 / 100):.2f}'. Write exactly the number it displays.",
      "780.00",
    ),
    predict(
      "A portfolio has 53 shares, with each lot containing 8. The report prints (53 // 8, 53 % 8). Give the full-lot and leftover counts, separated by a comma.",
      "6,5",
      "6, 5",
      "(6,5)",
      "(6, 5)",
    ),
  ],
  [
    choose(
      "A fee is 5 below 1,000, 2 from 1,000 through 1,999, and 0 from 2,000. Which threshold should appear first in a descending if/elif chain?",
      [
        "balance >= 1000",
        "balance >= 2000",
        "balance > 1000",
        "balance > 2000",
      ],
      1,
    ),
    choose(
      "For amount = 100, balance = 150, frozen = True, what does this expression return: 0 < amount <= balance and not frozen?",
      [
        "True, because the balance covers it.",
        "True, because amount is positive.",
        "False, because all requirements must hold.",
        "An exception because comparison chaining is invalid.",
      ],
      2,
    ),
    choose(
      "A for loop checks accounts for a negative balance. Its else clause reports none found. When does the else run?",
      [
        "Only if the loop finishes without break.",
        "Whenever a single account was nonnegative.",
        "Immediately after each continue.",
        "Only if a break occurred.",
      ],
      0,
    ),
    predict(
      "The balance starts at 210. Each while iteration adds 45 until the balance reaches or exceeds 400. How many iterations occur? Write only the integer.",
      "5",
    ),
    predict(
      "Start total at 0. For each amount in [25, None, -30, 50, -5], continue if the value is None, break if it is below -20, otherwise add it to total. What is the final total?",
      "25",
    ),
    predict(
      "Start balance at 150. A for loop runs for i in range(1, 5). It adds 10 on odd i and subtracts 20 on even i. What is the final balance?",
      "130",
    ),
  ],
  [
    choose(
      "A calculation function prints 25 but has no return statement. What value is assigned by result = calculate()?",
      ["25", "None", "The string '25'", "An automatic TypeError"],
      1,
    ),
    choose(
      "Which signature makes a zero fee the default and lets callers override it explicitly?",
      [
        "def total(shares, price, fee):",
        "def total(shares=0, price, fee):",
        "def total(shares, price, fee=0):",
        "def total(fee=0, shares, price):",
      ],
      2,
    ),
    choose(
      "Which condition is an appropriate base case for a recursive total that reduces a nonnegative period count by one?",
      [
        "Return 0 when the number of periods is 0.",
        "Return a new recursive call when periods is 0.",
        "Stop only after periods becomes negative.",
        "Keep testing whether the payment itself is 0.",
      ],
      0,
    ),
    predict(
      "A function total(qty, unit, fee=3) returns qty * unit + fee. The caller adds total(2, 20) and total(2, 20, fee=0). What does the caller get?",
      "83",
    ),
    predict(
      "A function converts percent to a rate with percent / 100. A second function returns principal * rate. For principal 1200 and percent 7.5, what interest is returned? Write only the number.",
      "90",
      "90.0",
      "90.00",
    ),
    predict(
      "The rows are [('A', 16), ('B', 5), ('C', 20)]. You run sorted(rows, key=lambda row: row[1]). Which label appears first? Give just the letter.",
      "B",
    ),
  ],
  [
    choose(
      'Which expression normalizes "  ReF: Payment  " to "ref: payment" while preserving the internal space?',
      [
        "raw.upper()",
        "raw.strip().lower()",
        "raw.replace(' ', '')",
        "raw.center(20)",
      ],
      1,
    ),
    choose(
      "A code uses if label.find(':'): to check for a colon. Why is this wrong?",
      [
        "find always raises an exception.",
        "find only works on integers.",
        "A colon at index 0 looks false, and a missing colon returns -1.",
        "find returns a copy of the input string.",
      ],
      2,
    ),
    choose(
      'You want to keep the description "Online | card" intact when splitting a label "TRF|Online | card". What should you use?',
      [
        'label.split("|", 1)',
        'label.split("|")',
        'label.strip("|")',
        'label.count("|")',
      ],
      0,
    ),
    predict(
      'What does print("TX-0007"[-4:]) display? Include any leading zeros.',
      "0007",
    ),
    predict(
      'Both fields in " fee | PER transfer " are trimmed. The category is upper case and the memo is lower case. What does " / ".join([category, memo]) produce?',
      "FEE / per transfer",
    ),
    predict(
      'The expression label.strip().lower().startswith("fee:") is applied to "  Fee: Monthly  ". Write the exact Boolean result.',
      "True",
    ),
  ],
  [
    choose(
      "You need to identify the three largest values but retain the original order. Which choice leaves the original list untouched?",
      [
        "flows.reverse()",
        "sorted(flows, reverse=True)[:3]",
        "flows.sort(reverse=True)",
        "flows.pop()",
      ],
      1,
    ),
    choose(
      "A program creates a table with [[0] * 3] * 2. Updating one row also updates the other. What fixes the shared references?",
      [
        "Copy the outer list with [:] only.",
        "Call sort() on each row.",
        "Create each row with [[0] * 3 for _ in range(2)].",
        "Replace zeros with ones.",
      ],
      2,
    ),
    choose(
      "Two records have the same amount. What does amounts.remove(value) do?",
      [
        "Removes the first equal amount.",
        "Removes every repeated amount.",
        "Removes an item at the numeric index value.",
        "Returns a sorted copy.",
      ],
      0,
    ),
    predict(
      "The cash flows are [25, -12, 80, 15, -9]. What is sum(flows[-3:])?",
      "86",
    ),
    predict(
      "Read rows[1][2] for rows = [[10, 30, 20], [-5, 40, 60]]. What number is returned?",
      "60",
    ),
    predict(
      "An opening balance of 200 changes by [10, -90, 60, -15]. Record the running balances in original order. What is the lowest balance after a change?",
      "120",
    ),
  ],
  [
    choose(
      "Which mode adds a new audit line without erasing existing ones?",
      ['"r"', '"a"', '"w"', '"x"'],
      1,
    ),
    choose(
      'Why use csv.DictReader instead of split(",") for a row with the memo "Lunch, client"?',
      [
        "DictReader encrypts the memo.",
        "DictReader only accepts integer memos.",
        "DictReader understands quoted commas as part of one field.",
        "DictReader discards the memo automatically.",
      ],
      2,
    ),
    choose(
      "A file uses the header amount but your parser expects amount_cents. What should be checked before processing its rows?",
      [
        "The required columns are present in the header.",
        "The row count is even.",
        "The file contains commas in every memo.",
        "The filename is uppercase.",
      ],
      0,
    ),
    predict(
      "An audit log already holds 4 lines. You open it in write mode, write 2 lines, close it, and reopen in append mode to add 1 line. How many lines are now in the file?",
      "3",
    ),
    predict(
      "Read signed cents [10000, 'unknown', -1750, 500] as CSV text. Skip any row that cannot convert to int. What is the net valid total, in cents?",
      "8750",
    ),
    predict(
      "You open an absent optional file using read mode. Give the exact exception type that is appropriate to catch for this condition.",
      "FileNotFoundError",
    ),
  ],
  [
    choose(
      "Which Button argument runs your callback when clicked, rather than while the window is constructed?",
      [
        "command=calculate()",
        "command=calculate",
        "command='calculate()'",
        "command=print(calculate)",
      ],
      1,
    ),
    choose(
      "For a test of currency calculations that should run in the browser without Tk, which structure is best?",
      [
        "Calculate in mainloop itself.",
        "Put all calculations in a widget class that opens a root window.",
        "Put calculation in a separate function and call it from the button.",
        "Read browser input directly from a Tk Entry widget.",
      ],
      2,
    ),
    choose(
      "In principal = ttk.Entry(root).grid(row=0, column=1), what is stored in principal?",
      [
        "None; grid places the widget and does not return it.",
        "The widget itself.",
        "The text typed by the user.",
        "A row and column tuple.",
      ],
      0,
    ),
    predict(
      "For the capstone, what ending balance is displayed for 800 at 10% compound interest for 2 years? Write exactly two decimals, without a thousands separator.",
      "968.00",
    ),
    predict(
      "The calculator rejects nonnumeric rates. A user enters 0 years and a principal of 340 with a valid 6% annual rate. Write the formatted ending balance, exactly two decimals.",
      "340.00",
    ),
    predict(
      "A callback receives the text 'abc' in its principal field and uses float('abc'). Which exception type should it catch for this input? Give the Python name.",
      "ValueError",
    ),
  ],
];
