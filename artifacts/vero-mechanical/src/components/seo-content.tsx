import { Link, useLocation } from "wouter";
import headings from "@/lib/seo-headings.json";
import heating from "@/lib/seo-content/heating.json";
import cooling from "@/lib/seo-content/cooling.json";
import hotWater from "@/lib/seo-content/hot-water.json";
import airQuality from "@/lib/seo-content/air-quality.json";
import communities from "@/lib/seo-content/communities.json";
import general from "@/lib/seo-content/general.json";

type Section = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; body: string; href?: string; linkLabel?: string }[];
  links?: { label: string; href: string }[];
  faqs?: { question: string; answer: string }[];
  comparison?: { factor: string; repair: string; replacement: string }[];
};

const content: Record<string, Section[]> = { ...heating, ...cooling, ...hotWater, ...airQuality, ...communities, ...general };
const headingMap: Record<string, string> = headings;

export function PageHeading({ fallback, className }: { fallback: string; className?: string }) {
  const [location] = useLocation();
  const path = location.replace(/\/+$/, "") || "/";
  return <h1 className={className}>{headingMap[path] ?? fallback}</h1>;
}

function ContentLink({ href, label }: { href: string; label: string }) {
  const className = "inline-flex rounded-xl border border-primary/15 bg-muted/40 px-4 py-3 font-semibold text-primary transition hover:bg-primary hover:text-white";
  return href.startsWith("/")
    ? <Link href={href} className={className}>{label}</Link>
    : <a href={href} className={className}>{label}</a>;
}

export function SeoContent() {
  const [location] = useLocation();
  const sections = content[location.replace(/\/+$/, "") || "/"];
  if (!sections) return null;
  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <section key={section.heading}>
          <h2 className="text-2xl font-bold leading-tight text-foreground md:text-3xl">{section.heading}</h2>
          {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">{paragraph}</p>)}
          {section.bullets && <ul className="mt-5 list-disc space-y-3 pl-6 text-muted-foreground">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
          {section.steps && <ol className="mt-5 space-y-5">{section.steps.map((step, index) => <li key={step.title} className="rounded-2xl border border-border p-5"><h3 className="font-bold text-foreground">{index + 1}. {step.title}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>{step.href && <div className="mt-4"><ContentLink href={step.href} label={step.linkLabel ?? step.title} /></div>}</li>)}</ol>}
          {section.comparison && <div className="mt-5 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[540px] text-left text-sm"><caption className="sr-only">{section.heading}: repair versus replacement</caption><thead className="bg-muted"><tr><th scope="col" className="p-4">Factor</th><th scope="col" className="p-4">Repair considerations</th><th scope="col" className="p-4">Replacement considerations</th></tr></thead><tbody>{section.comparison.map((row) => <tr key={row.factor} className="border-t border-border"><th scope="row" className="p-4 align-top font-semibold">{row.factor}</th><td className="p-4 align-top text-muted-foreground">{row.repair}</td><td className="p-4 align-top text-muted-foreground">{row.replacement}</td></tr>)}</tbody></table></div>}
          {section.faqs && <div className="mt-5 space-y-3">{section.faqs.map((faq) => <details key={faq.question} className="rounded-xl border border-border p-5"><summary className="cursor-pointer font-semibold text-foreground">{faq.question}</summary><p className="mt-3 leading-relaxed text-muted-foreground">{faq.answer}</p></details>)}</div>}
          {section.links && <div className="mt-6 flex flex-wrap gap-3">{section.links.map((link) => <ContentLink key={`${link.href}-${link.label}`} {...link} />)}</div>}
        </section>
      ))}
    </div>
  );
}
