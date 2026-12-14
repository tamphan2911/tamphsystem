type ReadingBlock = { kind: "text" | "answer" | "directive"; content: string };

const directive =
  /^::(?:economics-lab [a-z-]+|research-mix|study-lab [a-z0-9-]+|reading-figure [a-z0-9-]+|model-clinic-lab [a-z-]+|mining-viz (?:histogram|scatter)|r-market-example [a-z-]+|vietnam-order-book|tax-mock-workspace|securities-market-lab (?:candles|trend|volatility|momentum|bond|valuation))$/;

export function readingBlocks(markdown: string | null | undefined) {
  const blocks: ReadingBlock[] = [];
  let buffer: string[] = [];
  let answer = false;
  let fence: string | undefined;
  const flush = (kind: "text" | "answer") => {
    const content = buffer.join("\n");
    if (content.trim()) blocks.push({ kind, content });
    buffer = [];
  };

  for (const line of markdown?.split(/\r?\n/) ?? []) {
    const fenced = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (
        fenced &&
        fenced[1]![0] === fence[0] &&
        fenced[1]!.length >= fence.length &&
        !fenced[2]!.trim()
      )
        fence = undefined;
    } else if (fenced) {
      fence = fenced[1];
    } else if (!answer && line === "::reading-answer") {
      flush("text");
      answer = true;
      continue;
    } else if (answer && line === "::end-reading-answer") {
      flush("answer");
      answer = false;
      continue;
    } else if (!answer && directive.test(line)) {
      flush("text");
      blocks.push({ kind: "directive", content: line });
      continue;
    }
    buffer.push(line);
  }

  if (answer) buffer.unshift("::reading-answer");
  flush("text");
  return blocks;
}
