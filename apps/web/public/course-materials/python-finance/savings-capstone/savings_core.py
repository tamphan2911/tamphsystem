from decimal import Decimal, ROUND_HALF_UP

PRINCIPAL_LIMIT = Decimal("1000000000")
RATE_LIMIT = Decimal("100")
YEAR_LIMIT = 50
CENT = Decimal("0.01")


def parse_inputs(principal_text, rate_text, years_text):
    """Return (Decimal principal, Decimal rate in percent, int years)."""
    # TODO: Trim each field. Validate format and range; raise ValueError on an invalid field.
    raise NotImplementedError("Complete parse_inputs")


def project_balance(principal, rate_percent, years):
    """Return the projected balance as a Decimal, rounded to cents at the end."""
    # TODO: Calculate the balance, then use quantize(CENT, rounding=ROUND_HALF_UP).
    raise NotImplementedError("Complete project_balance")
