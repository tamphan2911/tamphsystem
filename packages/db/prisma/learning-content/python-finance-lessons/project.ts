import {
  document,
  lab,
  materials,
  output,
  py,
  reading,
  type ModulePlan,
} from "./shared";

export const tkinter: ModulePlan = [
  reading(
    "desktop-and-events",
    "Start a desktop window and understand events",
    `
## A desktop program waits for people

Run \`python -m tkinter\` using your desktop interpreter, or \`python3 -m tkinter\` if that is your command. If a demo window opens, Tkinter is available. The browser supports the calculation labs but cannot open a Tk desktop window. Try the interface examples in your local PyCharm project.

${py(`
import tkinter as tk

root = tk.Tk()
root.title("Savings calculator")
tk.Label(root, text="Enter a principal and an annual rate").grid(row=0, column=0)
root.mainloop()
`)}

The root is the top-level window. A widget needs a parent and a geometry manager to appear. \`mainloop()\` handles events such as mouse clicks and redraws until the window closes. Put construction before it, and respond to user input with callbacks rather than a blocking keyboard loop.

**Try it locally:** Change the window title. Add a second label on row 1. If a label does not appear, check that its parent and grid position are correct.
`,
  ),
  reading(
    "layout-controls",
    "Lay out labels, entries, and a button",
    `
## Sketch the widget roles before writing code

Give each input a visible label and unit. Put the result below the button, where a person can find it without guessing. The sketch below is a layout reference, not a live window.

![Savings calculator wireframe: labeled principal and percentage fields, a Calculate button, and a result below.](${materials}/calculator-layout.svg)

${py(`
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("Savings calculator")
ttk.Label(root, text="Principal").grid(row=0, column=0, padx=8, pady=8, sticky="w")
principal_entry = ttk.Entry(root)
principal_entry.grid(row=0, column=1, padx=8)
result = tk.StringVar(value="No result yet")
ttk.Label(root, textvariable=result).grid(row=2, column=0, columnspan=2)
ttk.Button(root, text="Calculate", command=lambda: result.set(principal_entry.get())).grid(row=1, column=1)
root.mainloop()
`)}

Keep a reference to the entry so you can read it later. If you assign \`principal_entry = ttk.Entry(root).grid(...)\`, that variable is \`None\` because \`grid\` does not return the widget. Create it first and place it second.
`,
  ),
  reading(
    "callback-and-validation",
    "Connect the button to validated business logic",
    `
## Pass the function, then handle one event at a time

Use \`command=on_calculate\`, not \`command=on_calculate()\`. The version with parentheses calls the function while the widget is being constructed. A callback should read the entry fields, call a standalone calculator, and update the result.

${py(`
from decimal import Decimal, InvalidOperation

def balance_text(principal_text, rate_text):
    try:
        principal = Decimal(principal_text.strip())
        rate = Decimal(rate_text.strip())
    except InvalidOperation:
        return "Enter numeric values."
    if not principal.is_finite() or not rate.is_finite():
        return "Enter finite values."
    if principal < 0 or rate < 0:
        return "Enter nonnegative values."
    balance = principal * (1 + rate / 100)
    return f"Ending balance: {balance:,.2f}"

print(balance_text("1000", "5"))
print(balance_text("1000", "unknown"))
`)}

The first result is \`Ending balance: 1,050.00\`; the second is a helpful message. Neither call needs a window. The callback can simply do \`result.set(balance_text(principal_entry.get(), rate_entry.get()))\`.

For the lab, rates are nonnegative and there is one period. Those are stated teaching constraints, not universal finance rules. In a production calculator, document accepted ranges, rounding, and overflow behavior separately.
`,
  ),
  "overview",
  "lab",
  lab(
    "savings-projection",
    "Practice: test the calculation without a window",
    `
Complete \`project_balance\` before wiring it into an interface. The inputs are already numbers. Return \`"Invalid input"\` for negative principal, rate, or periods. Otherwise return the compound balance formatted to two decimals. The user enters rate percent, so 5 means 0.05. Zero periods should return the original principal.

${output("1102.50\n250.00\nInvalid input")}

Add one more call for a zero rate and predict the output first. A passing console test does not check layout or keyboard behavior; those belong to the next session.
`,
    "def project_balance(principal, rate_percent, periods):\n    # Validate, compute, and format the result.\n    pass\n\nprint(project_balance(1000, 5, 2))\nprint(project_balance(250, 5, 0))\nprint(project_balance(250, -5, 3))\n",
    "1102.50\n250.00\nInvalid input",
  ),
  document(
    "desktop-capstone",
    "Capstone: build and test a savings calculator",
    `
## Build a small application in stages

Design a desktop savings calculator that accepts principal, annual rate in percent, and a nonnegative whole number of years. Show the ending balance. This course project is a simple projection with no fees, taxes, or recurring contributions. State those assumptions beside the report.

1. Implement the calculator as a pure function and test it without Tkinter. Choose a consistent decimal representation for currency and specify how you round what people see.
2. Write a small parser that validates empty, nonnumeric, and out-of-range values. Reject nonfinite values explicitly before doing arithmetic. Pick reasonable bounds for this exercise.
3. Add three labeled entry fields and a Calculate button. Have the callback read every field, call the calculation, and set a result or error message.
4. Run the desktop window. Resize it, move through the controls with the keyboard, and replace an invalid input with a valid one. Check that old errors disappear.
5. Save a short test report with the input, expected outcome, and actual outcome for each case. If you add an export, reuse the CSV skills from the prior module and write to a new file rather than overwrite source data.

## Acceptance checks

- 1,000 at 5% for 2 years: 1,102.50.
- 250 at 5% for 0 years: 250.00.
- Blank principal, nonnumeric rate, or fractional years: helpful validation; the window stays open.
- A valid calculation immediately after an invalid one: the error is replaced by the new result.
- The finance function can run from the console without creating a window.

Submit the project through your instructor's normal submission channel. This session records learning progress, not an automatic project grade.
`,
  ),
  "exercise",
];
