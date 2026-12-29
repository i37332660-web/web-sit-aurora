import purify from "dompurify";
import { marked as g$1 } from "marked";
import { proxiedImage } from "./cdn";

export function renderMarkdown(md) {
  if (md === "") return "";
  const html = g$1.parse(md, { async: false });
  return proxyMarkdownImages(purify.sanitize(html));
}

export function proxyMarkdownImages(html) {
  if (typeof DOMParser === "undefined" || !html.includes("<img")) return html;
  const doc = new DOMParser().parseFromString(html, "text/html");
  for (const img of doc.body.querySelectorAll("img")) {
    const src = img.getAttribute("src");
    if (src !== null && src !== "") img.setAttribute("src", proxiedImage(src));
  }
  return doc.body.innerHTML;
}
