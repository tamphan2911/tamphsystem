def build_window(root):
    import tkinter as tk
    from tkinter import ttk

    root.title("Savings calculator: layout demo")
    frame = ttk.Frame(root, padding=12)
    frame.grid(sticky="nsew")
    root.columnconfigure(0, weight=1)
    frame.columnconfigure(1, weight=1)

    ttk.Label(frame, text="Principal (currency units)").grid(row=0, column=0, sticky="w")
    principal_entry = ttk.Entry(frame)
    principal_entry.grid(row=0, column=1, sticky="ew")
    ttk.Label(frame, text="Annual rate (%)").grid(row=1, column=0, sticky="w")
    rate_entry = ttk.Entry(frame)
    rate_entry.grid(row=1, column=1, sticky="ew")

    result = tk.StringVar(master=root, value="No input shown yet")

    def show_input():
        result.set(f"Principal: {principal_entry.get()} | Rate: {rate_entry.get()}%")

    button = ttk.Button(frame, text="Show input", command=show_input)
    button.grid(row=2, column=1, sticky="w")
    ttk.Label(frame, textvariable=result).grid(row=3, column=0, columnspan=2, sticky="w")
    return (principal_entry, rate_entry), button, result


def main():
    import tkinter as tk

    root = tk.Tk()
    build_window(root)
    root.mainloop()


if __name__ == "__main__":
    main()
