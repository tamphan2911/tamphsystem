from savings_core import parse_inputs, project_balance


def on_calculate(read_fields, show_message):
    # Kiểm tra dữ liệu trước; nếu sai thì hiển thị lỗi và dừng lượt tính này.
    try:
        values = parse_inputs(*read_fields())
    except ValueError as error:
        show_message(f"Error: {error}")
        return
    # Dữ liệu hợp lệ: tính số dư và thay nội dung thông báo hiện tại.
    balance = project_balance(*values)
    show_message(f"Ending balance: {balance:.2f}")


def build_window(root):
    import tkinter as tk
    from tkinter import ttk

    root.title("Savings calculator")
    root.columnconfigure(0, weight=1)
    root.minsize(360, 220)
    frame = ttk.Frame(root, padding=12)
    frame.grid(sticky="nsew")
    frame.columnconfigure(1, weight=1)
    fields = []

    for row, label in enumerate(("Principal", "Annual rate (%)", "Years")):
        ttk.Label(frame, text=label).grid(row=row, column=0, padx=(0, 10), pady=4, sticky="w")
        entry = ttk.Entry(frame)
        entry.grid(row=row, column=1, pady=4, sticky="ew")
        fields.append(entry)

    def field_values():
        return tuple(entry.get() for entry in fields)

    status = tk.StringVar(master=root, value="Enter the three values, then select Calculate.")
    button = ttk.Button(frame, text="Calculate", command=lambda: on_calculate(field_values, status.set))
    button.grid(row=3, column=1, pady=6, sticky="ew")
    ttk.Label(frame, textvariable=status, wraplength=350).grid(row=4, column=0, columnspan=2, sticky="w")
    fields[0].focus_set()
    return fields, button, status


def main():
    import tkinter as tk

    root = tk.Tk()
    build_window(root)
    root.mainloop()


if __name__ == "__main__":
    main()
