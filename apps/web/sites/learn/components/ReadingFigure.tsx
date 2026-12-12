import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import type { ReadingFigure as Figure } from "@repo/db/prisma/learning-content/lesson-figures/model";
import { LearnPlot } from "./LearnPlot";
import { ReadingDag } from "./ReadingDag";

export function ReadingFigure({ data, lang }: { data: Figure; lang: 0 | 1 }) {
  const format = new Intl.NumberFormat(lang ? "vi-VN" : "en", {
    maximumFractionDigits: 4,
  }).format;
  return (
    <figure
      data-reading-figure={data.kind}
      className="min-w-0 rounded-lg border border-learn-border bg-learn-panel px-3 py-5 sm:px-6"
    >
      <figcaption className="text-[17px] font-semibold leading-snug">
        {data.title[lang]}
      </figcaption>
      {data.kind === "dag" && <ReadingDag panels={data.panels} lang={lang} />}
      {data.kind === "exchange" && (
        <div className="mt-4 grid grid-cols-2 gap-x-3">
          <strong className="border-b-2 border-learn-border pb-2 text-left text-sm">
            {data.left[lang]}
          </strong>
          <strong className="border-b-2 border-learn-border pb-2 text-right text-sm">
            {data.right[lang]}
          </strong>
          {data.markets.map(({ name, leftToRight, rightToLeft, payment }) => (
            <div
              key={name[0]}
              className="col-span-2 space-y-2 border-b border-learn-border py-3"
            >
              <h3 className="text-center text-sm font-semibold">
                {name[lang]}
              </h3>
              {(
                [
                  [leftToRight, true, ArrowRight],
                  [rightToLeft, false, ArrowLeft],
                ] as const
              ).map(([label, rightward, Icon]) => {
                const isPayment = payment === (rightward ? "right" : "left");
                return (
                  <div
                    key={label[0]}
                    className="grid grid-cols-[minmax(1rem,1fr)_auto_minmax(1rem,1fr)] items-center gap-2"
                  >
                    <span className="sr-only">
                      {lang ? "Từ " : "From "}
                      {rightward ? data.left[lang] : data.right[lang]}
                      {lang ? " đến " : " to "}
                      {rightward ? data.right[lang] : data.left[lang]}:{" "}
                      {label[lang]}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`border-t-2 ${isPayment ? "border-dashed border-learn-muted" : "border-learn-accent"}`}
                    />
                    <span
                      aria-hidden="true"
                      className="flex max-w-[10rem] items-center gap-2 text-center text-sm sm:max-w-none"
                    >
                      {!rightward && <Icon className="size-4 shrink-0" />}
                      {label[lang]}
                      {rightward && <Icon className="size-4 shrink-0" />}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`border-t-2 ${isPayment ? "border-dashed border-learn-muted" : "border-learn-accent"}`}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
      {data.kind === "plots" && (
        <div
          className={`mt-4 grid min-w-0 gap-6 ${data.panels.length > 1 ? "lg:grid-cols-2" : ""}`}
        >
          {data.panels.map(({ plot, label }, index) => (
            <div key={index} className="min-w-0">
              {label && (
                <h3 className="mb-2 text-[14px] font-semibold text-learn-text">
                  {label[lang]}
                </h3>
              )}
              <LearnPlot data={plot} lang={lang} format={format} />
            </div>
          ))}
        </div>
      )}
      {data.kind === "flow" && (
        <ol className="mt-4 flex min-w-0 flex-col gap-2 md:flex-row">
          {data.steps.map(({ label, body }, index) => (
            <li
              key={label[0]}
              className="flex min-w-0 flex-1 flex-col items-stretch gap-2 md:flex-row md:items-center"
            >
              {index !== 0 && (
                <>
                  <ArrowDown
                    aria-hidden="true"
                    className="mx-auto size-4 shrink-0 text-learn-accent md:hidden"
                  />
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden size-4 shrink-0 text-learn-accent md:block"
                  />
                </>
              )}
              <div className="h-full min-w-0 flex-1 rounded-md border border-learn-border bg-learn-raised px-3 py-3">
                <strong className="block text-[14px] leading-5 [overflow-wrap:anywhere]">
                  {label[lang]}
                </strong>
                <span className="mt-1 block text-[14px] leading-5 tabular-nums text-learn-muted [overflow-wrap:anywhere]">
                  {body[lang]}
                </span>
              </div>
            </li>
          ))}
        </ol>
      )}
      {data.kind === "branches" && (
        <div className="mx-auto mt-4 max-w-3xl">
          <div className="mx-auto max-w-sm border-b-2 border-learn-accent bg-learn-raised p-3 text-center">
            <strong className="text-[15px]">{data.source.label[lang]}</strong>
            <p className="mt-1 text-[14px] leading-5 text-learn-muted">
              {data.source.body[lang]}
            </p>
          </div>
          <div
            className="mx-auto hidden h-4 w-px bg-learn-border sm:block"
            aria-hidden="true"
          />
          <ul className="grid min-w-0 gap-3 sm:grid-cols-2">
            {data.branches.map(({ label, body }) => (
              <li
                key={label[0]}
                className="min-w-0 border-l-2 border-learn-accent bg-learn-raised px-3 py-3 sm:border-l-0 sm:border-t-2"
              >
                <strong className="text-[14px]">{label[lang]}</strong>
                <p className="mt-1 text-[14px] leading-6 text-learn-muted">
                  {body[lang]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
      {data.kind === "matrix" && (
        <table className="mt-4 w-full table-fixed text-left text-[13px] leading-5 sm:text-[14px] [&_th]:[overflow-wrap:anywhere] [&_td]:[overflow-wrap:anywhere]">
          <caption className="sr-only">{data.title[lang]}</caption>
          <thead className="border-y border-learn-border">
            <tr>
              <th scope="col" className="w-[39%] py-2 pr-2">
                {data.corner[lang]}
              </th>
              {data.columns.map((column, index) => (
                <th
                  scope="col"
                  key={column[0]}
                  className={`px-1 py-2 text-center ${data.highlightColumn === index ? "bg-learn-hover text-learn-accent" : ""}`}
                >
                  {column[lang]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-learn-border border-b border-learn-border">
            {data.rows.map(({ label, cells, tone }) => (
              <tr
                key={label[0]}
                className={
                  tone === "result" ? "bg-learn-raised font-semibold" : ""
                }
              >
                <th scope="row" className="py-2 pr-2">
                  {label[lang]}
                </th>
                {cells.map((cell, index) => (
                  <td
                    key={index}
                    className={`px-1 py-2 text-center tabular-nums ${data.highlightColumn === index ? "bg-learn-hover text-learn-accent" : ""}`}
                  >
                    {cell[lang]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="mt-4 max-w-4xl text-[14px] leading-6 text-learn-muted">
        {data.caption[lang]}
      </p>
    </figure>
  );
}
