"use client";

import { useState } from "react";
import type { StudioLabData } from "@repo/db/prisma/learning-content/studios/model";
import { StudioPlot } from "./StudioPlot";

function CaseTable({
  data,
  lang,
  format,
}: {
  data: StudioLabData;
  lang: 0 | 1;
  format: (value: number) => string;
}) {
  const [reference] = data.scenarios;
  if (!reference) return null;
  const fields = reference.inputs.map(([label]) => label);
  const different = fields.map(
    (_, i) => reference.inputs[i]?.[1] !== data.scenarios[1]?.inputs[i]?.[1],
  );
  return (
    <>
      <h3 className="text-[17px] font-semibold">
        {lang ? "So sánh các trường hợp" : "Compare the cases"}
      </h3>
      <p className="mt-2 text-[14px] leading-6 text-learn-muted">
        {data.rule[lang]}
      </p>
      <table className="mt-4 w-full table-fixed text-left text-[13px] leading-5 sm:text-[14px] [&_th]:[overflow-wrap:anywhere] [&_td]:[overflow-wrap:anywhere]">
        <caption className="sr-only">
          {lang
            ? "Đầu vào và kết quả chính xác theo trường hợp"
            : "Exact inputs and result for each case"}
        </caption>
        <thead className="border-b border-learn-border">
          <tr>
            <th
              scope="col"
              className="w-[34%] px-1 py-2 text-learn-muted sm:px-2"
            >
              {lang ? "Đại lượng" : "Measure"}
            </th>
            {data.scenarios.map(({ label }) => (
              <th
                key={label[0]}
                scope="col"
                className="px-1 py-2 text-right align-bottom sm:px-2"
              >
                {label[lang]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-learn-border">
          {fields.map((field, index) => (
            <tr key={field[0]}>
              <th
                scope="row"
                className="px-1 py-2.5 font-medium text-learn-muted sm:px-2"
              >
                {field[lang]}
              </th>
              {data.scenarios.map(({ label, inputs }, column) => (
                <td
                  key={label[0]}
                  className={`px-1 py-2.5 text-right tabular-nums sm:px-2 ${column === 1 && different[index] ? "bg-learn-hover font-semibold text-learn-accent" : ""}`}
                >
                  {column === 1 && different[index] && (
                    <span className="sr-only">
                      {lang ? "Đầu vào đã đổi: " : "Changed input: "}
                    </span>
                  )}
                  {format(inputs[index]![1])}
                </td>
              ))}
            </tr>
          ))}
          <tr className="bg-learn-raised font-semibold">
            <th scope="row" className="px-1 py-2.5 sm:px-2">
              {data.metric[lang]}
            </th>
            {data.scenarios.map(({ label, value }) => (
              <td
                key={label[0]}
                className="px-1 py-2.5 text-right tabular-nums sm:px-2"
              >
                {format(value)}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </>
  );
}

export function StudioLab({ data, vi }: { data: StudioLabData; vi: boolean }) {
  const [active, setActive] = useState(0);
  const lang = vi ? 1 : 0;
  const format = new Intl.NumberFormat(vi ? "vi-VN" : "en", {
    maximumFractionDigits: 4,
    useGrouping: false,
  }).format;
  const selected = data.scenarios[active]!;
  const visual = data.visual;
  const panel =
    "min-w-0 rounded-lg border border-learn-border bg-learn-panel px-3 py-5 sm:px-6";

  if (!visual)
    return (
      <section className={panel} data-study-visual="comparison">
        <CaseTable data={data} lang={lang} format={format} />
      </section>
    );

  return (
    <figure className={`${panel} space-y-4`} data-study-visual={visual.kind}>
      <figcaption>
        <strong className="text-[17px]">{visual.title[lang]}</strong>
        <p className="mt-1 text-[14px] leading-6 text-learn-muted">
          {visual.purpose[lang]}
        </p>
      </figcaption>
      <fieldset className="flex min-w-0 flex-wrap gap-2">
        <legend className="sr-only">
          {vi ? "Chọn trường hợp" : "Choose a case"}
        </legend>
        {data.scenarios.map(({ label }, index) => (
          <button
            key={label[0]}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className="learn-action min-h-10 max-w-full break-words rounded-md border border-learn-border px-3 py-2 text-left text-[14px] leading-5 hover:bg-learn-hover aria-pressed:border-learn-accent aria-pressed:bg-learn-hover aria-pressed:text-learn-accent"
          >
            {label[lang]}
          </button>
        ))}
      </fieldset>
      <dl
        aria-live="polite"
        className="grid grid-cols-2 gap-3 border-y border-learn-border py-3 sm:grid-cols-4"
      >
        {[...selected.inputs, [data.metric, selected.value] as const].map(
          ([label, value], index) => (
            <div key={label[0]} className="min-w-0">
              <dt className="text-[13px] leading-5 text-learn-muted">
                {label[lang]}
              </dt>
              <dd
                className={`mt-1 break-words text-[16px] font-semibold tabular-nums ${index === 3 ? "text-learn-accent" : ""}`}
              >
                {format(value)}
              </dd>
            </div>
          ),
        )}
      </dl>
      <StudioPlot data={visual} active={active} lang={lang} format={format} />
    </figure>
  );
}
