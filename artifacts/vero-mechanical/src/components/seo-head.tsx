import { useEffect } from "react";
import { useLocation } from "wouter";
import seo from "@/lib/seo-pages.json";
import headings from "@/lib/seo-headings.json";

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

export function SeoHead() {
  const [location] = useLocation();
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  const rawPath = location.split(/[?#]/)[0];
  const relativePath = base && rawPath.startsWith(`${base}/`) ? rawPath.slice(base.length) : rawPath;
  const path = relativePath.replace(/\/+$/, "") || "/";
  const page = seo.pages.find((entry) => entry.path === path);
  const title = page?.title ?? "Page not found | Vero Mechanical";
  const description = page?.description ?? "Find Calgary HVAC and mechanical services from Vero Mechanical.";
  const canonical = `${seo.siteUrl}${path === "/" ? "/" : path}`;

  useEffect(() => {
    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", page ? "index, follow" : "noindex, follow");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:type", page?.kind === "article" ? "article" : "website");
    setMeta("property", "og:image", `${seo.siteUrl}${seo.defaultImage}`);
    setMeta("property", "og:site_name", seo.siteName);
    setMeta("property", "og:locale", "en_CA");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", `${seo.siteUrl}${seo.defaultImage}`);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;

    const business = {
      "@type": "HVACBusiness",
      "@id": `${seo.siteUrl}/#business`,
      name: seo.siteName,
      url: `${seo.siteUrl}/`,
      logo: `${seo.siteUrl}${seo.logo}`,
      image: `${seo.siteUrl}${seo.defaultImage}`,
      telephone: seo.phone,
      email: seo.email,
      areaServed: seo.areaServed.map((name) => ({ "@type": "Place", name })),
    };
    const graph: object[] = [
      business,
      { "@type": "WebSite", "@id": `${seo.siteUrl}/#website`, name: seo.siteName, url: `${seo.siteUrl}/` },
    ];
    if (page?.kind === "article") graph.push({
      "@type": "BlogPosting",
      headline: (headings as Record<string, string>)[path] ?? page.heading ?? page.title,
      description,
      mainEntityOfPage: canonical,
      image: `${seo.siteUrl}${seo.defaultImage}`,
      datePublished: page.datePublished,
      author: { "@type": "Organization", name: seo.siteName },
      publisher: { "@id": business["@id"] },
    });
    if (page?.kind === "service" || page?.kind === "location") graph.push({
      "@type": "Service",
      name: page.serviceType,
      serviceType: page.serviceType,
      url: canonical,
      description,
      provider: { "@id": business["@id"] },
      areaServed: { "@type": "Place", name: page.areaName ? `${page.areaName}, Calgary, Alberta` : "Calgary, Alberta" },
    });
    let schema = document.head.querySelector<HTMLScriptElement>("#seo-structured-data");
    if (!schema) {
      schema = document.createElement("script");
      schema.id = "seo-structured-data";
      schema.type = "application/ld+json";
      document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  }, [title, description, canonical, page, path]);

  return null;
}
