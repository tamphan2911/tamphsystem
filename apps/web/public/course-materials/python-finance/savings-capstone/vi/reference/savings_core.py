import re
from decimal import Decimal, ROUND_HALF_UP, localcontext

PRINCIPAL_LIMIT = Decimal("1000000000")
RATE_LIMIT = Decimal("100")
YEAR_LIMIT = 50
CENT = Decimal("0.01")

FIELDS = (
    ("Principal", r"[0-9]+(?:\.[0-9]{1,2})?", PRINCIPAL_LIMIT),
    ("Annual rate", r"[0-9]+(?:\.[0-9]{1,4})?", RATE_LIMIT),
    ("Years", r"[0-9]+", YEAR_LIMIT),
)


def parse_inputs(principal_text, rate_text, years_text):
    values = []
    for raw, (label, pattern, maximum) in zip(
        (principal_text, rate_text, years_text), FIELDS
    ):
        text = raw.strip()
        if not re.fullmatch(pattern, text):
            raise ValueError(f"{label} must be entered as a plain nonnegative number.")
        value = Decimal(text)
        if value > maximum:
            raise ValueError(f"{label} must not exceed {maximum}.")
        values.append(value)
    principal, rate, years = values
    return principal, rate, int(years)


def project_balance(principal, rate_percent, years):
    with localcontext() as context:
        # Theo giới hạn đề bài, tiền gốc có tối đa 12 chữ số và
        # hệ số tăng mỗi năm có tối đa 7 chữ số, lũy thừa không quá 50.
        context.prec = 400
        factor = 1 + rate_percent / 100
        unrounded = principal * factor ** years
        return unrounded.quantize(CENT, rounding=ROUND_HALF_UP)
