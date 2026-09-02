import { ArrowRight, CheckCircle2, Clock3, Phone } from "lucide-react";
import { Link, useParams } from "wouter";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import acRepairPhoto from "@assets/ac_repair1_1788319730576.jpg";
import furnaceMaintenancePhoto from "@assets/furnace_maintainance_1788319746800.jpg";
import homeServicePhoto from "@assets/general4_1788319772569.jpg";

type ServiceContent = {
  title: string;
  eyebrow: string;
  description: string;
  services: string[];
  intro: string;
  details: string;
  benefits: string[];
};

const serviceContent: Record<string, ServiceContent> = {
  heating: {
    eyebrow: "Heating services",
    title: "A warmer home, all winter long.",
    description: "From a quick repair to a complete furnace installation, Vero Mechanical keeps Calgary homes safe, efficient, and comfortable through every cold snap.",
    intro: "Our certified technicians take the guesswork out of heating. We explain what is happening, give you an honest recommendation, and do the work properly the first time.",
    services: ["Furnace Installation", "Furnace Repair", "Furnace Tune-up", "Heating Products"],
    details: "A dependable heating system is about more than warm air. It is about safe operation, balanced temperatures, and knowing your equipment will start when a Calgary cold snap arrives.",
    benefits: ["Uneven rooms or weak airflow", "Furnaces that cycle on and off", "Unexpected increases in energy bills", "Noisy, aging, or unreliable equipment"],
  },
  "air-conditioning": {
    eyebrow: "Air conditioning services",
    title: "Quiet, reliable cooling for Calgary summers.",
    description: "Stay comfortable when temperatures climb with air conditioning installation, repairs, tune-ups, and products sized for your home.",
    intro: "The right cooling system should be dependable, efficient, and barely noticeable. Our team helps you choose and maintain a solution that feels good all summer.",
    services: ["Air Conditioning Installation", "Air Conditioning Repair", "Air Conditioner Tune-ups", "Air Conditioning Products"],
    details: "The best cooling system is matched to the home, installed with care, and maintained before the first hot day. We help Calgary families stay cool without unnecessary noise or wasted energy.",
    benefits: ["Warm air coming from the vents", "AC units that leak or freeze", "Rooms that never cool evenly", "A system that needs frequent repairs"],
  },
  "hot-water": {
    eyebrow: "Hot water services",
    title: "Hot water when you need it.",
    description: "Get dependable hot water with expert installation and repair for traditional, tankless, and gas-powered systems.",
    intro: "Whether you are replacing an aging tank or considering the efficiency of tankless hot water, Vero Mechanical provides practical advice and careful installation.",
    services: ["Water Heater Installation", "Tankless Water Heater Services", "Hot Water Heater Repair", "Gas Line Repair"],
    details: "Your hot water system works hard every day. Our technicians help you choose practical equipment and keep it operating safely, efficiently, and consistently for your household.",
    benefits: ["Running out of hot water", "Water that is too hot or too cold", "Rust, leaks, or unusual sounds", "An older tank ready for replacement"],
  },
  "air-quality": {
    eyebrow: "Indoor air quality",
    title: "Breathe easier at home.",
    description: "Improve the air your family lives in with ventilation, filtration, humidification, and other thoughtful indoor air quality solutions.",
    intro: "Calgary’s dry winters and changing seasons can make indoor air feel uncomfortable. We assess your home and recommend the right combination of equipment for cleaner, healthier air.",
    services: ["Duct Cleaning", "Humidifier Installation", "Filter Upgrade", "Thermostat Installation and Repair"],
    details: "Indoor air can affect comfort, sleep, moisture levels, and the way your home feels in every season. We look at the whole environment rather than selling a one-size-fits-all fix.",
    benefits: ["Dry winter air and static", "Excess moisture or condensation", "Dust that returns quickly", "Stale air or lingering household odours"],
  },
  "commercial-hvac": {
    eyebrow: "Commercial HVAC services",
    title: "Mechanical systems that keep business moving.",
    description: "Reliable commercial heating, cooling, and ventilation solutions designed around your building, your schedule, and your customers.",
    intro: "Your business cannot afford avoidable downtime. Vero Mechanical brings responsive service, practical planning, and dependable workmanship to commercial spaces across Calgary.",
    services: ["Commercial Heating", "Commercial Air Conditioning", "Ventilation Systems", "Preventative Maintenance"],
    details: "Commercial spaces need mechanical systems that support the people and work inside them. We plan around your operating hours, respond quickly, and keep the details clear for owners and facility teams.",
    benefits: ["Inconsistent temperatures across a building", "Unplanned equipment downtime", "Rising operating costs", "Maintenance that has fallen behind"],
  },
};

const subserviceContent: Record<string, { category: string; title: string; description: string }> = {
  "furnace-installation": { category: "heating", title: "Furnace installation", description: "A properly sized, professionally installed furnace gives your home dependable warmth and better efficiency through Calgary winters." },
  "furnace-repair": { category: "heating", title: "Furnace repair", description: "When your furnace stops working, our technicians find the problem quickly and make a clear recommendation before any work begins." },
  "furnace-tune-up": { category: "heating", title: "Furnace tune-up", description: "A seasonal tune-up helps your furnace run safely, efficiently, and reliably when you need it most." },
  "heating-products": { category: "heating", title: "Heating products", description: "Explore trusted heating equipment selected to deliver dependable comfort and long-term value in Calgary homes." },
  "air-conditioning-installations": { category: "air-conditioning", title: "Air conditioning installation", description: "Enjoy reliable summer comfort with an air conditioner selected, sized, and installed for your home." },
  "air-conditioning-repair": { category: "air-conditioning", title: "Air conditioning repair", description: "Our team restores cool air quickly and helps you understand the repair options available for your system." },
  "air-conditioning-tune-ups": { category: "air-conditioning", title: "Air conditioner tune-ups", description: "Keep your AC ready for hot weather with a careful tune-up that supports efficiency and fewer surprises." },
  "air-conditioning-products": { category: "air-conditioning", title: "Air conditioning products", description: "Find a cooling solution that fits your space, comfort goals, and budget." },
  "water-heater-installation": { category: "hot-water", title: "Water heater installation", description: "Get dependable hot water with a water heater installed carefully and configured for your home." },
  "tankless-water-heater-services": { category: "hot-water", title: "Tankless water heater services", description: "Enjoy on-demand hot water and efficient performance with expert tankless service." },
  "hot-water-heater-repair": { category: "hot-water", title: "Hot water heater repair", description: "We diagnose hot water problems clearly and help restore your system with the right repair." },
  "gas-line-repair": { category: "hot-water", title: "Gas line repair", description: "Our licensed team handles gas line repairs with safety, care, and transparent communication." },
  "housing-ventilation": { category: "air-quality", title: "Housing ventilation", description: "Balanced ventilation helps your home manage moisture, stale air, and seasonal comfort." },
  "duct-cleaning": { category: "air-quality", title: "Duct cleaning", description: "Professional duct cleaning helps remove built-up dust and debris so your HVAC system can move air more effectively." },
  "humidifier-installation": { category: "air-quality", title: "Humidifier installation", description: "A whole-home humidifier adds balanced moisture during Calgary’s dry winters, helping your home feel warmer and more comfortable." },
  "filter-upgrade": { category: "air-quality", title: "Filter upgrade", description: "Upgrade your HVAC filter for better everyday filtration and cleaner air without restricting the airflow your system needs." },
  "thermostat-installation-and-repair": { category: "air-quality", title: "Thermostat installation and repair", description: "Get more reliable temperature control with expert thermostat installation, setup, and repair for your heating and cooling system." },
};

const serviceImages: Record<string, { src: string; alt: string }> = {
  heating: { src: furnaceMaintenancePhoto, alt: "Vero Mechanical technician maintaining a furnace" },
  "air-conditioning": { src: acRepairPhoto, alt: "Vero Mechanical technician repairing an air conditioner" },
  "air-quality": { src: homeServicePhoto, alt: "Vero Mechanical technician visiting a Calgary home" },
};

export function ServicePage() {
  const params = useParams<{ category?: string; subservice?: string }>();
  const subservice = params.subservice ? subserviceContent[params.subservice] : undefined;
  const categoryKey = subservice?.category ?? params.category ?? "heating";
  const category = serviceContent[categoryKey] ?? serviceContent.heating;
  const title = subservice?.title ?? category.title;
  const description = subservice?.description ?? category.description;
  const serviceImage = serviceImages[categoryKey];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-primary pb-20 pt-40 text-white md:pb-28">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
          <div className="container relative mx-auto px-4 md:px-6">
            <div className="max-w-3xl">
              <Link href={`/service/${categoryKey}`} className="mb-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-secondary hover:text-white">
                {category.eyebrow}
              </Link>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">{description}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className="inline-flex h-14 items-center justify-center rounded-full bg-secondary px-7 font-bold text-primary">
                  Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                </a>
                <a href="tel:+14038284420" className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/25 px-7 font-bold text-white hover:bg-white hover:text-primary">
                  <Phone className="h-4 w-4" /> Call (403) 828-4420
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="container mx-auto grid gap-12 px-4 md:px-6 lg:grid-cols-[1fr_380px]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-destructive">{category.eyebrow}</p>
              <h2 className="mt-4 text-3xl font-bold text-foreground md:text-5xl">{subservice ? `Dependable ${subservice.title.toLowerCase()} from Vero.` : "Expert help from people who care."}</h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{category.intro}</p>
              {!subservice && (
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {category.services.map((item) => (
                    <Link key={item} href={`/service/${categoryKey}/${item.toLowerCase().replaceAll(" ", "-").replaceAll("air-conditioner", "air-conditioning")}`} className="flex items-center gap-3 rounded-2xl border border-border bg-white p-5 font-bold text-primary shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" /> {item}
                    </Link>
                  ))}
                </div>
              )}
              <div className="mt-12 grid gap-10 border-t border-border pt-10 md:grid-cols-2">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">A better answer starts with listening.</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{category.details}</p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">We arrive prepared, communicate clearly, and leave your space cared for. Whether you need an urgent repair or are planning ahead, our goal is a solution that makes sense for your home or business.</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{subservice ? "Why customers call Vero" : "You may need help if..."}</h3>
                  <ul className="mt-5 space-y-4">
                    {category.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                        <span>{subservice ? `You are dealing with ${benefit.toLowerCase()}.` : benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {subservice && (
                <div className="mt-10 rounded-3xl bg-primary p-7 text-white md:p-9">
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-secondary">What to expect</p>
                  <h3 className="mt-3 text-2xl font-bold">Clear recommendations. Careful work. No surprises.</h3>
                  <p className="mt-4 max-w-2xl leading-relaxed text-white/75">We begin by understanding the symptoms, the age of your equipment, and what matters most to you. Then we explain the options in plain language so you can make a confident decision.</p>
                </div>
              )}
            </div>
            <div className="space-y-6">
              {serviceImage && (
                <div className="overflow-hidden rounded-3xl shadow-lg">
                  <img src={serviceImage.src} alt={serviceImage.alt} className="aspect-[4/3] w-full object-cover" />
                </div>
              )}
              <div id="contact" className="rounded-3xl bg-muted/60 p-7 md:p-8">
                <Clock3 className="h-8 w-8 text-destructive" />
                <h3 className="mt-5 text-2xl font-bold text-foreground">Need help today?</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Vero Mechanical is available 24/7 for urgent heating and cooling needs across Calgary.</p>
                <a href="tel:+14038284420" className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary font-bold text-white">Call now</a>
                <a href="sms:+14038284420" className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-xl bg-secondary font-bold text-primary">Text our team</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}