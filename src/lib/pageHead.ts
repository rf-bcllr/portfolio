/**
 * Per-page head tags for a single-page app. Search and link-preview crawlers that render the page
 * read these after load, so every public view gets its own title, description, canonical and schema.
 */
export const SITE = "https://rfbcllr.site";
export const AUTHOR = { "@type": "Person", name: "Rafael Bacellar", url: `${SITE}/` } as const;

type Head = { title: string; description: string; path: string; jsonLd?: Record<string, unknown> };

const set = (selector: string, attr: "name" | "property" | "rel", key: string, valueAttr: "content" | "href", value: string) => {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = document.createElement(attr === "rel" ? "link" : "meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute(valueAttr, value);
};

export function setPageHead({ title, description, path, jsonLd }: Head) {
  const url = `${SITE}${path}`;
  document.title = title;
  set('meta[name="description"]', "name", "description", "content", description);
  set('link[rel="canonical"]', "rel", "canonical", "href", url);
  set('meta[property="og:url"]', "property", "og:url", "content", url);
  set('meta[property="og:title"]', "property", "og:title", "content", title);
  set('meta[property="og:description"]', "property", "og:description", "content", description);
  set('meta[name="twitter:title"]', "name", "twitter:title", "content", title);
  set('meta[name="twitter:description"]', "name", "twitter:description", "content", description);
  let script = document.getElementById("page-jsonld");
  if (!jsonLd) { script?.remove(); return; }
  if (!script) {
    script = document.createElement("script");
    script.id = "page-jsonld";
    script.setAttribute("type", "application/ld+json");
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({ "@context": "https://schema.org", ...jsonLd });
}
