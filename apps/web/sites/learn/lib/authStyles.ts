export const learnAuthStyles = {
  page: "grid flex-1 place-items-center px-4 py-8 sm:py-12",
  card: "w-full rounded-lg border border-learn-border bg-learn-panel shadow-[var(--learn-shadow)]",
  header: "border-b border-learn-border px-5 py-6 text-center sm:px-8",
  title: "text-2xl font-light text-learn-text",
  icon: "inline-flex h-6 w-6 flex-none items-center justify-center text-learn-accent",
  form: "space-y-4 px-5 py-6 [&_.turnstile-status-text]:text-learn-muted sm:px-8",
  field: "relative block text-learn-muted focus-within:text-learn-accent",
  input: "learn-input h-12 w-full rounded-lg py-2 pl-3 pr-10 text-[16px]",
  fieldIcon:
    "pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2",
  primary:
    "learn-action learn-primary inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60",
  footer:
    "border-t border-learn-border px-5 py-4 text-center text-sm text-learn-muted sm:px-8",
  link: "learn-action text-learn-accent underline-offset-4 hover:underline",
  muted: "text-sm leading-6 text-learn-muted",
};
