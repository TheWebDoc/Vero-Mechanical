import { Building2, CheckCircle2, Factory, Home, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import seo from "@/lib/seo-pages.json";

const customerTypes = [
  {
    title: "Residential",
    description: "Heating, cooling, hot water, and indoor air quality for Calgary homeowners.",
    icon: Home,
  },
  {
    title: "Commercial",
    description: "Reliable HVAC and mechanical support for offices, retail, and facilities.",
    icon: Building2,
  },
  {
    title: "Industrial",
    description: "Practical piping, equipment, and mechanical solutions for industrial needs.",
    icon: Factory,
  },
];

export function ServiceArea() {
  return (
    <section id="service-area" aria-labelledby="service-area-heading" className="bg-primary py-20 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm font-semibold text-white">
              <MapPin className="h-4 w-4 text-secondary" />
              Calgary and surrounding communities
            </div>
            <h2 id="service-area-heading" className="text-3xl font-bold leading-tight md:text-5xl">
              Calgary HVAC service-area overview
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
              Vero Mechanical delivers HVAC, plumbing, piping, installation, maintenance, and repair across Calgary and the surrounding area, including Scenic Acres, Ranchlands and Tuscany in Northwest Calgary. Whether you need a furnace repaired, new equipment installed, or mechanical support for a commercial or industrial property, contact us to confirm service availability for your address.
            </p>
            <div className="mt-8">
              <h3 className="font-bold">Furnace repair in Northwest Calgary</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">Explore heating support in the communities highlighted below. Contact us to confirm service availability for your address.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {seo.pages.filter((page) => page.kind === "location").map((page) => (
                  <Link key={page.path} href={page.path} className="rounded-xl border border-white/20 bg-white/10 p-4 text-sm font-semibold transition hover:bg-white/20">Furnace repair in {page.areaName}</Link>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {customerTypes.map((customer) => {
                const Icon = customer.icon;
                return (
                  <div key={customer.title} className="rounded-2xl border border-white/10 bg-white/10 p-5">
                    <Icon className="mb-4 h-6 w-6 text-secondary" />
                    <h3 className="font-bold">{customer.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{customer.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white p-7 text-primary shadow-2xl shadow-black/20 md:p-9">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-secondary/20 p-3 text-primary">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-destructive">Licensed and insured</p>
                <h3 className="mt-2 text-2xl font-bold">Work you can verify with confidence.</h3>
              </div>
            </div>
            <p className="mt-6 leading-relaxed text-slate-600">
              Vero Mechanical is a fully licensed and insured mechanical services team. We approach every installation, maintenance visit, and repair with attention to safety, workmanship, and applicable project requirements.
            </p>
            <ul className="mt-6 space-y-3 text-sm font-medium text-slate-700">
              <li className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" /> Clear scope and quote before work begins</li>
              <li className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" /> Experienced service for residential and commercial systems</li>
              <li className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" /> Project-specific licensing and certification details available on request</li>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="tel:+14038284420" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 font-bold text-white transition-transform hover:-translate-y-0.5">
                <PhoneCall className="h-4 w-4" />
                Call (403) 828-4420
              </a>
              <a href="/contact" className="inline-flex h-12 items-center justify-center rounded-xl border border-primary/15 px-5 font-bold text-primary transition-colors hover:bg-primary/5">
                Request a quote
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Serving Calgary and nearby communities, with a focus on selected Northwest and Southwest areas. Contact us to confirm availability for your address or project.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}