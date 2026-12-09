from savings_core import parse_inputs, project_balance


def on_calculate(read_fields, show_message):
    """Connect three raw field values to a display message without importing Tkinter."""
    # TODO: Call read_fields() once. Parse and calculate, then call show_message(text).
    # On ValueError, show "Error: " followed by a useful message instead.
    raise NotImplementedError("Complete on_calculate")


def main():
    import tkinter as tk
    from tkinter import ttk

    root = tk.Tk()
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

    status = tk.StringVar(value="Enter the three values, then select Calculate.")
    button = ttk.Button(frame, text="Calculate", command=lambda: on_calculate(field_values, status.set))
    button.grid(row=3, column=1, pady=6, sticky="ew")
    ttk.Label(frame, textvariable=status, wraplength=350).grid(row=4, column=0, columnspan=2, sticky="w")
    fields[0].focus_set()
    root.mainloop()


if __name__ == "__main__":
    main()
