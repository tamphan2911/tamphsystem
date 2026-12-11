import type { MlTeachingKey } from "./ml-teaching";

type CoreCode = {
  functions: string;
  worked: string;
  workedOutput: string;
  inputs: string;
  practice: string;
  expected: string;
};

export const mlCoreNotebookCode = {
  learning: {
    functions: `def split_at_freeze(rows, freeze):
    training, pending, future = [], [], []
    for case, scored, outcome in rows:
        if scored > freeze:
            future.append(case)
        elif outcome > freeze:
            pending.append(case)
        else:
            training.append(case)
    return training, pending, future`,
    worked: `rows = [("A", 8, 14), ("B", 12, 20), ("C", 18, 23),
        ("D", 21, 27), ("E", 24, 30)]
print(split_at_freeze(rows, 20))`,
    workedOutput: "(['A', 'B'], ['C'], ['D', 'E'])",
    inputs: `later = [("J", 28, 44), ("K", 32, 46), ("L", 44, 45), ("M", 46, 61)]
freeze = 45`,
    practice: `training, pending, future = split_at_freeze(later, freeze)
assert "L" in training and "K" in pending
print((training, pending, future))
print(max(outcome for _, scored, outcome in later if scored > freeze))`,
    expected: "(['J', 'L'], ['K'], ['M'])\n61",
  },
  linear: {
    functions: `from statistics import mean


def fit_line(pairs):
    x_mean = mean(x for x, _ in pairs)
    y_mean = mean(y for _, y in pairs)
    denominator = sum((x - x_mean) ** 2 for x, _ in pairs)
    if denominator == 0:
        raise ValueError("The input must vary to fit a slope")
    slope = sum((x - x_mean) * (y - y_mean) for x, y in pairs) / denominator
    return y_mean - slope * x_mean, slope`,
    worked: `training = [(1, 3), (2, 4), (3, 7)]
intercept, slope = fit_line(training)
residuals = [actual - (intercept + slope * x) for x, actual in training]
print(round(intercept, 4), slope)
print([round(value, 4) for value in residuals], round(mean(r ** 2 for r in residuals), 4))`,
    workedOutput: "0.6667 2.0\n[0.3333, -0.6667, 0.3333] 0.2222",
    inputs: "training = [(1, 2), (2, 4), (3, 6)]\nfuture = [(4, 7), (5, 8)]",
    practice: `intercept, slope = fit_line(training)
constant = mean(y for _, y in training)
line = [intercept + slope * x for x, _ in future]
baseline = [constant for _ in future]
actuals = [y for _, y in future]
line_mae = mean(abs(y - p) for y, p in zip(actuals, line))
baseline_mae = mean(abs(y - p) for y, p in zip(actuals, baseline))
assert line_mae < baseline_mae
print(line, baseline)
print(line_mae, baseline_mae)`,
    expected: "[8.0, 10.0] [4, 4]\n1.5 3.5",
  },
  logistic: {
    functions: `def review_report(rows, threshold, capacity):
    alerts = sum(p >= threshold for p, _ in rows)
    hits = sum(p >= threshold and observed == 1 for p, observed in rows)
    misses = sum(p < threshold and observed == 1 for p, observed in rows)
    precision = hits / alerts if alerts else None
    return alerts, hits, misses, precision, alerts <= capacity`,
    worked: `validation = [(0.90, 1), (0.70, 0), (0.55, 1), (0.20, 0)]
for threshold in (0.70, 0.55):
    print(review_report(validation, threshold, 2))`,
    workedOutput: "(2, 1, 1, 0.5, True)\n(3, 2, 0, 0.6666666666666666, False)",
    inputs:
      "validation = [(0.82, 1), (0.60, 0), (0.60, 1), (0.30, 0), (0.10, 1)]\nthresholds = (0.60, 0.70, 0.95)\ncapacity = 2",
    practice: `for threshold in thresholds:
    print(review_report(validation, threshold, capacity))
assert review_report(validation, 0.95, capacity)[3] is None`,
    expected:
      "(3, 2, 1, 0.6666666666666666, False)\n(1, 1, 2, 1.0, True)\n(0, 0, 3, None, True)",
  },
  neighbors: {
    functions: `def rank(rows, target, scale):
    balance, days = target
    ranked = []
    for case, x, y, label in rows:
        distance = ((x - balance) / scale[0]) ** 2 + ((y - days) / scale[1]) ** 2
        ranked.append((case, distance, label))
    return sorted(ranked, key=lambda row: (row[1], row[0]))


def show(ranked):
    return [(case, round(distance, 2)) for case, distance, _ in ranked]`,
    worked: `training = [("A", 1100, 2, 1), ("B", 1010, 6, 0), ("C", 900, 3, 1)]
target = (1000, 2)
for scale in ((1, 1), (100, 1)):
    print(show(rank(training, target, scale)))`,
    workedOutput:
      "[('B', 116.0), ('A', 10000.0), ('C', 10001.0)]\n[('A', 1.0), ('C', 2.0), ('B', 16.01)]",
    inputs:
      'training = [("A", 1200, 2, 1), ("B", 1030, 6, 0), ("C", 1000, 5, 0)]\ntarget = (1000, 2)\nscales = ((1, 1), (100, 1))',
    practice: `raw, scaled = (rank(training, target, scale) for scale in scales)
print(show(raw))
print(show(scaled))
votes = [label for _, _, label in scaled[:3]]
assert len(votes) == 3
print(votes[0], int(sum(votes) >= 2))`,
    expected:
      "[('C', 9.0), ('B', 916.0), ('A', 40000.0)]\n[('A', 4.0), ('C', 9.0), ('B', 16.09)]\n1 0",
  },
  bayes: {
    functions: `from fractions import Fraction
from math import prod


def score_rows(counts, y_present):
    total = sum(n for n, _, _ in counts)
    rows = []
    for n, x_count, y_count in counts:
        y_matches = y_count if y_present else n - y_count
        factors = (Fraction(n, total), Fraction(x_count + 1, n + 2),
                   Fraction(y_matches + 1, n + 2))
        rows.append((factors, prod(factors)))
    return rows


def show(rows):
    for label, (factors, score) in enumerate(rows):
        print(label, " * ".join(str(f) for f in factors), "=", score)`,
    worked: `rows = score_rows([(4, 1, 0), (2, 2, 1)], y_present=False)
show(rows)
print(rows[1][1] / sum(score for _, score in rows))`,
    workedOutput: "0 2/3 * 1/3 * 5/6 = 5/27\n1 1/3 * 3/4 * 1/2 = 1/8\n27/67",
    inputs: "counts = [(6, 1, 2), (4, 3, 4)]\ny_cases = (False, True)",
    practice: `absent, present = (score_rows(counts, y_present) for y_present in y_cases)
show(absent)
show(present)
without_y = [prod(factors[:2]) for factors, _ in absent]
assert absent[0][1] > absent[1][1] and without_y[1] > without_y[0]
print(*(round(float(score), 5) for score in without_y))`,
    expected:
      "0 3/5 * 1/4 * 5/8 = 3/32\n1 2/5 * 2/3 * 1/6 = 2/45\n0 3/5 * 1/4 * 3/8 = 9/160\n1 2/5 * 2/3 * 5/6 = 2/9\n0.15 0.26667",
  },
  svm: {
    functions: `def assess(case, score, observed):
    predicted = 1 if score > 0 else -1
    margin = observed * score
    loss = max(0, 1 - margin)
    return case, predicted, round(margin, 2), round(loss, 2), predicted == observed`,
    worked: `rows = [("A", 2, 1), ("B", -0.4, -1), ("C", 0.8, -1), ("D", -1, -1)]
for row in rows:
    print(*assess(*row))`,
    workedOutput:
      "A 1 2 0 True\nB -1 0.4 0.6 True\nC 1 -0.8 1.8 False\nD -1 1 0 True",
    inputs:
      'rows = [("A", 1.5, 1), ("B", 0.8, 1), ("C", -0.1, 1), ("D", -2, -1), ("E", 0, -1)]',
    practice: `results = [assess(*row) for row in rows]
for case, predicted, margin, loss, _ in results:
    print(case, predicted, margin, loss)
paid_when_right = [case for case, _, _, loss, correct in results if correct and loss > 0]
assert paid_when_right == ["B", "E"]
print(paid_when_right)`,
    expected:
      "A 1 1.5 0\nB 1 0.8 0.2\nC -1 -0.1 1.1\nD -1 2 0\nE -1 0 1\n['B', 'E']",
  },
  trees: {
    functions: `def gini(counts):
    return 1 - sum((n / sum(counts)) ** 2 for n in counts)


def split_report(parent, left, right, minimum):
    assert tuple(a + b for a, b in zip(left, right)) == parent
    total = sum(parent)
    weighted = (sum(left) * gini(left) + sum(right) * gini(right)) / total
    return round(weighted, 4), round(gini(parent) - weighted, 4), min(sum(left), sum(right)) >= minimum`,
    worked: `parent = (6, 4)
print(round(gini(parent), 2))
for left, right in (((3, 0), (3, 4)), ((5, 1), (1, 3))):
    print(split_report(parent, left, right, 3))`,
    workedOutput: "0.48\n(0.3429, 0.1371, True)\n(0.3167, 0.1633, True)",
    inputs:
      'parent = (6, 4)\nsplits = {"X": ((2, 0), (4, 4)), "Y": ((3, 1), (3, 3))}\nminimum = 3',
    practice: `print(round(gini(parent), 2))
results = {name: split_report(parent, left, right, minimum)
           for name, (left, right) in splits.items()}
for name, result in results.items():
    print(name, *result)
assert results["X"][0] < results["Y"][0]
assert not results["X"][2] and results["Y"][2]`,
    expected: "0.48\nX 0.4 0.08 False\nY 0.45 0.03 True",
  },
  ensembles: {
    functions: `def oob_report(labels, eligible_votes):
    predictions = [int(sum(votes) * 2 > len(votes)) if votes else None
                   for votes in eligible_votes]
    covered = [(label, prediction) for label, prediction in zip(labels, predictions)
               if prediction is not None]
    error = sum(y != p for y, p in covered) / len(covered) if covered else None
    return predictions, len(covered), error`,
    worked: `labels = [0, 1, 1, 0]
votes = [[0], [0, 1], [1], []]
print(oob_report(labels, votes))`,
    workedOutput: "([0, 0, 1, None], 3, 0.3333333333333333)",
    inputs:
      "labels = [0, 1, 0, 1]\ninitial = [[1], [1, 1], [], [1, 0]]\nwith_extra = [[1], [1, 1], [0], [1, 0, 1]]",
    practice: `before = oob_report(labels, initial)
after = oob_report(labels, with_extra)
empty = oob_report(labels, [[], [], [], []])
assert before[1] == 3 and after[1] == 4 and empty[2] is None
print(before)
print(after)
print(empty)`,
    expected:
      "([1, 1, None, 0], 3, 0.6666666666666666)\n([1, 1, 0, 1], 4, 0.25)\n([None, None, None, None], 0, None)",
  },
} satisfies Record<MlTeachingKey, CoreCode>;
