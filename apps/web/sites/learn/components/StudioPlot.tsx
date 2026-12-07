import { useState } from "react";
import type { StudioVisual } from "@repo/db/prisma/learning-content/studios/visuals";
import { LearnPlot } from "./LearnPlot";

export function StudioPlot({
  data,
  active,
  lang,
  format,
}: {
  data: StudioVisual;
  active: number;
  lang: 0 | 1;
  format: (value: number) => string;
}) {
  const [focus, setFocus] = useState(false);
  return (
    <>
      {data.focus && (
        <label className="flex min-h-10 cursor-pointer flex-wrap items-center gap-x-2 text-[14px] leading-5">
          <input
            type="checkbox"
            checked={focus}
            onChange={(event) => setFocus(event.target.checked)}
            className="size-4 accent-learn-accent"
          />
          {data.focus.label[lang]}
        </label>
      )}
      <LearnPlot
        data={data}
        active={active}
        lang={lang}
        format={format}
        focus={focus ? data.focus?.domain : undefined}
      />
    </>
  );
}
