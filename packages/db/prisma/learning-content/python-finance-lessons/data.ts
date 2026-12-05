import {
  document,
  lab,
  output,
  py,
  reading,
  video,
  type ModulePlan,
} from "./shared";

export const strings: ModulePlan = [
  "overview",
  reading(
    "string-positions",
    "Read string positions and slices",
    `
## An identifier is not an amount

Consider the transaction reference \`"TX-0071"\`. Python numbers character positions beginning at zero. The first character is \`T\`; the last one is \`1\` and can be accessed with index -1.

${py(`
reference = "TX-0071"
print(reference[0])
print(reference[:2])
print(reference[3:])
print(reference[-4:])
`)}

The outputs are \`T\`, \`TX\`, \`0071\`, and \`0071\`. A slice includes its start and excludes its stop. Leaving the start or stop blank means the beginning or end. Use this for fixed-width fields only when the input format guarantees the positions.

## Strings are immutable

You cannot assign a new character with \`reference[0] = "A"\`. Build a new string, for example \`"AB" + reference[2:]\`. The original label remains useful if you need to audit how the cleaned label was derived.

**Self-check:** Why is converting the numeric-looking part to an integer a bad default? You would lose its leading zero.
`,
  ),
  reading(
    "normalize-and-inspect",
    "Clean and inspect transaction labels",
    `
## Clean before applying rules

A label can contain spaces and inconsistent case even when it describes the same category. Keep the raw value and create a separate normalized one.

${py(`
raw_label = "  Fee: MONTHLY service  "
label = raw_label.strip().lower()
print(label)
print(label.startswith("fee:"))
print(label.endswith("service"))
`)}

\`strip()\` removes leading and trailing whitespace, not internal spaces. \`lower()\` and \`upper()\` return new strings. Use \`startswith\` and \`endswith\` for a prefix or suffix rather than extracting by hand.

\`find(":")\` returns the position of the first colon or -1 if none exists. A colon could be at position 0, so do not rely on \`if label.find(":"):\`. Use \`if ":" in label:\` to test presence. \`count(":")\` counts occurrences; decide whether a second delimiter is valid for your format.

**Try it:** Compare an empty label with \`" Fee: \` after cleaning. Is the second label a valid category and description, or should your parser reject it?
`,
  ),
  reading(
    "parse-and-format",
    "Split, join, and align a plain-text report",
    `
## Parse a simple delimited label

A controlled label contains two fields separated by one pipe. \`split("|", 1)\` splits only at the first delimiter. Check the number of fields before using them, and keep every identifier as text.

${py(`
record = " fee | monthly account service "
fields = [part.strip() for part in record.split("|", 1)]
if len(fields) == 2 and all(fields):
    category, description = fields
    print(" / ".join([category.upper(), description]))
`)}

The output is \`FEE / monthly account service\`. Do not use this pattern for a general CSV with quoted fields; the files module uses the \`csv\` library.

## Format for a human reader

Use \`"Report".center(20)\` for a heading, \`category.ljust(8)\` for a left-aligned label, and \`"12.50".rjust(8)\` for a right-aligned amount. The format method also supports alignment: \`"{:<8} {:>8.2f}".format("FEE", 12.5)\`. Padding is a display choice; it should not be stored as part of the normalized category.

**Check:** What happens if the string has no pipe? It yields one field, so your condition should reject it without raising an unpacking error.
`,
  ),
  lab(
    "normalize-export",
    "Practice: normalize an exported memo",
    `
Clean two pipe-delimited fields. Normalize the first to upper case and the second to lower case. Remove surrounding whitespace, check both fields are present, then combine them with \`" / ".join(...)\`. Print \`INVALID\` for missing or empty fields.

For the starter line, your output should be:
${output("TRF / online transfer")}

Test \`"trf|   "\` and \`"trf"\` as invalid rows, then restore the starter value.
`,
    'raw = "  trf | Online TRANSFER  "\n\n# Clean the two fields and print the normalized memo.\n',
    "TRF / online transfer",
  ),
  "lab",
  "exercise",
];

export const lists: ModulePlan = [
  "overview",
  reading(
    "list-edits",
    "Store, inspect, and update a list of cash flows",
    `
Lists preserve order and allow edits. Use one number per period and document whether outflows are negative. Indexing starts at zero; the last item is at -1. Check that a list is nonempty before indexing it.

${py(`
flows = [-500, 120, 130]
flows[2] = 135
flows.append(140)
flows.insert(1, 0)
print(flows)
`)}

The output is \`[-500, 0, 120, 135, 140]\`. Assignment replaces a value, \`append\` adds at the end, and \`insert\` adds before a position. If zero means a real period with no cash flow, keep it. Do not silently remove it and shift later periods.

\`remove(value)\` removes the first equal value and raises \`ValueError\` when that value is absent. Use \`pop(index)\` to remove and return a value by position.

**Predict:** If a list has two equal transactions, which one does \`remove\` delete? The first one. Real transaction identity should use a reference rather than just an amount.
`,
  ),
  reading(
    "slicing-and-sorting",
    "Slice and sort without losing the original timeline",
    `
## Separate an analysis view from the source

${py(`
flows = [30, -18, 20, -7, 50]
recent = flows[-3:]
ranked = sorted(recent)
print(recent)
print(ranked)
`)}

The recent flows are \`[20, -7, 50]\`; sorted they are \`[-7, 20, 50]\`. \`sorted\` returns a new list. In contrast, \`flows.sort()\` changes the same list and returns \`None\`. Likewise \`reverse()\` reverses current order in place; it does not sort the values.

\`flows[:3]\` takes the first three periods and \`flows[::2]\` takes every other period. A slice creates a shallow copy, which still shares inner lists if you started with a nested list. Assigning \`working = flows\` does not even copy the outer list.

**Self-check:** Why not sort an input timeline before computing a running balance? The final total might remain the same, but the intermediate balances would no longer represent the original sequence.
`,
  ),
  reading(
    "two-dimensional-lists",
    "Summarize cash flows by account and month",
    `
Use a row per account and a column per month. In a nested list, \`rows[1][0]\` selects the second account and its first month.

${py(`
rows = [[100, -20, 30], [40, 70, -10]]
for account, monthly_flows in enumerate(rows, start=1):
    print(f"Account {account}: {sum(monthly_flows)}")

print("Combined first month:", sum(row[0] for row in rows))
`)}

The account totals are 110 and 100. The first month's combined total is 140. Summing a row and summing a column answer different questions. Decide how to handle rows with missing months before indexing into a common column.

**Avoid shared inner lists:** \`[[0] * 3] * 2\` repeats a reference to the same row. Editing one row would also edit the other. Use \`[[0] * 3 for _ in range(2)]\` to create independent rows.
`,
  ),
  "lab",
  lab(
    "balance-path",
    "Practice: build a running balance series",
    `
Apply each signed change to the opening balance and append the new balance to a new list. Do not sort or mutate the source list. Print the balance series and the lowest balance **after a change**, on separate lines.

${output("[110, 70, 100, 120]\n70")}

The exercise assumes at least one change. As an extension, decide what to print for an empty list so you do not call \`min\` on it.
`,
    "opening = 90\nchanges = [20, -40, 30, 20]\nbalances = []\n\n# Build the new series and report its minimum.\n",
    "[110, 70, 100, 120]\n70",
  ),
  "exercise",
];

export const files: ModulePlan = [
  "overview",
  reading(
    "files-and-formats",
    "Choose a persistent format for transaction data",
    `
Variables vanish when the program ends. A file persists beyond the run and can be reviewed or passed to another tool. Pick a format that distinguishes values, fields, and records.

- A text log is useful for sequential notes.
- CSV is useful for a table with named columns.
- JSON is useful for nested records or configuration.

### Work with paths and encodings

A path such as \`"transactions.csv"\` is relative to the process's current working directory, which might differ from the script's directory. In a desktop project, inspect \`Path.cwd()\` when a file cannot be found. Use an explicit text encoding, such as UTF-8, so accented names are consistently decoded.

When iterating through a file, Python reads one line at a time. A context manager \`with open(...) as handle:\` closes the handle when the block ends, even when an exception is raised. In the browser editor, files are temporary sandbox files, not files on the student's computer.

**Predict:** Why not save cents as a formatted string like \`"1,205.25"\` in a numeric export column? Separators and formatting can complicate parsing. Prefer a documented representation such as integer cents.
`,
  ),
  reading(
    "write-and-read",
    "Write, append, and read a text file",
    `
### Use the right mode

${py(`
with open("audit.log", "w", encoding="utf-8") as file:
    file.write("opened\\n")

with open("audit.log", "a", encoding="utf-8") as file:
    file.write("reconciled\\n")

with open("audit.log", "r", encoding="utf-8") as file:
    for line in file:
        print(line.rstrip("\\n"))
`)}

The output is two lines, \`opened\` and \`reconciled\`. Write mode creates the file or truncates it; append mode preserves existing text and adds to the end. Read mode does not alter the file and can fail if the path is missing. Use \`"x"\` when you want creation to fail rather than overwrite an existing file.

### Handle the failure you expected

If a file is optional, you can catch \`FileNotFoundError\` specifically and choose an explicit fallback. Do not silently treat every I/O error as an empty file; a permission failure or malformed encoding needs a different response.

**Self-check:** What would the read loop print if the second open used \`"w"\` instead of \`"a"\`? Only \`reconciled\`.
`,
  ),
  reading(
    "csv-schema",
    "Read a CSV schema and validate a row",
    `
Do not use \`split(",")\` to parse general CSV. A quoted memo can contain a comma. \`csv.DictReader\` understands quoting and lets the code refer to named columns.

${py(`
import csv
from io import StringIO

sample = 'id,memo,amount_cents\\nTX-01,"Lunch, client",1200\\n'
reader = csv.DictReader(StringIO(sample))
for line_number, row in enumerate(reader, start=2):
    try:
        amount = int(row["amount_cents"])
    except (TypeError, ValueError):
        print(f"Invalid amount at line {line_number}")
        continue
    print(row["id"], row["memo"], amount)
`)}

This prints \`TX-01 Lunch, client 1200\`. Before processing an unfamiliar file, confirm that the headers you depend on exist. A missing header is a schema problem; an invalid value in an existing column is a row problem. Report them separately.

**Try it:** Change the cents value to \`unknown\` and check which message prints. For a real file, open with \`newline=""\` and pass the handle directly to the CSV reader.
`,
  ),
  video(
    "csv-walkthrough",
    "Watch: read and write structured CSV rows",
    "https://www.youtube.com/watch?v=VRbkyEFCqZo",
    `The [Harvard CS50P short on reading and writing CSVs](https://cs50.harvard.edu/python/shorts/reading_and_writing_csvs/) demonstrates the library's reader and writer. The source page also offers captions and a transcript.

**Before watching:** Predict the four values in the row \`TX-0071,"Cleared, checked",1500,USD\`. The quote marks group the memo into one value. Pick a name for each column.

**After watching:** Explain how you would write a CSV report of rejected rows with the original ID, line number, and reason. Keep that report separate from the input so the original data is available for review.`,
  ),
  document(
    "sample-ledger",
    "Supporting dataset: a small signed ledger",
    `
The downloadable CSV contains fictitious transactions. Its columns are **id**, **memo**, and **amount_cents**. Amounts are signed integer cents; negative amounts are outflows. Leading zeros in identifiers are part of the identifier. One quoted memo contains a comma.

## Before you process it

1. Open it as text and identify the header row.
2. Check for missing IDs and for duplicate IDs separately.
3. Count the transactions, total credits, total debits, and calculate net cash flow.
4. Compare the output from a spreadsheet with your Python run. Keep integer cents in the comparison and format only for presentation.

**Check figures:** Five transactions; credits of 15,500 cents, debits totaling 5,350 cents in magnitude, net 10,150 cents.
`,
    "/course-materials/python-finance/sample-ledger.csv",
  ),
  "lab",
  lab(
    "read-and-report",
    "Practice: report valid and rejected CSV rows",
    `
Use \`csv.DictReader\` for the starter CSV. Convert each \`amount_cents\` value to an integer. If conversion fails, count one rejected row and continue. Treat negative amounts as outflows, not data errors. Print the sum of valid amounts and the rejected-row count, one per line.

${output("8250\n1")}

The memo on TX-02 is quoted and contains a comma. Make sure it does not shift the numeric column. As an extension, write a separate report to a sandbox file using \`csv.DictWriter\`, then read it back.
`,
    [
      "import csv",
      "from io import StringIO",
      "",
      "raw = '''id,memo,amount_cents",
      "TX-01,Deposit,10000",
      'TX-02,"Lunch, client",-1750',
      "TX-03,Missing,unknown",
      "'''",
      "",
      "# Read the CSV and print net valid cents and the error count.",
    ].join("\n"),
    "8250\n1",
  ),
  "exercise",
];
