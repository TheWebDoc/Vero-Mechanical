import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Link, useParams } from "wouter";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SeoHead } from "@/components/seo-head";
import { PageHeading, SeoContent } from "@/components/seo-content";
import seo from "@/lib/seo-pages.json";
import NotFound from "@/pages/not-found";

type AreaPage = {
  path: string;
  slug: string;
  areaName: string;
  heading: string;
  intro: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
};

const areas = seo.pages.filter((page) => page.kind === "location") as AreaPage[];

export default function ServiceAreaPage() {
  const { area } = useParams<{ area: string }>();
  const page = areas.find((entry) => entry.slug === area);
  if (!page) return <NotFound />;

  return (
    <div className="min-h-screen bg-background font-sans">
      <SeoHead />
      <Navbar />
      <main>
        <section className="bg-primary pb-20 pt-40 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-sm text-white/75">
              <Link href="/" className="hover:text-secondary">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#service-area" className="hover:text-secondary">Service areas</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{page.areaName}</span>
            </nav>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-secondary">Northwest Calgary heating service</p>
            <PageHeading fallback={page.heading} className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-6xl" />
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80">{page.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="tel:+14038284420" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-secondary px-6 font-bold text-primary"><Phone className="h-4 w-4" /> (403) 828-4420</a>
              <Link href="/contact" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-6 font-bold text-white hover:bg-white/10">Request furnace service <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-24">
          <div className="container mx-auto grid gap-12 px-4 md:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="space-y-10">
              {page.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold text-foreground md:text-3xl">{section.heading}</h2>
                  <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{section.body}</p>
                  {section.bullets && <ul className="mt-5 space-y-3">{section.bullets.map((item) => <li key={item} className="flex gap-3 text-muted-foreground"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-destructive" /><span>{item}</span></li>)}</ul>}
                </section>
              ))}
              <Link href="/service/heating/furnace-repair" className="inline-flex items-center gap-2 font-bold text-primary hover:text-destructive">Explore our Calgary furnace repair service <ArrowRight className="h-4 w-4" /></Link>
              <SeoContent />
            </div>
            <aside className="self-start rounded-3xl bg-muted/60 p-7">
              <h2 className="text-2xl font-bold text-foreground">Heating help for your home</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">Contact Vero Mechanical to confirm availability for your address. For an urgent no-heat situation, call rather than waiting for an online reply.</p>
              <Link href="/service/heating/furnace-tune-up" className="mt-6 block font-semibold text-primary hover:text-destructive">Furnace tune-ups</Link>
              <Link href="/service/heating/furnace-installation" className="mt-3 block font-semibold text-primary hover:text-destructive">Furnace installation</Link>
              <Link href="/blog/furnace-repair-calgary" className="mt-3 block font-semibold text-primary hover:text-destructive">Calgary winter furnace checklist</Link>
              <h3 className="mt-8 font-bold text-foreground">Nearby service areas</h3>
              {areas.filter((entry) => entry.slug !== page.slug).map((entry) => <Link key={entry.slug} href={entry.path} className="mt-3 block text-sm font-semibold text-primary hover:text-destructive">Furnace repair in {entry.areaName}</Link>)}
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
