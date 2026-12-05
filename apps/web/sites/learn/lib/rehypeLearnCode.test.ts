import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Markdown from "react-markdown";
import { rehypeLearnCode } from "./rehypeLearnCode";

for (const [language, source] of [
  ["python", 'if balance < 100:\n    print("Số dư & phí")\n\n'],
  ["r", 'if (balance < 100) {\n\tprint("Số dư & phí")\n}\n'],
]) {
  test(`highlights ${language} while preserving the exact copyable text`, () => {
    const markdown = "```" + language + "\n" + source + "```\n";
    const html = renderToStaticMarkup(
      createElement(Markdown, {
        children: markdown,
        skipHtml: true,
        rehypePlugins: [rehypeLearnCode],
      }),
    );
    for (const token of ["keyword", "number", "string"]) {
      assert(html.includes(`class="token ${token}"`));
    }
    const block = html.match(/<code[^>]*>([\s\S]*?)<\/code>/)?.[1];
    assert.equal(
      block
        ?.replace(/<\/?span[^>]*>/g, "")
        .replaceAll("&quot;", '"')
        .replaceAll("&lt;", "<")
        .replaceAll("&amp;", "&"),
      source,
    );
  });
}

test("leaves console output and inline code unchanged", () => {
  const html = renderToStaticMarkup(
    createElement(Markdown, {
      children: "Use `print`.\n\n```text\nif\n```",
      rehypePlugins: [rehypeLearnCode],
    }),
  );
  assert(!html.includes("token"));
  assert(html.includes("<code>print</code>"));
  assert(html.includes('<code class="language-text">if\n</code>'));
});
