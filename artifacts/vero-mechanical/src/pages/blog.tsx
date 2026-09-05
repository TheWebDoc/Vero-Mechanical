import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { Link } from "wouter";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const posts = [
  {
    category: "Heating",
    date: "September 4, 2026",
    title: "Furnace Repair in Calgary: How to Prepare Your Home for Winter",
    excerpt: "Learn the common warning signs of furnace trouble, simple pre-winter checks, and when to contact a qualified heating professional.",
    readTime: "7 min read",
    accent: "from-primary to-[#29298c]",
    href: "/blog/furnace-repair-calgary",
  },
  {
    category: "Indoor air quality",
    date: "December 10, 2025",
    title: "Why winter air feels so dry in your Calgary home",
    excerpt: "Learn how humidity affects comfort, sleep, and your home, plus the simple ways a properly balanced ventilation system can help.",
    readTime: "5 min read",
    accent: "from-[#087f87] to-primary",
    href: "/contact",
  },
  {
    category: "Air conditioning",
    date: "November 12, 2025",
    title: "How to get your air conditioner ready for summer",
    excerpt: "A seasonal checklist to help your AC run efficiently, avoid surprise breakdowns, and keep every room comfortable when the heat arrives.",
    readTime: "4 min read",
    accent: "from-[#b83232] to-primary",
    href: "/contact",
  },
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-primary pb-20 pt-40 text-white md:pb-28">
          <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
          <div className="container relative mx-auto px-4 md:px-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">The Vero Journal</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">Helpful answers for a more comfortable home.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">Straightforward advice from the Vero Mechanical team on heating, cooling, hot water, and indoor air quality in Calgary.</p>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-destructive">Latest articles</p>
                <h2 className="mt-3 text-3xl font-bold text-foreground md:text-5xl">Know more. Worry less.</h2>
              </div>
              <p className="max-w-md text-muted-foreground">New seasonal advice and practical maintenance tips added every month.</p>
            </div>
            <div className="grid gap-7 md:grid-cols-3">
              {posts.map((post) => (
                <article key={post.title} className="group overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className={`flex h-44 items-end bg-gradient-to-br ${post.accent} p-6`}>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">{post.category}</span>
                  </div>
                  <div className="p-7">
                    <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> {post.date}</span>
                      <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" /> {post.readTime}</span>
                    </div>
                    <h3 className="mt-5 text-xl font-bold leading-snug text-foreground">{post.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                    <a href={post.href} className="mt-6 inline-flex items-center text-sm font-bold text-primary transition-colors group-hover:text-destructive">Read article <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></a>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-16 rounded-3xl bg-muted/60 p-8 md:flex md:items-center md:justify-between md:p-12">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-destructive">Need advice for your home?</p>
                <h2 className="mt-3 text-2xl font-bold text-foreground md:text-3xl">Get an answer from a real HVAC professional.</h2>
              </div>
              <Link href="/contact" className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 font-bold text-white md:mt-0">Contact Vero <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}