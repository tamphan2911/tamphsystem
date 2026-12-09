export const studioSolutions = {
  "ledger-signed-balances": {
    code: `def balances(opening, changes):
    path = [opening]
    for change in changes:
        path.append(path[-1] + change)
    return path


for changes in ([100, -70], [-70, 100]):
    path = balances(55, changes)
    print(path[-1], min(path))`,
    output: "85 55\n85 -15",
  },
  "ledger-integer-money": {
    code: `def usd(cents):
    sign = "-" if cents < 0 else ""
    dollars, remainder = divmod(abs(cents), 100)
    return f"{sign}{dollars}.{remainder:02d}"


for dollars, extra_cents, fee in [(5, 2, 7), (0, 3, 7)]:
    gross = dollars * 100 + extra_cents
    net = gross - fee
    print(gross, net, usd(net))`,
    output: "502 495 4.95\n3 -4 -0.04",
  },
  "ledger-overdraft-boundary": {
    code: `balances = []
for withdrawal in (69, 70, 71):
    balance = 70 - withdrawal
    balances.append(balance - 4 if balance < 0 else balance)

assert balances == [1, 0, -5]
print(balances)`,
    output: "[1, 0, -5]",
  },
  "ledger-interest-function": {
    code: `def interest(principal, annual_percent, months):
    return principal * (annual_percent / 100) * (months / 12)


for principal, rate, months in [(15000, 9, 2), (15000, 9, 0), (1000, 5, 1)]:
    earned = interest(principal, rate, months)
    maturity = principal + earned
    print(f"{earned:.4f}", f"{maturity:.4f}")`,
    output: "225.0000 15225.0000\n0.0000 15000.0000\n4.1667 1004.1667",
  },
  "ledger-reference-format": {
    code: `for branch, width, serial in [(34, 4, 9), (12345, 4, 90000)]:
    branch_text = str(branch).zfill(width)
    reference = branch_text + "-" + str(serial).zfill(5)
    print(reference, len(reference))
    if len(branch_text) > width:
        print("Too wide:", branch_text)`,
    output: "0034-00009 10\n12345-90000 11\nToo wide: 12345",
  },
  "ledger-quote-label": {
    code: `def quote_bp(benchmark, spread, discount):
    return benchmark + spread - discount


before = quote_bp(360, 75, 25)
after = quote_bp(360, 75, 115)
change = after - before
print(f"{before / 100:.2f}%", f"{after / 100:.2f}%")
print(change, f"{change / 100:.2f}")`,
    output: "4.10% 3.20%\n-90 -0.90",
  },
  "ledger-minimum-cash": {
    code: `for opening, flows in [(60, [-75, 100]), (60, [100, -75]), (25, [10, 30])]:
    path = [opening]
    for flow in flows:
        path.append(path[-1] + flow)
    print(path, max(0, -min(path)))`,
    output: "[60, -15, 85] 15\n[60, 160, 85] 0\n[25, 35, 65] 0",
  },
  "ledger-csv-reconcile": {
    code: `def differences(imported, statement):
    receipt_gap = imported[0] - statement[0]
    payment_gap = imported[1] - statement[1]
    return receipt_gap, payment_gap, receipt_gap - payment_gap


statement = (200, 110)
for imported in [(200, 110), (210, 120)]:
    print(differences(imported, statement))`,
    output: "(0, 0, 0)\n(10, 10, 0)",
  },
  "ledger-gui-validation": {
    code: `def check_withdrawal(balance, amount, limit):
    accepted = 0 < amount <= min(balance, limit)
    return accepted, balance - amount if accepted else balance


for amount in (30, 0, -10):
    print(check_withdrawal(30, amount, 50))

assert check_withdrawal(30, -10, 50) == (False, 30)`,
    output: "(True, 0)\n(False, 30)\n(False, 30)",
  },
};
