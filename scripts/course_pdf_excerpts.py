"""Page-range helper for the course PDF generators."""

import pymupdf as pdf


def heading_y(page, title):
    matches = page.search_for(title)
    if len(matches) != 1:
        raise ValueError(f"Expected one heading on PDF page {page.number + 1}: {title}")
    return matches[0].y0


def append_excerpt(output, source, start, end, *, body_top):
    first, start_title = start
    last, end_title = end
    top = heading_y(source[first - 1], start_title) - 5
    bottom = heading_y(source[last - 1], end_title) - 5
    for index in range(first - 1, last):
        original = source[index]
        start_y = top if index == first - 1 else 0
        end_y = bottom if index == last - 1 else original.rect.height
        if index == last - 1 and first != last:
            has_body = any(
                body_top <= y0 < end_y
                for _, y0, _, _, content, _, kind in original.get_text("blocks")
                if kind == 0 and content.strip()
            )
            if not has_body:
                continue
        output.insert_pdf(source, from_page=index, to_page=index, links=False, annots=False)
        if start_y == 0 and end_y == original.rect.height:
            continue
        page = output[-1]
        above = pdf.Rect(0, 0, page.rect.width, start_y)
        below = pdf.Rect(0, end_y, page.rect.width, page.rect.height)
        for outside in (above, below):
            if not outside.is_empty:
                page.add_redact_annot(outside, fill=False, cross_out=False)
        page.apply_redactions(images=0, graphics=0)
        page.set_cropbox(
            pdf.Rect(0, max(0, start_y - 10), page.rect.width, min(page.rect.height, end_y + 10))
        )
