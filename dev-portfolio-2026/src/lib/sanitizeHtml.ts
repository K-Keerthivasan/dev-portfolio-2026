/**
 * Strips the dangerous parts out of CMS rich-text HTML before it is injected.
 *
 * The `our-works` content column is written only by the authenticated admin
 * editor, so this is defence in depth rather than the primary control: it drops
 * executable and embedding elements, inline event handlers, and script-bearing
 * URLs, leaving the formatting markup the editor actually produces.
 */

const FORBIDDEN_ELEMENTS =
  /<\s*(script|style|iframe|object|embed|form|input|button|link|meta|base|svg|math)\b[\s\S]*?(?:<\s*\/\s*\1\s*>|$)/gi;

/** Self-closing or unclosed variants of the same tags. */
const FORBIDDEN_TAGS =
  /<\s*\/?\s*(script|style|iframe|object|embed|form|input|button|link|meta|base|svg|math)\b[^>]*>/gi;

/** on* handlers, quoted or bare. */
const EVENT_HANDLERS = /\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;

/** javascript: / data: / vbscript: in href or src. */
const DANGEROUS_URLS =
  /\s(href|src|xlink:href)\s*=\s*(?:"\s*(?:javascript|vbscript|data)\s*:[^"]*"|'\s*(?:javascript|vbscript|data)\s*:[^']*'|(?:javascript|vbscript|data)\s*:[^\s>]*)/gi;

export function sanitizeHtml(html: string): string {
  return html
    .replace(FORBIDDEN_ELEMENTS, "")
    .replace(FORBIDDEN_TAGS, "")
    .replace(EVENT_HANDLERS, "")
    .replace(DANGEROUS_URLS, "")
    .replace(/\ssrcdoc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
}
