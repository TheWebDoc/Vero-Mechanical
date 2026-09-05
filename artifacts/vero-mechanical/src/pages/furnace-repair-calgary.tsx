import { useEffect } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Link } from "wouter";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import furnacePhoto from "@assets/furnace_maintainance_1788319746800.jpg";

const metaDescription =
  "Learn how to prepare your Calgary home for winter, spot common furnace problems, and know when to call Vero Mechanical for professional furnace repair.";

const warningSigns = [
  ["Cold rooms or uneven heating", "If one room is significantly colder than the rest of the house, check that supply vents are open and unobstructed. If the issue continues, the cause could involve the furnace, ductwork, thermostat settings, or airflow balance."],
  ["Strange noises during operation", "Banging, rattling, squealing, grinding, or repeated clicking may indicate a loose part, worn motor component, blower concern, or ignition-related issue. Note when the noise happens so a technician can diagnose it more efficiently."],
  ["Short cycling", "A furnace that turns on and off more often than usual may have a dirty filter, thermostat issue, overheating condition, or another mechanical concern. Frequent cycling can place added strain on furnace components."],
  ["Higher utility bills without an obvious reason", "A sharp increase that does not match the weather may point to airflow restrictions, maintenance needs, duct leakage, or a component that is not operating as intended."],
  ["Weak airflow from vents", "Check the filter first, as a clogged filter is a common cause. If replacing it does not help, professional assessment may be needed to identify the underlying issue."],
  ["Unusual smells or safety concerns", "A brief dusty smell can occur when a system first runs. Persistent burning smells, electrical odours, or any concern about gas should be taken seriously."],
];

const checklist = [
  ["Replace or inspect the furnace filter", "Check the filter regularly during heating season and replace it based on its condition and the manufacturer’s recommendations. Homes with pets, renovation dust, or high household activity may need more frequent changes."],
  ["Test the thermostat", "Set the thermostat a few degrees above the current room temperature and confirm that the furnace starts and produces warm air. Review programmable or smart thermostat schedules before winter."],
  ["Clear the area around the furnace", "Keep the mechanical room clear of storage, boxes, paint, chemicals, and other combustible materials. Never block return-air grilles or supply vents."],
  ["Check exterior intake and exhaust areas", "Keep snow, ice, leaves, and debris away from high-efficiency furnace vent terminations. Blocked vents can affect furnace operation and should be addressed safely."],
  ["Test carbon monoxide alarms", "Test alarms regularly, replace batteries where applicable, and follow the manufacturer’s replacement schedule. If an alarm sounds, treat it as a potential emergency."],
];

function updateMetaTag(selector: string, attribute: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, selector.includes("property=") ? selector.split('"')[1] : selector.split('"')[1]);
    document.head.appendChild(element);
  }
  element.setAttribute("content", value);
}

export default function FurnaceRepairCalgary() {
  useEffect(() => {
    const previousTitle = document.title;
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.getAttribute("href");
    const articleUrl = "https://veromechanical.ca/blog/furnace-repair-calgary";

    document.title = "Furnace Repair Calgary: Winter Preparation | Vero Mechanical";
    if (canonical) canonical.setAttribute("href", articleUrl);
    updateMetaTag('meta[name="description"]', "name", metaDescription);
    updateMetaTag('meta[property="og:title"]', "property", "Furnace Repair Calgary: Winter Preparation | Vero Mechanical");
    updateMetaTag('meta[property="og:description"]', "property", metaDescription);
    updateMetaTag('meta[property="og:url"]', "property", articleUrl);

    return () => {
      document.title = previousTitle;
      if (canonical && previousCanonical) canonical.setAttribute("href", previousCanonical);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <article>
          <header className="relative overflow-hidden bg-primary pb-16 pt-36 text-white md:pb-24 md:pt-44">
            <div className="absolute inset-0 opacity-20">
              <img src={furnacePhoto} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-primary/80" />
            <div className="container relative mx-auto px-4 md:px-6">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-white/75 transition-colors hover:text-secondary">
                <ArrowLeft className="h-4 w-4" /> Back to the Vero Journal
              </Link>
              <div className="mt-10 max-w-4xl">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">Heating • September 4, 2026 • 7 min read</p>
                <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">Furnace Repair in Calgary: How to Prepare Your Home for Winter</h1>
                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80 md:text-xl">
                  Learn the warning signs of furnace trouble, simple pre-winter checks, and when it is time to contact a qualified heating professional.
                </p>
              </div>
            </div>
          </header>

          <div className="container mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16 lg:py-24">
            <div className="min-w-0">
              <img src={furnacePhoto} alt="Vero Mechanical furnace maintenance and repair service" className="mb-12 aspect-[16/8] w-full rounded-3xl object-cover shadow-lg" />

              <div className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-p:leading-relaxed prose-li:text-muted-foreground prose-strong:text-foreground">
                <p className="lead text-xl">
                  A dependable furnace is essential when Calgary temperatures drop, especially during long cold snaps, overnight freezes, and sudden early-season snow. Planning for furnace repair before winter can help prevent an inconvenient breakdown when your heating system is working its hardest.
                </p>
                <p>
                  Whether your furnace is making unusual noises, heating unevenly, or simply has not been inspected in a while, taking action early can improve comfort, safety, and peace of mind. Vero Mechanical provides heating support for Calgary homeowners and businesses, including furnace repair, maintenance, and installation.
                </p>

                <div className="not-prose my-10 rounded-3xl border border-secondary/30 bg-secondary/10 p-7">
                  <h2 className="text-2xl font-bold text-foreground">When should you call for furnace repair?</h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">Contact a professional if your furnace will not start, blows cool air, turns on and off repeatedly, makes new noises, produces weak airflow, or no longer keeps your home comfortable.</p>
                  <a href="tel:+14038284420" className="mt-5 inline-flex items-center gap-2 font-bold text-primary hover:text-destructive"><Phone className="h-4 w-4" /> Call Vero Mechanical: (403) 828-4420</a>
                </div>

                <h2>Why Furnace Repair Matters Before a Calgary Winter</h2>
                <p>
                  Calgary weather can change quickly. A furnace that seems fine during mild fall weather may struggle once it must run for hours at a time. Components such as filters, igniters, blower motors, thermostats, and safety switches can reveal problems only under heavier demand.
                </p>
                <p>
                  Addressing a small issue before winter may help avoid a larger interruption later. Restricted airflow can make a furnace work harder than necessary, while a failing ignition component can leave a home without heat when temperatures fall. Early service also gives homeowners more time to make an informed decision instead of reacting during an urgent no-heat situation.
                </p>
                <p>
                  A properly operating furnace can also provide more consistent temperatures from room to room. That matters in Calgary homes with basements, upper floors, additions, or areas that tend to feel cooler during the heating season.
                </p>

                <h2>Common Signs You May Need Furnace Repair in Calgary</h2>
                {warningSigns.map(([title, description]) => (
                  <section key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </section>
                ))}
                <p>
                  If you suspect a gas leak, leave the home, avoid operating electrical switches or appliances, and contact the appropriate emergency utility service. Carbon monoxide alarms should be installed and tested according to manufacturer instructions and local safety guidance.
                </p>

                <h2>A Pre-Winter Furnace Checklist for Calgary Homeowners</h2>
                <p>A few practical checks can help prepare your heating system before colder weather arrives. These steps do not replace professional service, but they can support reliable operation.</p>
                {checklist.map(([title, description]) => (
                  <section key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </section>
                ))}

                <h2>When to Call a Professional for Furnace Repair</h2>
                <p>
                  Homeowners can safely handle basic tasks such as changing filters and adjusting thermostat settings. Furnace repairs involving gas connections, combustion, electrical components, venting, internal controls, or mechanical parts should be left to trained professionals.
                </p>
                <p>
                  Call for professional help if your furnace will not start, blows cool air, trips a breaker, repeatedly shuts down, makes persistent unusual noises, or shows signs of a water leak around the unit. It is also wise to arrange an assessment if the furnace is older, has needed repeated repairs, or no longer keeps your home consistently comfortable.
                </p>
                <p>
                  When booking service, be ready to describe the furnace model if available, the symptoms you have noticed, when they began, and whether the issue is constant or intermittent. Mention any error codes displayed on the thermostat or furnace panel. Clear details can help make the service visit more efficient.
                </p>

                <h2>Repair or Replacement: How to Think Through the Decision</h2>
                <p>
                  A repair may be the practical choice when the issue is isolated and the furnace otherwise operates reliably. Replacement may deserve discussion when repairs are becoming frequent, major components have failed, heating costs keep rising, or the system is near the end of its expected service life.
                </p>
                <p>
                  There is no single answer for every Calgary household. The right decision depends on the furnace condition, repair cost, energy performance, home comfort needs, and long-term plans for the property. A professional can explain the issue, outline available options, and help you weigh immediate costs against the benefits of a newer system.
                </p>

                <h2>Stay Ahead of Winter Heating Problems</h2>
                <p>
                  The best time to address furnace concerns is before the coldest part of the season arrives. Replacing a dirty filter, testing your thermostat, maintaining clear vents, and responding promptly to unusual furnace behaviour can all help reduce the risk of an unexpected no-heat call.
                </p>
                <p>
                  For homeowners searching for furnace repair in Calgary, Vero Mechanical is a local point of contact for professional heating support. Do not wait for a minor issue to become a mid-winter emergency—schedule an assessment when you first notice a change in your furnace’s performance.
                </p>

                <div className="not-prose mt-12 rounded-3xl bg-primary p-7 text-white md:p-9">
                  <h2 className="text-2xl font-bold">Need furnace repair in Calgary?</h2>
                  <p className="mt-3 leading-relaxed text-white/75">Call Vero Mechanical for heating support or request a quote online.</p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a href="tel:+14038284420" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-secondary px-5 font-bold text-primary"><Phone className="h-4 w-4" /> (403) 828-4420</a>
                    <Link href="/contact" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-5 font-bold text-white hover:bg-white/10">Request a quote <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-3xl border border-border bg-muted/40 p-7">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-destructive">Need help now?</p>
                <h2 className="mt-3 text-2xl font-bold text-foreground">Get a clear next step.</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">Vero Mechanical serves Calgary and surrounding communities with heating, cooling, and mechanical services.</p>
                <ul className="mt-6 space-y-3 text-sm font-medium text-foreground">
                  <li className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" /> Furnace repair and maintenance</li>
                  <li className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" /> Heating installation and upgrades</li>
                  <li className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" /> Residential and commercial service</li>
                </ul>
                <Link href="/service/heating/furnace-repair" className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-bold text-white">View furnace repair service <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}