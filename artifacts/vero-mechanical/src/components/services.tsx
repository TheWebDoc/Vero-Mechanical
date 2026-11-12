import { Flame, Wind, Droplets, Leaf, Building2, Wrench } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Furnace Repair",
    description: "For no heat, unreliable startup, unusual noises or short cycling. Arrange a diagnosis before deciding which repair your Calgary home needs.",
    href: "/service/heating/furnace-repair",
    icon: Wrench,
    color: "bg-red-50 text-destructive border-red-100",
    iconColor: "text-destructive"
  },
  {
    title: "Furnace Installation",
    description: "Planning a new heating system? Start with an assessment of heating demand, sizing, ductwork and controls before choosing equipment.",
    href: "/service/heating/furnace-installation",
    icon: Flame,
    color: "bg-red-50 text-destructive border-red-100",
    iconColor: "text-destructive"
  },
  {
    title: "Furnace Replacement",
    description: "Consider replacement when breakdowns recur, major repairs arise or comfort remains inconsistent. Compare equipment condition and the full installation scope.",
    href: "/service/heating/furnace-replacement",
    icon: Flame,
    color: "bg-red-50 text-destructive border-red-100",
    iconColor: "text-destructive"
  },
  {
    title: "Furnace Tune-Ups",
    description: "For a working furnace that needs seasonal care. Review operation, filters and airflow before sustained Calgary heating demand; report active faults when booking.",
    href: "/service/heating/furnace-tune-up",
    icon: Flame,
    color: "bg-red-50 text-destructive border-red-100",
    iconColor: "text-destructive"
  },
  {
    title: "Air Conditioning",
    description: "For warm air, weak cooling, seasonal maintenance or a planned AC installation. Discuss the symptoms and equipment options suited to your property.",
    href: "/service/air-conditioning",
    icon: Wind,
    color: "bg-blue-50 text-blue-600 border-blue-100",
    iconColor: "text-blue-600"
  },
  {
    title: "Hot Water",
    description: "Tank and tankless water-heater support when hot water is inconsistent, equipment leaks or you are planning a replacement.",
    href: "/service/hot-water",
    icon: Droplets,
    color: "bg-cyan-50 text-cyan-600 border-cyan-100",
    iconColor: "text-cyan-600"
  },
  {
    title: "Indoor Air Quality",
    description: "Discuss dry air, dust, stale rooms and humidity concerns with filtration, ventilation and humidification options matched to the HVAC system.",
    href: "/service/air-quality",
    icon: Leaf,
    color: "bg-green-50 text-green-600 border-green-100",
    iconColor: "text-green-600"
  },
  {
    title: "Commercial HVAC",
    description: "Assessments, repairs and maintenance for heating, cooling and ventilation concerns in Calgary offices, retail spaces and other facilities.",
    href: "/service/commercial-hvac",
    icon: Building2,
    color: "bg-primary/5 text-primary border-primary/10",
    iconColor: "text-primary"
  },
  {
    title: "24/7 Emergency",
    description: "No heat or an urgent equipment concern? Call to explain the situation and confirm current availability. Suspected gas or carbon monoxide requires emergency assistance first.",
    href: "tel:+14038284420",
    icon: Wrench,
    color: "bg-amber-50 text-amber-600 border-amber-100",
    iconColor: "text-amber-600"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Our Expertise</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Calgary HVAC Services</h2>
          <p className="text-lg text-muted-foreground">
            Find the right next step for a repair, seasonal maintenance or new equipment. Explore heating and cooling services for Calgary homes and businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 border ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${service.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href={service.href.startsWith("/") ? `${import.meta.env.BASE_URL.replace(/\/$/, "")}${service.href}` : service.href} className="inline-flex items-center text-sm font-bold text-primary group-hover:text-secondary transition-colors">
                  {service.href.startsWith("tel:") ? "Call for emergency help" : `Explore ${service.title.toLowerCase()}`} <span aria-hidden="true" className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
