import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Navbar } from "@/components/navbar";
import { Testimonials } from "@/components/testimonials";
import { Footer } from "@/components/footer";
import { SeoHead } from "@/components/seo-head";
import { PageHeading, SeoContent } from "@/components/seo-content";

export default function Reviews() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <SeoHead />
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-primary pb-20 pt-40 text-white md:pb-28">
          <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
          <div className="container relative mx-auto px-4 md:px-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">Vero Mechanical reviews</p>
            <PageHeading fallback="Vero Mechanical Reviews From Calgary HVAC Customers" className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-6xl" />
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
              See why Calgary homeowners and businesses trust Vero Mechanical for dependable service, clear communication, and careful workmanship.
            </p>
          </div>
        </section>
        <Testimonials />
        <section className="py-16"><div className="container mx-auto px-4 md:px-6"><SeoContent /></div></section>
        <section className="bg-muted/30 px-4 py-20 md:py-28">
          <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 text-center shadow-xl md:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-destructive">Ready when you are</p>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-5xl">Experience the Vero difference.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              From urgent repairs to planned upgrades, our team is ready to help make your next HVAC decision simple.
            </p>
            <Link href="/contact" className="mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 font-bold text-white">
              Talk to Vero <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}