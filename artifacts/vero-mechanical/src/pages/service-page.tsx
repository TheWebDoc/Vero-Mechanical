import { ArrowRight, CheckCircle2, Clock3, Phone } from "lucide-react";
import { Link, useParams } from "wouter";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SeoHead } from "@/components/seo-head";
import { PageHeading, SeoContent } from "@/components/seo-content";
import NotFound from "@/pages/not-found";
import acRepairPhoto from "@/assets/ac-repair.webp";
import furnaceMaintenancePhoto from "@/assets/furnace-maintenance.webp";
import homeServicePhoto from "@/assets/home-service.webp";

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
    title: "Furnace and heating services in Calgary",
    description: "From a quick repair to a complete furnace installation, Vero Mechanical keeps Calgary homes safe, efficient, and comfortable through every cold snap.",
    intro: "Our certified technicians take the guesswork out of heating. We explain what is happening, give you an honest recommendation, and do the work properly the first time.",
    services: ["Furnace Installation", "Furnace Repair", "Furnace Replacement", "Furnace Tune-up", "Heating Products"],
    details: "A dependable heating system is about more than warm air. It is about safe operation, balanced temperatures, and knowing your equipment will start when a Calgary cold snap arrives.",
    benefits: ["Uneven rooms or weak airflow", "Furnaces that cycle on and off", "Unexpected increases in energy bills", "Noisy, aging, or unreliable equipment"],
  },
  "air-conditioning": {
    eyebrow: "Air conditioning services",
    title: "Air conditioning services in Calgary",
    description: "Stay comfortable when temperatures climb with air conditioning installation, repairs, tune-ups, and products sized for your home.",
    intro: "The right cooling system should be dependable, efficient, and barely noticeable. Our team helps you choose and maintain a solution that feels good all summer.",
    services: ["Air Conditioning Installation", "Air Conditioning Repair", "Air Conditioner Tune-ups", "Air Conditioning Products"],
    details: "The best cooling system is matched to the home, installed with care, and maintained before the first hot day. We help Calgary families stay cool without unnecessary noise or wasted energy.",
    benefits: ["Warm air coming from the vents", "AC units that leak or freeze", "Rooms that never cool evenly", "A system that needs frequent repairs"],
  },
  "hot-water": {
    eyebrow: "Hot water services",
    title: "Hot water services in Calgary",
    description: "Get dependable hot water with expert installation and repair for traditional, tankless, and gas-powered systems.",
    intro: "Whether you are replacing an aging tank or considering the efficiency of tankless hot water, Vero Mechanical provides practical advice and careful installation.",
    services: ["Water Heater Installation", "Tankless Water Heater Services", "Hot Water Heater Repair", "Gas Line Repair"],
    details: "Your hot water system works hard every day. Our technicians help you choose practical equipment and keep it operating safely, efficiently, and consistently for your household.",
    benefits: ["Running out of hot water", "Water that is too hot or too cold", "Rust, leaks, or unusual sounds", "An older tank ready for replacement"],
  },
  "air-quality": {
    eyebrow: "Indoor air quality",
    title: "Indoor air quality services in Calgary",
    description: "Improve the air your family lives in with ventilation, filtration, humidification, and other thoughtful indoor air quality solutions.",
    intro: "Calgary’s dry winters and changing seasons can make indoor air feel uncomfortable. We assess your home and recommend the right combination of equipment for cleaner, healthier air.",
    services: ["Duct Cleaning", "Humidifier Installation", "Filter Upgrade", "Thermostat Installation and Repair"],
    details: "Indoor air can affect comfort, sleep, moisture levels, and the way your home feels in every season. We look at the whole environment rather than selling a one-size-fits-all fix.",
    benefits: ["Dry winter air and static", "Excess moisture or condensation", "Dust that returns quickly", "Stale air or lingering household odours"],
  },
  "commercial-hvac": {
    eyebrow: "Commercial HVAC services",
    title: "Commercial HVAC services in Calgary",
    description: "Reliable commercial heating, cooling, and ventilation solutions designed around your building, your schedule, and your customers.",
    intro: "Your business cannot afford avoidable downtime. Vero Mechanical brings responsive service, practical planning, and dependable workmanship to commercial spaces across Calgary.",
    services: ["Commercial Heating", "Commercial Air Conditioning", "Ventilation Systems", "Preventative Maintenance"],
    details: "Commercial spaces need mechanical systems that support the people and work inside them. We plan around your operating hours, respond quickly, and keep the details clear for owners and facility teams.",
    benefits: ["Inconsistent temperatures across a building", "Unplanned equipment downtime", "Rising operating costs", "Maintenance that has fallen behind"],
  },
};

const subserviceContent: Record<string, { category: string; title: string; description: string; intro?: string; details?: string; benefits?: string[] }> = {
  "furnace-installation": { category: "heating", title: "Furnace installation", description: "A properly sized, professionally installed furnace gives your home dependable warmth and better efficiency through Calgary winters.", intro: "Furnace installation starts with understanding your home’s heating needs, equipment options, ductwork and controls. Vero Mechanical helps you compare practical choices rather than selecting a system by size or price alone.", details: "We discuss the installation scope, equipment compatibility, venting and thermostat needs before work begins. Professional installation and commissioning help ensure the system is configured for the home.", benefits: ["Planning a new heating system", "Replacing equipment that no longer meets your needs", "Questions about furnace sizing or compatibility", "Coordinating heating with thermostat upgrades"] },
  "furnace-repair": { category: "heating", title: "Furnace repair", description: "When your furnace stops working, our technicians investigate the problem and make a clear recommendation before any work begins.", intro: "No heat, repeated shutdowns, new noises and weak airflow can have different causes. Vero Mechanical starts with your symptoms and the furnace’s condition, then explains the diagnosis and repair options.", details: "A repair visit may involve checking operation, airflow, controls and the components related to the fault. Gas, electrical, combustion and internal mechanical work should be handled by qualified professionals, not attempted as a household DIY repair.", benefits: ["A furnace that will not start", "Cool air or uneven heating", "Frequent cycling or repeated shutdowns", "New sounds, smells or display codes"] },
  "furnace-replacement": { category: "heating", title: "Furnace replacement", description: "Compare practical furnace replacement options for your Calgary home when equipment is aging, unreliable or no longer meeting your heating needs.", intro: "Replacement is not automatically the right answer for every furnace problem. We consider the condition of the equipment, the repair involved, your comfort needs and long-term plans before discussing a new system.", details: "When replacement makes sense, Vero Mechanical helps you understand system sizing, installation requirements, controls and available equipment. The goal is a clear scope of work and an informed decision—not a rushed upgrade.", benefits: ["Frequent repairs or unreliable operation", "A major component failure", "Heating that no longer meets the home’s needs", "Planning a long-term equipment upgrade"] },
  "furnace-tune-up": { category: "heating", title: "Furnace tune-up", description: "A seasonal tune-up helps prepare your furnace for safe, dependable operation through Calgary’s colder months.", intro: "A tune-up is a chance to inspect the heating system before winter demand increases. We review the equipment’s operation and maintenance needs and explain any issues that should be addressed.", details: "Maintenance needs vary by furnace model and condition. Follow the manufacturer’s guidance for filters and service intervals, and arrange an assessment if performance changes. A tune-up does not replace a repair when a fault is already present.", benefits: ["Preparing for winter heating demand", "Maintenance that has fallen behind", "Questions about filter care or airflow", "Checking a system before heavy seasonal use"] },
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
  "humidifier-installation": { category: "air-quality", title: "Humidifier installation", description: "A whole-home humidifier adds balanced moisture during Calgary’s dry winters, helping your home feel more comfortable.", intro: "Dry air, static and household discomfort can prompt questions about humidification. Vero Mechanical reviews the HVAC system and your home’s needs before recommending a whole-home humidifier.", details: "Humidifier installation includes considering equipment compatibility, water supply, drainage where applicable, and controls. Humidity should be balanced to avoid excess condensation, and the equipment needs ongoing care according to its instructions.", benefits: ["Dry indoor air during winter", "Questions about whole-home humidification", "Replacing an existing humidifier", "Balancing moisture without excess condensation"] },
  "filter-upgrade": { category: "air-quality", title: "Filter upgrade", description: "Upgrade your HVAC filter for better everyday filtration and cleaner air without restricting the airflow your system needs." },
  "thermostat-installation-and-repair": { category: "air-quality", title: "Thermostat installation and repair", description: "Get more reliable temperature control with thermostat installation, setup and repair for your Calgary heating and cooling system.", intro: "A thermostat problem can affect how and when heating or cooling equipment runs. We help investigate control issues and choose replacement controls that are compatible with the HVAC system.", details: "Smart and programmable thermostats have different wiring and equipment requirements. Vero Mechanical considers compatibility, setup and schedules so your controls work with the system rather than against it.", benefits: ["A thermostat that does not respond", "Temperature readings that seem incorrect", "Equipment that does not follow the set schedule", "Planning a programmable or smart control upgrade"] },
};

const serviceImages: Record<string, { src: string; alt: string }> = {
  heating: { src: furnaceMaintenancePhoto, alt: "Vero Mechanical technician maintaining a furnace" },
  "air-conditioning": { src: acRepairPhoto, alt: "Vero Mechanical technician repairing an air conditioner" },
  "air-quality": { src: homeServicePhoto, alt: "Vero Mechanical technician visiting a Calgary home" },
};

export function ServicePage() {
  const params = useParams<{ category?: string; subservice?: string }>();
  const subservice = params.subservice ? subserviceContent[params.subservice] : undefined;
  const categoryKey = params.category ?? "";
  const category = serviceContent[categoryKey];
  if (!category || (params.subservice && (!subservice || subservice.category !== categoryKey))) return <NotFound />;
  const title = subservice ? `${subservice.title} in Calgary` : category.title;
  const description = subservice?.description ?? category.description;
  const serviceImage = serviceImages[categoryKey];

  return (
    <div className="min-h-screen bg-background font-sans">
      <SeoHead />
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-primary pb-20 pt-40 text-white md:pb-28">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
          <div className="container relative mx-auto px-4 md:px-6">
            <div className="max-w-3xl">
              <Link href={`/service/${categoryKey}`} className="mb-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-secondary hover:text-white">
                {category.eyebrow}
              </Link>
              <PageHeading fallback={title} className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl" />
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
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{subservice?.intro ?? category.intro}</p>
              {!subservice && (
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {category.services.map((item) => {
                    const entry = Object.entries(subserviceContent).find(([, content]) => content.category === categoryKey && content.title.toLowerCase() === item.toLowerCase());
                    const href = entry ? `/service/${categoryKey}/${entry[0]}` : "/contact";
                    return (
                      <Link key={item} href={href} className="flex items-center gap-3 rounded-2xl border border-border bg-white p-5 font-bold text-primary shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" /> {item}
                      </Link>
                    );
                  })}
                </div>
              )}
              <div className="mt-12 grid gap-10 border-t border-border pt-10 md:grid-cols-2">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">A better answer starts with listening.</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{subservice?.details ?? category.details}</p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">We arrive prepared, communicate clearly, and leave your space cared for. Whether you need an urgent repair or are planning ahead, our goal is a solution that makes sense for your home or business.</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{subservice ? "Why customers call Vero" : "You may need help if..."}</h3>
                  <ul className="mt-5 space-y-4">
                    {(subservice?.benefits ?? category.benefits).map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                        <span>{benefit}</span>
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
              <div className="mt-12 border-t border-border pt-10"><SeoContent /></div>
            </div>
            <div className="space-y-6">
              {serviceImage && (
                <div className="overflow-hidden rounded-3xl shadow-lg">
                  <img src={serviceImage.src} alt={serviceImage.alt} width="1200" height="800" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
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