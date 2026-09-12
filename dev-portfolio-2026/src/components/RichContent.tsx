import type { ReactNode } from "react";

/**
 * Minimal markdown renderer for CMS project bodies.
 *
 * Supports the subset the editor actually writes: ##/### headings, unordered
 * lists, pipe tables, paragraphs, and inline bold / italic / code / links.
 * Deliberately dependency-free — no raw HTML is ever injected.
 */

const INLINE = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text
    .split(INLINE)
    .filter((part) => part !== "")
    .map((part, index) => {
      const key = `${keyPrefix}-${index}`;

      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={key} className="font-semibold text-[var(--text)]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code
            key={key}
            className="rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[0.85em] text-[var(--accent)]"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      if (part.startsWith("*") && part.endsWith("*")) {
        return (
          <em key={key} className="italic">
            {part.slice(1, -1)}
          </em>
        );
      }
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
      if (link) {
        return (
          <a
            key={key}
            href={link[2]}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--accent)] underline decoration-dotted underline-offset-4 transition hover:text-[var(--text)]"
          >
            {link[1]}
          </a>
        );
      }
      return <span key={key}>{part}</span>;
    });
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

const isDividerRow = (line: string) => /^\|[\s|:-]+\|$/.test(line.trim());

export default function RichContent({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];

  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (trimmed === "") {
      index += 1;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${index}`}
          className="mt-10 text-lg font-semibold text-[var(--text)]"
        >
          {renderInline(trimmed.slice(4), `h3-${index}`)}
        </h3>
      );
      index += 1;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${index}`}
          className="mt-12 border-b border-[var(--border)] pb-3 text-2xl font-semibold text-[var(--text)] first:mt-0"
        >
          {renderInline(trimmed.slice(3), `h2-${index}`)}
        </h2>
      );
      index += 1;
      continue;
    }

    // Pipe table: header row, divider row, then body rows.
    if (trimmed.startsWith("|") && isDividerRow(lines[index + 1] ?? "")) {
      const header = splitTableRow(trimmed);
      const rows: string[][] = [];
      let cursor = index + 2;
      while (cursor < lines.length && lines[cursor].trim().startsWith("|")) {
        rows.push(splitTableRow(lines[cursor]));
        cursor += 1;
      }
      blocks.push(
        <div
          key={`table-${index}`}
          className="mt-6 overflow-x-auto rounded-2xl border border-[var(--border)]"
        >
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[var(--bg)]">
                {header.map((cell, cellIndex) => (
                  <th
                    key={cellIndex}
                    className="border-b border-[var(--border)] px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent)]"
                  >
                    {renderInline(cell, `th-${index}-${cellIndex}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="align-top">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="border-b border-[var(--border)] px-4 py-3 text-[var(--muted)] last:border-r-0"
                    >
                      {renderInline(cell, `td-${index}-${rowIndex}-${cellIndex}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      index = cursor;
      continue;
    }

    if (trimmed.startsWith("- ")) {
      const items: string[] = [];
      let cursor = index;
      while (cursor < lines.length && lines[cursor].trim().startsWith("- ")) {
        items.push(lines[cursor].trim().slice(2));
        cursor += 1;
      }
      blocks.push(
        <ul key={`ul-${index}`} className="mt-5 space-y-3">
          {items.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="relative pl-6 text-sm leading-relaxed text-[var(--muted)] before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--accent)]"
            >
              {renderInline(item, `li-${index}-${itemIndex}`)}
            </li>
          ))}
        </ul>
      );
      index = cursor;
      continue;
    }

    // Paragraph: consume until a blank line or the start of another block.
    const paragraph: string[] = [];
    let cursor = index;
    while (cursor < lines.length) {
      const current = lines[cursor].trim();
      if (
        current === "" ||
        current.startsWith("## ") ||
        current.startsWith("### ") ||
        current.startsWith("- ") ||
        current.startsWith("|")
      ) {
        break;
      }
      paragraph.push(current);
      cursor += 1;
    }
    blocks.push(
      <p
        key={`p-${index}`}
        className="mt-5 text-sm leading-relaxed text-[var(--muted)]"
      >
        {renderInline(paragraph.join(" "), `p-${index}`)}
      </p>
    );
    index = cursor;
  }

  return <div className="max-w-none">{blocks}</div>;
}
