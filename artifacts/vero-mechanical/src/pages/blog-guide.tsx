import { ArrowLeft, ArrowRight, Phone } from "lucide-react";
import { Link, useParams } from "wouter";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SeoHead } from "@/components/seo-head";
import { PageHeading, SeoContent } from "@/components/seo-content";
import guideData from "@/lib/blog-guides.json";
import NotFound from "@/pages/not-found";

type Guide = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  relatedPath: string;
  relatedLabel: string;
  introduction?: string[];
  sections: {
    heading: string;
    level?: number;
    intro?: string[];
    paragraphs: string[];
    bullets?: string[];
    ordered?: boolean;
    safetyNote?: string;
  }[];
};

const guides: Guide[] = guideData;

function ArticleList({ items, ordered }: { items: string[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List className={`mt-5 space-y-3 pl-6 text-muted-foreground ${ordered ? "list-decimal" : "list-disc"}`}>
      {items.map((item) => <li key={item}>{inlineText(item)}</li>)}
    </List>
  );
}

function inlineText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={index} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
      : part
  );
}

export default function BlogGuide() {
  const { slug } = useParams<{ slug: string }>();
  const guide = guides.find((entry) => entry.slug === slug);
  if (!guide) return <NotFound />;

  return (
    <div className="min-h-screen bg-background font-sans">
      <SeoHead />
      <Navbar />
      <main>
        <article>
          <header className="bg-primary pb-16 pt-40 text-white md:pb-24">
            <div className="container mx-auto px-4 md:px-6">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-secondary"><ArrowLeft className="h-4 w-4" /> Back to the Vero Journal</Link>
              <p className="mt-8 text-sm font-bold uppercase tracking-wider text-secondary">{guide.category} · {guide.date} · {guide.readTime}</p>
              <PageHeading fallback={guide.title} className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl" />
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80">{guide.excerpt}</p>
            </div>
          </header>
          <div className="container mx-auto max-w-4xl px-4 py-16 md:px-6 md:py-24">
            {guide.introduction && <div className="mb-10 space-y-4">{guide.introduction.map((paragraph) => <p key={paragraph} className="leading-relaxed text-muted-foreground">{inlineText(paragraph)}</p>)}</div>}
            <div className="space-y-10">
              {guide.sections.map((section) => (
                <section key={section.heading}>
                  {section.level === 3
                    ? <h3 className="text-xl font-bold text-foreground md:text-2xl">{section.heading}</h3>
                    : <h2 className="text-2xl font-bold text-foreground md:text-3xl">{section.heading}</h2>}
                  {section.intro?.map((paragraph) => <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">{inlineText(paragraph)}</p>)}
                  {section.safetyNote && <p role="note" className="mt-5 rounded-xl border-l-4 border-destructive bg-muted/60 p-5 font-medium leading-relaxed text-foreground">{section.safetyNote}</p>}
                  {section.bullets && <ArticleList items={section.bullets} ordered={section.ordered} />}
                  {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">{inlineText(paragraph)}</p>)}
                </section>
              ))}
            </div>
            <div className="mt-12 border-t border-border pt-10"><SeoContent /></div>
            <div className="mt-12 rounded-3xl bg-primary p-7 text-white md:p-9">
              <h2 className="text-2xl font-bold">Talk to Vero Mechanical about your home.</h2>
              <p className="mt-3 leading-relaxed text-white/80">Get a clear next step for your Calgary heating or indoor-air-quality needs.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href="tel:+14038284420" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-secondary px-5 font-bold text-primary"><Phone className="h-4 w-4" /> (403) 828-4420</a>
                <Link href={guide.relatedPath} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-5 font-bold hover:bg-white/10">{guide.relatedLabel} <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
