import {
  lab,
  materials,
  output,
  py,
  reading,
  video,
  type ModulePlan,
} from "./shared";

export const decisionsAndLoops: ModulePlan = [
  reading(
    "boolean-tests",
    "Boolean expressions and the first if statement",
    `
## Write one decision as a question

A transaction is flagged at 1,000 or more. Before writing the branch, test the Boolean expression: \`amount >= 1000\`. It is false at 999, true at 1,000, and true at 1,001. The middle case is the boundary; test it explicitly.

${py(`
amount = 1000
needs_review = amount >= 1000
print(needs_review)
if needs_review:
    print("Review this transaction")
print("Review check finished")
`)}

The colon starts a block. Indented lines belong to the branch; the final line runs whether the condition is true or false. An \`if\` with no \`else\` is appropriate when there is nothing to do for the false case.

Use \`=\` to assign a value and \`==\` to compare two values. \`!=\` means not equal. \`>\` excludes the threshold while \`>=\` includes it.

**Predict before running:** For amount 999, how many lines print? Two: \`False\` and the completion message. The review message only prints for the true branch.
`,
  ),
  reading(
    "if-else",
    "Choose between two outcomes with if and else",
    `
## Exactly one outcome

An account may honor a withdrawal if the requested amount does not exceed available funds. The successful branch deducts the withdrawal; the other branch leaves the balance unchanged.

${py(`
available = 150
request = 150
if request <= available:
    status = "Approved"
    available = available - request
else:
    status = "Declined"
print(status, available)
`)}

![Decision diagram: test request against available funds; approve and subtract if true, otherwise decline and leave the balance unchanged.](${materials}/withdrawal.svg)

With request 150, the result is \`Approved 0\`. With 151, it is \`Declined 150\`. This small example assumes a positive request; a later lesson adds guard conditions.

A short conditional expression can choose a value: \`label = "Debit" if amount < 0 else "Credit"\`. Use a full statement when a branch performs several actions. Use \`pass\` only as an intentional placeholder for a block you have not written; a pass does not skip subsequent statements or stop a loop.

**Try it:** Set request to 100 and trace the old and new value of \`available\`. What would change if the final print were indented inside the \`else\` block?
`,
  ),
  video(
    "conditional-walkthrough",
    "Watch: trace conditional branches",
    "https://www.youtube.com/watch?v=vGr1tvjqWs0",
    `
This short video from [Harvard CS50P: Conditionals](https://cs50.harvard.edu/python/shorts/conditionals/) demonstrates how Python selects a branch. Captions and a transcript are available from the source page.

**While watching:** Pause at an example and write down the first test that is true. Then change an input so that another branch wins. For the two-outcome withdrawal example, draw a trace for 149, 150, and 151 with 150 available.

**Without video:** Only the first true branch in an \`if\` / \`elif\` / \`else\` chain executes. Separate \`if\` statements do not have that exclusivity. Write the two versions and trace what happens when both tests can be true.
`,
  ),
  reading(
    "tiered-rules",
    "Order multiple branches with if, elif, and else",
    `
Suppose the fee is zero at 2,000 or above, two units from 1,000 to below 2,000, and five units below 1,000. Test the highest threshold first: any balance that qualifies for zero also meets the 1,000 threshold.

${py(`
balance = 2400
if balance >= 2000:
    fee = 0
elif balance >= 1000:
    fee = 2
else:
    fee = 5
print(fee)
`)}

## Trace the boundaries

- 999: both tests are false, so fee is 5.
- 1,000: first false, second true, so fee is 2.
- 1,999: remains in the middle tier.
- 2,000: first true, so fee is 0. Python never checks the next condition.

Two independent \`if\` statements would let the second assignment overwrite the first for 2,400. An \`elif\` chain makes the tiers mutually exclusive.

**Try it:** Add a fee of one unit between 1,500 and 1,999. Insert the new branch where it can actually run. Check 1,499, 1,500, and 2,000.
`,
  ),
  reading(
    "compound-nested-rules",
    "Combine tests, nest decisions, and compare rates",
    `
## Test independent requirements with and, or, and not

A transfer is eligible only if it is positive, within the balance, and the account is not frozen. An \`and\` chain requires every condition to be true. An \`or\` requires at least one. Put parentheses around a combined exception so the policy is clear.

${py(`
amount, balance, frozen = 75, 100, False
eligible = 0 < amount <= balance and not frozen
if eligible:
    if amount > 50:
        print("Eligible; additional review")
    else:
        print("Eligible; standard transfer")
else:
    print("Not eligible")
`)}

The inner branch is reached only for an eligible transfer. Testing the amount by itself would let a frozen account reach the wrong decision. Use nested branches when later questions apply only after an earlier one succeeds; use a named Boolean when it communicates a single combined rule.

## Comparing computed decimals

\`0.1 + 0.2 == 0.3\` is false with ordinary binary floats. For comparing approximate rates, choose a tolerance intentionally (for example, \`math.isclose(a, b, rel_tol=0, abs_tol=1e-9)\`). For exact currency thresholds, compare integer cents or decimal values. Do not quietly widen a real approval threshold with an arbitrary tolerance.
`,
  ),
  lab(
    "approval-lab",
    "Practice: test a tiered approval rule",
    `
Apply these rules in order:

1. If the account is frozen, the request is not positive, or the request exceeds the available balance, print \`decline\`.
2. Otherwise a request of 1,000 or more prints \`review\`.
3. All other eligible requests print \`approve\`.

With the starter values the output is \`review\`. Try request 999, request 1,201, and a frozen account. Check that a frozen request of 1,000 is declined rather than sent to review, then restore the starter values.
`,
    "amount = 1000\navailable = 1200\nfrozen = False\n\n# Apply the rules and print one decision.\n",
    "review",
  ),
  reading(
    "for-accumulate",
    "Use for and range to repeat a calculation",
    `
Use a \`for\` loop when the items to process are known. A balance accumulator is the running result you carry forward.

${py(`
balance = 100
for change in [25, -10, 40]:
    balance += change
    print(balance)
`)}

The balances are 125, 115, and 155. If you initialize \`balance = 100\` inside the loop, each iteration starts over and you do not get a running total. Put the start value before the loop.

Use \`range(1, 4)\` to run exactly three numbered periods: 1, 2, 3. The stopping number is excluded. For actual values like the transaction changes above, loop over the values directly rather than calculating indices without a reason.

**Predict:** What prints if you dedent \`print(balance)\`? Just 155, the final balance. The change in indentation moves the display outside the repeated block.
`,
  ),
  video(
    "loop-walkthrough",
    "Watch: follow a for loop one step at a time",
    "https://www.youtube.com/watch?v=iTRBRXOMzeM",
    `
The [Harvard CS50P For Loops short](https://cs50.harvard.edu/python/shorts/for_loops/) explains the iteration model. The source also provides captions and a transcript.

Trace a separate example: start total at 0 and add 10, then -3, then 2. Record the current item and the total after each iteration. The totals should be 10, 7, and 9. Repeat with an empty list and check that the body runs zero times.
`,
  ),
  reading(
    "while-target",
    "Use while when the stopping condition changes",
    `
## Repeat until a target is reached

A saver starts with 150 and contributes 70 per month until reaching 350. The number of iterations depends on the balance, so a \`while\` condition expresses the task.

${py(`
balance, target, months = 150, 350, 0
while balance < target:
    balance += 70
    months += 1
print(months, balance)
`)}

![Loop diagram: start at 150, test against 350, add 70 and a month, and repeat until the balance reaches 360.](${materials}/savings-loop.svg)

The ending balance is 360 after three months. If you start at 350, the body does not run at all. If the contribution is zero or negative and the target is above the balance, the loop would never reach it. Validate the contribution or add a meaningful limit.

**Trace:** For a target of 290, why does the loop stop after exactly two months? On the next test, 290 is not less than 290.
`,
  ),
  reading(
    "loop-control",
    "Skip rows, stop early, and handle no-match cases",
    `
### Skip with continue and stop with break

Find the first posted outflow below -100. Ignore missing rows, which are represented by \`None\` in this exercise.

${py(`
for amount in [None, 40, -120, -150]:
    if amount is None:
        continue
    if amount < -100:
        print(f"Review {amount}")
        break
else:
    print("No large outflow found")
`)}

This prints \`Review -120\`. \`continue\` skips the rest of one iteration; \`break\` exits the loop. The loop's \`else\` runs only when the loop finishes without a break, including for an empty list. A \`while\` can use \`else\` in the same way: it runs on a normal false-condition exit, not on a break.

In a nested loop, \`break\` exits the **innermost** loop only. To inspect monthly rows grouped by account, use one outer iteration per account and one inner iteration per row, then decide separately whether the outer scan should stop.

**Check your rule:** Should exactly -100 count as large? The code uses a strict less-than test; exactly -100 does not match.
`,
  ),
  lab(
    "ledger-lab",
    "Practice: report a batch of ledger changes",
    `
Calculate the total of valid values in \`changes\` and count how many valid values are negative. A value of \`None\` means missing: skip it with \`continue\`. Zero is a valid value and is not negative.

Test an all-missing batch and a batch with only credits. For the starter data, print the total and the negative count on separate lines:
${output("-30\n2")}
`,
    "changes = [50, None, -20, 0, -60]\nnet_change = 0\nnegative_count = 0\n\n# Process the batch and print the two results.\n",
    "-30\n2",
  ),
  "overview",
  "lab",
  "exercise",
];

export const functions: ModulePlan = [
  "overview",
  reading(
    "define-and-call",
    "Define a function, pass arguments, and return results",
    `
## Separate a calculation from display

Suppose two reports use the same net proceeds calculation. A function gives that rule one name and makes it reusable with different inputs.

${py(`
def net_proceeds(shares, price, fee):
    """Return proceeds after subtracting a fixed fee."""
    return shares * price - fee

first = net_proceeds(3, 20, 2)
second = net_proceeds(5, 20, 0)
print(first, second)
`)}

The definition does not calculate either trade. The call binds the parameters to that call's arguments, runs the body, then returns a value. Here the output is \`58 100\`.

If you replace \`return\` with \`print\`, the calculation appears in the console but the caller receives \`None\`. That makes it difficult to build a second calculation from the result. Let a function calculate; let the caller decide how to display the result.

**Predict:** What does \`net_proceeds(0, 20, 2)\` return as written? It returns -2. Whether a zero-share trade should incur a fee is a policy decision that you should state when documenting the function.
`,
  ),
  reading(
    "trace-function",
    "Trace a function call and write its contract",
    `
An auditable function has a small contract: what its inputs mean, what it returns, and what it does when inputs are invalid. State units in a docstring and cover boundary cases in tests.

${py(`
def rate_to_decimal(percent):
    """Convert a percentage such as 6.5 to a decimal rate."""
    return percent / 100

def annual_interest(principal, percent):
    """Return one period of interest in the same units as principal."""
    rate = rate_to_decimal(percent)
    return principal * rate

print(annual_interest(800, 5))
`)}

![Function call diagram: annual_interest passes 5 to rate_to_decimal, receives 0.05, and returns 40 to the caller.](${materials}/function-call.svg)

The outer call is paused while the inner one runs. The two functions have their own local names. The outer name \`rate\` receives 0.05 and the caller receives 40.0.

## Test a contract

Write examples for a positive rate, zero rate, and zero principal. If negatives are allowed, document how they are interpreted. For simple test examples \`assert annual_interest(800, 5) == 40\` is readable, but use a tolerance or a decimal representation for less exact comparisons.
`,
  ),
  reading(
    "scope-defaults",
    "Use local variables, defaults, and keyword arguments",
    `
Local names are available only within their function. A function can read a global constant, but writing to shared global state can make later results depend on which functions ran before.

${py(`
def trade_total(shares, unit_price, fee=0):
    gross = shares * unit_price
    return gross + fee

print(trade_total(4, 10))
print(trade_total(shares=4, unit_price=10, fee=2))
`)}

The outputs are 40 and 42. The first call uses the default fee; the second overrides it and labels each argument. \`gross\` is not a name you can read in the calling code. Return it if callers need it.

Python's \`global\` keyword can rebind a module-level variable, but a parameter is clearer for a fee that might vary from trade to trade. Immutable defaults like 0 are safe here. A list used as a default would be shared across calls, so use \`None\` and make a fresh list inside if you need one.

**Try it:** Add a default fee to the earlier proceeds function. Verify that passing \`fee=0\` explicitly matches omitting the argument.
`,
  ),
  lab(
    "function-contract-lab",
    "Practice: implement and test a fee function",
    `
Define \`net_proceeds(shares, price_cents, fee_cents=0)\`. Return integer cents after subtracting the fixed fee. Keep the starter calls so they check the default and override cases. Do not print inside the function.

The first result is 3 times 2,500 minus 125; the second has no fee. The program should print:
${output("7375\n7500")}

Add an assertion locally for a one-share trade. The example assumes valid inputs and a nonnegative fee.
`,
    "# Define net_proceeds above the two calls.\n\nprint(net_proceeds(3, 2500, fee_cents=125))\nprint(net_proceeds(3, 2500))\n",
    "7375\n7500",
  ),
  reading(
    "utility-functions",
    "Select useful built-ins and library functions",
    `
## Match the tool to the job

Use \`abs\` for magnitude, \`min\` / \`max\` for bounds, and \`sum\` for totals. \`math.sqrt\` needs a nonnegative real input. \`round\` returns a number, while an f-string such as \`f"{amount:.2f}"\` returns text. Python can round exact ties to the nearest even value, so choose and document a separate \`Decimal\` rounding rule if your domain requires it.

${py(`
from random import Random
from time import perf_counter

start = perf_counter()
rng = Random(17)
moves = [rng.choice([-1, 0, 1]) for _ in range(3)]
print(moves)
elapsed = perf_counter() - start
`)}

A seeded simulation can be repeated using a new generator with the same seed. Elapsed time will vary, so do not use it as an expected lab output.

## Be explicit about input and exit

Avoid \`eval\` for learner or customer input: it interprets text as executable Python. Parse numbers explicitly with \`int\`, \`float\`, or \`Decimal\`. For a desktop script, return from \`main()\` or use an explicit \`sys.exit\` status at the program boundary. In a reusable function, return a value or raise a clear exception instead of ending the whole program.
`,
  ),
  reading(
    "lambda-and-recursion",
    "Read a lambda and trace a small recursive function",
    `
### A lambda is a small expression function

A sort key maps each row to the value used for ordering. This example sorts by the second field, then displays the ordered names.

${py(`
prices = [("Fund A", 34), ("Fund B", 20)]
by_price = sorted(prices, key=lambda row: row[1])
print(by_price)
`)}

Use \`def\` when the behavior needs multiple statements or a meaningful docstring.

### Recursion needs a base case and progress toward it

${py(`
def equal_payments(payment, periods):
    """Return a total for a small, nonnegative number of periods."""
    if periods == 0:
        return 0
    return payment + equal_payments(payment, periods - 1)

print(equal_payments(80, 3))
`)}

The calls reduce the period count from 3 to 0; the returns build 0, 80, 160, and 240. A negative count would never move toward the base case here, so validate it before calling. In practical code, multiplication would be simpler for equal payments and a loop avoids recursion depth for long schedules.

**Predict:** What would change if the base case returned \`payment\` instead of 0? Every positive-period result would include one extra payment.
`,
  ),
  "lab",
  "exercise",
];
