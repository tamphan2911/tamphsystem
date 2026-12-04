import type { InputHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { learnAuthStyles } from "@/sites/learn/lib/authStyles";
import { researchAuthLabelClass } from "@/sites/research/lib/authStyles";

const styles = {
  research: {
    label: researchAuthLabelClass,
    shell: "research-auth-input-shell",
    input: undefined,
    icon: undefined,
  },
  learn: {
    label: "block",
    shell: learnAuthStyles.field,
    input: learnAuthStyles.input,
    icon: learnAuthStyles.fieldIcon,
  },
  default: {
    label: "block text-sm font-semibold text-slate-700 dark:text-slate-200",
    shell: undefined,
    input:
      "h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-slate-900",
    icon: undefined,
  },
};

export function AuthFormField({
  site,
  label,
  icon: Icon,
  ...inputProps
}: InputHTMLAttributes<HTMLInputElement> & {
  site: keyof typeof styles;
  label: string;
  icon: LucideIcon;
}) {
  const style = styles[site];
  const input = <input {...inputProps} className={style.input} />;

  return (
    <label className={style.label}>
      <span className="sr-only">{label}</span>
      {style.shell ? (
        <span className={style.shell}>
          {input}
          <Icon aria-hidden="true" className={style.icon} />
        </span>
      ) : (
        input
      )}
    </label>
  );
}
