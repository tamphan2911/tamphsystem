import { document, lab, output, py, reading, type ModulePlan } from "./shared";

export const gettingStarted: ModulePlan = [
  reading(
    "first-program",
    "Your first Python program",
    `
## Think in inputs, steps, and outputs

You know an opening balance of 1,200 and a deposit of 150. The question is simple: what is the new balance? List the known values first, write the operation in everyday language, and predict 1,350. Then translate that plan into code.

${py(`
opening_balance = 1200
deposit = 150
ending_balance = opening_balance + deposit
print(ending_balance)
`)}

Python evaluates the right side of an assignment first. A name such as \`ending_balance\` then refers to the result. The editor changes the program; the console shows what the program prints. Changing a value in the editor does not change an old console result until you run it again.

## Predict, run, explain

- Change the deposit to 0. The answer should equal the opening balance.
- Change the deposit to 200. Predict the output before running.
- Print the opening and ending balances on separate lines. Which line tells you whether the deposit was added?

For these first examples, whole numbers are enough. Later modules distinguish decimal rates from exact monetary amounts.
`,
  ),
  "overview",
  document(
    "desktop-setup",
    "Set up Python and PyCharm",
    `
## Choose where to work

The browser is enough for this course's coding labs. A desktop interpreter is needed for your own project files and for Tkinter windows in the final module. If Python is already installed, check the version and location before installing it again.

1. Install Python 3 using the [official downloads](https://www.python.org/downloads/).
2. In a terminal, run \`python3 --version\` on macOS or Linux, or \`py -3 --version\` on Windows. Check that it reports a Python 3 version.
3. In PyCharm, create a project called \`python_finance\`. Choose a Python 3 interpreter for the project. A new project virtual environment is fine.
4. In the project, create \`first_balance.py\`. Put \`print(1200 + 150)\` on its first line and run the file. The Run pane should show \`1350\`.

## If it does not run

If your terminal command is not recognized, check the installer instructions for your operating system. If the terminal works but PyCharm does not, look at the project's selected interpreter and make sure the run action points to \`first_balance.py\`. Avoid naming project scripts after library modules such as \`math.py\` or \`random.py\`.

Notebooks are helpful for exploration. Scripts are helpful for rerunning the same procedure from top to bottom. Save your finished lab scripts in a dedicated folder so you can revisit them independently.
`,
  ),
  reading(
    "debug-first-program",
    "Trace and debug a calculation",
    `
## Start with the last line of a traceback

Read the exception type, then find the relevant file and line. This program fails before printing a number because the final name is misspelled:

${py(`
opening_balance = 1200
deposit = 150
ending_balance = opening_balance + deposit
print(ending_balnce)
`)}

The last line reports a \`NameError\`. Compare the name in \`print\` with the name you assigned. Fix that one issue, run again, and compare the result to 1,350.

## A program can run and still be wrong

If you replace \`+\` with \`-\`, Python prints 1,050 without raising an error. That is a logic error. A zero deposit does not catch it because addition and subtraction produce the same result for zero. Use a nonzero case as well.

**Self-check:** What happens if you delete the closing parenthesis? That is a syntax error, not a name error or an incorrect calculation. Python must understand the program's structure before it can run it.
`,
  ),
  lab(
    "cash-movements",
    "Practice: reconcile a simple balance",
    `
An account opens with 500, receives 240, and pays 85. Use the starter values to compute the ending balance. Treat withdrawal as a positive amount that your formula subtracts once. Print only the balance.

1. Write the calculation in a variable with a descriptive name.
2. Print that variable and compare it to your hand calculation.
3. Try the boundary case where the withdrawal is 0. You should see 740. Restore the original amount for the output check.
${output("655")}
`,
    "opening_balance = 500\ninflow = 240\nwithdrawal = 85\n\n# Calculate and print the ending balance.\n",
    "655",
  ),
  "lab",
  "exercise",
];

export const dataTypes: ModulePlan = [
  "overview",
  reading(
    "type-choices",
    "Choose types for amounts, counts, and identifiers",
    `
## Choose by meaning

- An \`int\` counts whole units, such as shares traded.
- A \`float\` is an approximation suitable for many rates and estimates.
- A \`str\` stores text, such as a ticker or an account code.
- A \`bool\` represents a yes-or-no state.

${py(`
shares = 4
estimated_rate = 0.075
account_code = "0071"
is_settled = False
print(account_code, type(shares).__name__)
`)}

The console shows \`0071 int\`. Converting \`"0071"\` to an integer produces 71 and loses information. A digit-only value is not necessarily a quantity.

## Name the units

Use names like \`price_cents\` or \`rate_decimal\` where unit mistakes are possible. Use comments for decisions that are not obvious: \`# Store the price in cents to avoid floating-point rounding.\` A comment starts with \`#\` outside a string and does not execute.

**Try it:** Is \`"True"\` the same as \`True\`? No: one is a string and the other is a Boolean. Inspect both with \`type()\`.
`,
  ),
  reading(
    "operators-and-units",
    "Operators, order of operations, and percent rates",
    `
## Convert percent points before using a rate

When someone enters 8 to mean eight percent, divide by 100 before calculating interest. For 500 at 8%, the interest is 40 and the ending balance is 540.

${py(`
principal = 500
rate_percent = 8
rate = rate_percent / 100
print(principal * (1 + rate))
print(principal * (1 + rate) ** 2)
`)}

The second line compounds for two periods and gives 583.2, up to floating-point representation. Exponentiation acts on \`(1 + rate)\` before multiplying by principal. Parentheses document this intention.

## Two operators for lots and leftovers

With 17 shares and 5 shares per lot, \`17 // 5\` gives 3 full lots and \`17 % 5\` gives 2 leftover shares. By contrast \`17 / 5\` gives 3.4. Which result do you need if the broker only accepts full lots?

**Self-check:** Predict the ending balance when the rate is 0. Then decide whether a negative rate is a valid scenario for your model or invalid input. The domain rule is separate from the operator.
`,
  ),
  reading(
    "keyboard-and-output",
    "Read, convert, and format keyboard input",
    `
## Read then convert

\`input()\` always returns a string. An answer of \`3\` behaves like text until you convert it; \`"3" + "2"\` produces \`"32"\`. Start with explicit conversions that reflect the units.

${py(`
shares = int(input())
price = float(input())
amount = shares * price
print(f"Trade total: {amount:.2f}")
`)}

In a browser coding session, put \`4\` and \`32.50\` on separate lines in Program input. The output will be \`Trade total: 130.00\`. At a desktop terminal, enter each value when the program waits for input.

## Format at the boundary

An f-string combines values and labels. In \`{amount:.2f}\`, \`.2f\` controls display precision without changing \`amount\` itself. Use \`print(value, other, sep=" | ")\` for a simple multi-column display. For exact money, plan to calculate in integer cents or use \`Decimal\`; formatted floats only look exact.

**Try it:** Predict the result if shares are 0. Then predict what happens if the shares input is \`4.5\`. Conversion with \`int("4.5")\` raises \`ValueError\` rather than rounding.
`,
  ),
  reading(
    "classify-errors",
    "Find syntax, conversion, and logic mistakes",
    `
Read a failed program in this order: confirm the example input, inspect the exception if there is one, and reduce the problem to the smallest case you can rerun.

- \`print(total\` is a syntax error. The program cannot be read as written.
- \`float("unknown")\` raises \`ValueError\`. The type conversion is valid, but the value is not a valid number.
- \`450 + "25"\` raises \`TypeError\`. The operands do not support addition together.
- \`450 * 8\` runs, but it is wrong if 8 meant eight percent. Check what units each variable holds.

### Work a failure backward

A test expects \`1050.00\`, but you see \`6000.00\` for a principal of 1000 and a rate of 5. The output is consistent with multiplying by \`(1 + 5)\`. Correct the rate conversion and recheck both the 5% case and a zero-rate case. A correctly formatted number is not evidence of correctly applied rules.
`,
  ),
  "lab",
  lab(
    "trade-commission",
    "Practice: calculate a trade with commission",
    `
The inputs in the editor are **strings**: 6 shares at 24.50 and a fixed 1.25 commission. Convert the quantity to a whole number and the other inputs to numeric values. Print the gross trade amount plus the fee with two decimal places and the exact label below.

${output("Total: 148.25")}

Check that a zero commission gives 147.00. For this exercise, all inputs are valid and the fee is fixed; input validation comes in the next module.
`,
    'shares_text = "6"\nprice_text = "24.50"\nfee_text = "1.25"\n\n# Convert, calculate, and display the total.\n',
    "Total: 148.25",
  ),
  "exercise",
];
