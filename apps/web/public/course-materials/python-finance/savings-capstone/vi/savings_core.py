from decimal import Decimal, ROUND_HALF_UP

PRINCIPAL_LIMIT = Decimal("1000000000")
RATE_LIMIT = Decimal("100")
YEAR_LIMIT = 50
CENT = Decimal("0.01")


def parse_inputs(principal_text, rate_text, years_text):
    """Trả về (tiền gốc kiểu Decimal, lãi suất phần trăm kiểu Decimal, số năm kiểu int)."""
    # TODO: Bỏ khoảng trắng hai đầu. Kiểm tra định dạng và khoảng giá trị; báo ValueError nếu dữ liệu sai.
    raise NotImplementedError("Complete parse_inputs")


def project_balance(principal, rate_percent, years):
    """Trả về số dư kiểu Decimal. Chỉ làm tròn đến hai chữ số thập phân ở bước cuối."""
    # TODO: Tính số dư, sau đó làm tròn bằng quantize(CENT, rounding=ROUND_HALF_UP).
    raise NotImplementedError("Complete project_balance")
