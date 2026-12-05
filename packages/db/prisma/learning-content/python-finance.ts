type Concept = { term: string; meaning: string };
type Chapter = {
  title: string;
  hours: number;
  lesson: string;
  lab: { title: string; prompt: string; code: string; output: string };
  concepts: Concept[];
  scenarios: { prompt: string; rubric: string[][] }[];
};

const concept = (term: string, meaning: string): Concept => ({ term, meaning });

export const pythonFinance = {
  id: "introduction-to-python-in-finance",
  title: "Introduction to Python in Finance",
  description:
    "An eight-module introduction to Python for finance students, adapted from UEL's MIS1052 syllabus. Write, debug, and test programs for balances, transaction data, and financial reports.",
};

export const chapters: Chapter[] = [
  {
    title: "Getting started with Python",
    hours: 3,
    lesson: `# From a financial question to a program
Start with a precise problem: What is the ending balance when a deposit earns a fixed annual rate? List known inputs, name the calculation, and write an expected result for a small case before coding.

## Set up a workspace
Install Python 3 and confirm the installation with python --version (or python3 --version). In PyCharm, create a project, select its Python interpreter, and add a file named balance.py. Keep each lab in a separate file so it can be run and checked independently. The Learning Hub editor is ready for the browser labs.

## Write, run, check
Give the principal and rate descriptive names. Use a decimal for a percentage: five percent is 0.05. Run your program and compare its result to a hand calculation. When you encounter an error, read the last line of the traceback, then inspect the file and line it highlights.

## Worked example
\`\`\`python
principal = 1000
rate = 0.05
ending_balance = principal * (1 + rate)
print(ending_balance)
\`\`\`
The example prints 1050.0. Change the principal to 200 and predict the new result before running it.`,
    lab: {
      title: "Calculate a one-year balance",
      prompt:
        "Use principal and rate to print the ending balance rounded to two decimal places.",
      code: "principal = 800\nrate = 0.075\n# Calculate the ending balance and print it.\n",
      output: "860.00",
    },
    concepts: [
      concept("interpreter", "The program that executes Python code."),
      concept("algorithm", "An ordered set of steps for solving a problem."),
      concept(
        "traceback",
        "The error report that shows where an exception occurred.",
      ),
      concept("test case", "A specific input with a known expected result."),
    ],
    scenarios: [
      {
        prompt:
          "Explain how you would turn a fixed-rate savings problem into a tested Python program. Include the inputs, the computation, and a check.",
        rubric: [
          ["principal", "deposit"],
          ["rate", "interest rate"],
          ["test case", "expected result", "hand calculation"],
        ],
      },
      {
        prompt:
          "Describe how you would diagnose an error in a Python balance program using a traceback and a small example.",
        rubric: [
          ["traceback"],
          ["line number", "line"],
          ["test case", "expected result", "small example"],
        ],
      },
    ],
  },
  {
    title: "Data types, operators, and input",
    hours: 3,
    lesson: `# Represent a transaction
An int represents a whole count, a float represents a decimal approximation, a str holds an identifier or entered text, and a bool stores either True or False. Use names like payment_count and approved.

## Convert before calculating
input() returns a string, even when the user types digits. Convert with int() or float() as appropriate. A conversion like float("unknown") raises ValueError. A mismatch such as adding a string to a number raises TypeError. Use # to document why a conversion or assumption is needed.

## Operators and readable output
Use +, -, *, and / for ordinary arithmetic, // for floor division, % for remainder, and ** for powers. Parentheses make the intended order explicit. f-strings can format amounts to two decimal places, while the stored value remains unchanged.

\`\`\`python
price = float("32.50")
quantity = 4
print(f"Total: {price * quantity:.2f}")
\`\`\`
For exact currency systems use integer cents or Decimal instead of accumulating binary floats.`,
    lab: {
      title: "Compute a trade total",
      prompt:
        "Convert the two string inputs to suitable numeric types and print their product to two decimal places.",
      code: 'price_text = "32.50"\nshares_text = "4"\n# Convert, calculate, and print the total.\n',
      output: "130.00",
    },
    concepts: [
      concept("str", "The type returned by input() before numeric conversion."),
      concept(
        "float",
        "The built-in approximate numeric type used for decimal fractions.",
      ),
      concept(
        "ValueError",
        "The exception raised when float() receives text that does not represent a number.",
      ),
      concept(
        "f-string",
        "A string literal prefixed with f that interpolates expressions inside braces.",
      ),
    ],
    scenarios: [
      {
        prompt:
          "Explain how to accept a quantity and price as text, multiply them, and display currency with two decimal places.",
        rubric: [
          ["input", "strings", "str"],
          ["int", "float", "convert"],
          ["f-string", "format", "two decimal places"],
        ],
      },
      {
        prompt:
          "Why is an account identifier usually a string and why might a production accounting system use integer cents?",
        rubric: [
          ["leading zeros", "identifier"],
          ["string", "str"],
          ["rounding", "exact", "precision"],
        ],
      },
    ],
  },
  {
    title: "Conditions and loops",
    hours: 6,
    lesson: `# Make decisions and repeat them
A condition evaluates to True or False. Use if, elif, and else to classify an amount. Indentation defines a block. Boolean operators and, or, and not combine conditions. pass is a placeholder that performs no work. An expression such as "fee" if amount < 0 else "credit" chooses a value.

## Iterate over data
Use for to process known items in a list and while to repeat while a condition holds. Update the condition in a while loop so it can terminate. break exits the nearest loop and continue skips the remainder of its current iteration. A loop's else runs when the loop ends without break. Nested loops can process several accounts with several transactions each.

## Compare money carefully
Compare whole cents when possible. If comparing approximate decimal results, use math.isclose with a tolerance appropriate to the task.

\`\`\`python
transactions = [120, -25, -15, 40]
total_debits = 0
for amount in transactions:
    if amount < 0:
        total_debits += -amount
print(total_debits)
\`\`\`
The result is 40 because a debit contributes its magnitude.`,
    lab: {
      title: "Total outgoing transactions",
      prompt:
        "Use a loop and a condition to sum only the debits as positive magnitudes.",
      code: "transactions = [150, -30, 20, -12, -8]\n# Sum debit magnitudes and print the total.\n",
      output: "50",
    },
    concepts: [
      concept(
        "elif",
        "The clause that tests another condition after an earlier if condition was false.",
      ),
      concept("break", "The statement that exits the nearest loop."),
      concept(
        "continue",
        "The statement that skips to the next iteration of the nearest loop.",
      ),
      concept(
        "while",
        "The loop that repeats as long as its condition remains true.",
      ),
    ],
    scenarios: [
      {
        prompt:
          "Describe a loop that calculates total withdrawals while ignoring deposits. Explain how negative amounts contribute.",
        rubric: [
          ["for", "loop"],
          ["negative", "less than zero"],
          ["absolute", "magnitude", "negate"],
        ],
      },
      {
        prompt:
          "Explain how to find the first transaction that exceeds a threshold and report when there is no match.",
        rubric: [
          ["threshold", "condition"],
          ["break", "return"],
          ["else", "flag", "no match"],
        ],
      },
    ],
  },
  {
    title: "Reusable functions",
    hours: 6,
    lesson: `# Give a calculation a name
A function groups a reusable operation. Define it with def, list parameters in parentheses, and use return to send a result back to the caller. Keep calculation separate from printing so the same result can be tested or reused. Include a docstring describing assumptions and units.

## Defaults and scope
A default parameter value applies when the caller omits that argument. Prefer local variables and explicit parameters over changing globals. A lambda is a small, single-expression function, useful as a sort key. Recursion requires a base case and a smaller problem at each call.

## Useful standard tools
math, time, and random provide common utilities. round formats or rounds numeric values according to Python's numeric rules. An explicit return is preferable to exit inside a helper. Do not use eval on input; parse known inputs and operations directly.

\`\`\`python
def future_value(principal, rate, years=1):
    """Return the balance with annual compounding."""
    return principal * (1 + rate) ** years

print(f"{future_value(1000, 0.1, 2):.2f}")
\`\`\`
The result is 1210.00. Check what changes if years is omitted.`,
    lab: {
      title: "Write a compound-interest function",
      prompt:
        "Complete future_value, then print the result for 500 at 8% for two years, to two decimal places.",
      code: "def future_value(principal, rate, years=1):\n    pass\n\n# Print the result from a call to your function.\n",
      output: "583.20",
    },
    concepts: [
      concept(
        "return",
        "The statement that sends a value back to a function caller.",
      ),
      concept("parameter", "A named input declared in a function definition."),
      concept(
        "docstring",
        "The initial string literal used to document a function.",
      ),
      concept(
        "base case",
        "A condition that ends a recursive calculation without another recursive call.",
      ),
    ],
    scenarios: [
      {
        prompt:
          "Describe a reusable future-value function, including its parameters, the formula, and how you would test it.",
        rubric: [
          ["principal"],
          ["rate"],
          ["compound", "exponent"],
          ["test", "expected result"],
        ],
      },
      {
        prompt:
          "Explain why a calculation function should return its result rather than print as its only action.",
        rubric: [
          ["return"],
          ["reuse", "compose"],
          ["test", "assert", "compare"],
        ],
      },
    ],
  },
  {
    title: "Strings and transaction labels",
    hours: 3,
    lesson: `# Standardize imported text
Strings hold merchant names, identifiers, and descriptions. Use indexing and slicing to inspect parts of a string. Strings are immutable: methods such as strip, upper, and lower return a result without changing the original.

## Inspect and format
Use startswith and endswith to identify prefixes or suffixes. find returns an index or -1 and count counts occurrences. Align reports with ljust, rjust, or center. Format currency using an f-string or format.

## Split and join
Use split to separate known delimiters and join to assemble strings. For real CSV with quoted delimiters, use the csv module rather than split.

\`\`\`python
raw = "  payroll | operating  "
merchant, category = [part.strip() for part in raw.split("|")]
print(merchant.upper(), category.title())
\`\`\`
The example prints PAYROLL Operating.`,
    lab: {
      title: "Clean a transaction record",
      prompt:
        "Split the label on |, strip spaces, uppercase the first field, and join the fields with a colon without spaces.",
      code: 'label = "  rent | office  "\n# Clean both fields and print the joined record.\n',
      output: "RENT:office",
    },
    concepts: [
      concept(
        "strip",
        "The method that removes surrounding whitespace by default.",
      ),
      concept("split", "The method that separates a string into fields."),
      concept("join", "The method that combines strings with a separator."),
      concept(
        "startswith",
        "The method that checks whether a string has a particular prefix.",
      ),
    ],
    scenarios: [
      {
        prompt:
          "Describe how to standardize a line with two fields separated by a pipe and extra spaces.",
        rubric: [
          ["split"],
          ["strip", "whitespace"],
          ["join", "combine", "format"],
        ],
      },
      {
        prompt:
          "Explain why a merchant normalization step should keep the original record as well as its cleaned value.",
        rubric: [
          ["original", "raw"],
          ["audit", "trace", "verify"],
          ["consistent", "normalized", "comparison"],
        ],
      },
    ],
  },
  {
    title: "Lists and cash-flow series",
    hours: 3,
    lesson: `# Store an ordered series
Lists hold a sequence of values. The first index is zero; negative indices count backward. A slice such as flows[:3] selects the first three values. Iterate directly when you only need values, or use enumerate when the index matters.

## Update or derive a list
append adds an item at the end, insert adds at a position, and remove deletes the first matching value. reverse and sort mutate a list, while reversed and sorted can be used to make a differently ordered result. Preserve original chronological order when it matters to a financial analysis.

## Nested lists
Use a list of rows to hold multiple periods and accounts. Work through a nested loop one row at a time and check that each row has the expected length.

\`\`\`python
cash_flows = [100, -25, 80]
cash_flows.append(45)
print(sum(cash_flows[-2:]))
\`\`\`
The last two flows sum to 125.`,
    lab: {
      title: "Summarize recent cash flow",
      prompt:
        "Append the latest cash flow to the list, then print the sum of the last three entries.",
      code: "flows = [120, -20, 35, 80]\nlatest = -25\n# Append latest, slice the last three, and print their sum.\n",
      output: "90",
    },
    concepts: [
      concept("append", "The list method that adds an item at the end."),
      concept(
        "insert",
        "The list method that adds an item at a specified index.",
      ),
      concept(
        "slice",
        "An expression that selects a range of positions from a sequence.",
      ),
      concept(
        "sorted",
        "The built-in function that produces a new sorted list.",
      ),
    ],
    scenarios: [
      {
        prompt:
          "Explain a list-based method to calculate a rolling total over the three latest cash flows.",
        rubric: [["append"], ["slice", "last three"], ["sum", "total"]],
      },
      {
        prompt:
          "A report needs sorted transaction values while the original data stays chronological. Explain the steps.",
        rubric: [
          ["original", "chronological"],
          ["sorted", "new list", "copy"],
          ["report", "display"],
        ],
      },
    ],
  },
  {
    title: "Reading and writing files",
    hours: 3,
    lesson: `# Keep data between runs
Files preserve records outside a process. Text is useful for logs and CSV for tabular data. Specify an encoding such as UTF-8 so text reads correctly. Use with open(...) so the file is closed even when processing raises an error.

## Choose the file mode
Mode r reads an existing file, w writes and replaces existing content, and a appends. Keep raw exports read-only and write summaries into a different file.

## Work with CSV
csv.DictReader uses the header row as column names and returns strings. Validate required fields and convert amounts before summing. In the browser runtime the file system is temporary and belongs to the coding worker.

\`\`\`python
import csv
from io import StringIO

source = StringIO("amount\n120\n-20\n")
records = csv.DictReader(source)
print(sum(int(row["amount"]) for row in records))
\`\`\`
The total is 100. A regular file opened with with open can be passed to DictReader as well.`,
    lab: {
      title: "Read and total a CSV",
      prompt:
        "Use csv.DictReader to read the three amount rows, convert them to integers, and print the net total.",
      code: 'import csv\nfrom io import StringIO\n\ndata = StringIO("amount\\n100\\n-45\\n70\\n")\n# Read the amounts and print their net total.\n',
      output: "125",
    },
    concepts: [
      concept(
        "with",
        "The statement that closes a file automatically when its block ends.",
      ),
      concept(
        "a",
        "The open() mode that adds content at the end of an existing file.",
      ),
      concept(
        "DictReader",
        "The csv helper that reads rows using header names as keys.",
      ),
      concept(
        "UTF-8",
        "A text encoding commonly specified when opening international data files.",
      ),
    ],
    scenarios: [
      {
        prompt:
          "Outline a script that reads a transaction CSV, totals its amount column, and preserves the original file.",
        rubric: [
          ["read", "mode r"],
          ["csv", "dictreader"],
          ["convert", "integer", "decimal"],
          ["separate", "different file"],
        ],
      },
      {
        prompt:
          "How would you protect a cash-flow report from malformed CSV data and keep an audit trail?",
        rubric: [
          ["validate", "required fields"],
          ["error", "reject", "log"],
          ["raw", "original", "audit"],
        ],
      },
    ],
  },
  {
    title: "Designing a Tkinter interface",
    hours: 3,
    lesson: `# Separate the interface from calculation
Tkinter is a desktop GUI toolkit. Run the interface example with desktop Python in PyCharm. Use Learning Hub to test the pure Python calculation behind the interface.

## Create and arrange controls
Create one root window with Tk(). A Label displays text, an Entry accepts input, and a Button can call a function. grid places controls in rows and columns; use consistent spacing and label every field. mainloop keeps the window responsive to events.

## Validate when the user clicks
A button's command is a callable, so pass calculate rather than calculate(). In the callback, read the entry text, validate or convert the value, call a separate finance function, and update the result or display a useful error.

\`\`\`python
import tkinter as tk

root = tk.Tk()
root.title("Savings calculator")
amount = tk.Entry(root)
amount.grid(row=0, column=1)
tk.Label(root, text="Principal").grid(row=0, column=0)
result = tk.Label(root, text="")
result.grid(row=2, column=0, columnspan=2)

def calculate():
    try:
        result.config(text=f"{float(amount.get()) * 1.05:.2f}")
    except ValueError:
        result.config(text="Enter a numeric principal.")

tk.Button(root, text="Calculate", command=calculate).grid(row=1, column=1)
root.mainloop()
\`\`\``,
    lab: {
      title: "Test the calculator logic",
      prompt:
        "Implement the function the Tkinter button would call. Return a formatted balance or a helpful message for invalid input. Run the three calls.",
      code: 'def calculate(text):\n    # Convert, calculate, and handle ValueError.\n    pass\n\nfor value in ["1000", "200", "invalid"]:\n    print(calculate(value))\n',
      output: "1050.00\n210.00\nEnter a numeric principal.",
    },
    concepts: [
      concept(
        "Entry",
        "The widget used to collect a single line of keyboard input.",
      ),
      concept(
        "Label",
        "The widget used to display explanatory or result text.",
      ),
      concept(
        "command",
        "The Button option that receives the callable to run on a click.",
      ),
      concept(
        "mainloop",
        "The method that processes GUI events until the window closes.",
      ),
    ],
    scenarios: [
      {
        prompt:
          "Design the controls and button behavior for a savings calculator. Describe the response to invalid input.",
        rubric: [
          ["entry"],
          ["button", "command"],
          ["label", "result"],
          ["valueerror", "validate", "invalid"],
        ],
      },
      {
        prompt:
          "Explain why the finance calculation should be separate from the Tkinter window code.",
        rubric: [
          ["function", "calculation"],
          ["test", "without the interface"],
          ["button", "callback", "reuse"],
        ],
      },
    ],
  },
];
