import { Flame, Wind, Droplets, Leaf, Building2, Wrench } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Heating Systems",
    description: "High-efficiency furnace installation, repair, and maintenance to keep your home warm through the harshest Calgary winters.",
    icon: Flame,
    color: "bg-red-50 text-destructive border-red-100",
    iconColor: "text-destructive"
  },
  {
    title: "Air Conditioning",
    description: "Premium AC solutions providing quiet, reliable cooling when the summer heat peaks. Expert sizing and flawless installation.",
    icon: Wind,
    color: "bg-blue-50 text-blue-600 border-blue-100",
    iconColor: "text-blue-600"
  },
  {
    title: "Hot Water",
    description: "Tankless and traditional water heaters. Never run out of hot water again with our precision-engineered plumbing solutions.",
    icon: Droplets,
    color: "bg-cyan-50 text-cyan-600 border-cyan-100",
    iconColor: "text-cyan-600"
  },
  {
    title: "Indoor Air Quality",
    description: "Breathe easier with advanced humidifiers, air purifiers, and ventilation systems designed for your family's health.",
    icon: Leaf,
    color: "bg-green-50 text-green-600 border-green-100",
    iconColor: "text-green-600"
  },
  {
    title: "Commercial HVAC",
    description: "Robust, scalable mechanical systems for businesses. Minimal downtime, maximum efficiency, and dedicated support.",
    icon: Building2,
    color: "bg-primary/5 text-primary border-primary/10",
    iconColor: "text-primary"
  },
  {
    title: "24/7 Emergency",
    description: "Furnace breakdown at 2 AM? Our rapid-response team is always on call to restore your comfort safely and swiftly.",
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
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Mastery over every climate challenge.</h3>
          <p className="text-lg text-muted-foreground">
            From the deep freeze of winter to the peak heat of summer, our comprehensive mechanical services ensure your environment is always perfectly calibrated.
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
                <h4 className="text-xl font-bold text-foreground mb-3">{service.title}</h4>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href={`/service/${service.title === "Heating Systems" ? "heating" : service.title === "Air Conditioning" ? "air-conditioning" : service.title === "Hot Water" ? "hot-water" : service.title === "Indoor Air Quality" ? "air-quality" : service.title === "Commercial HVAC" ? "commercial-hvac" : "heating"}`} className="inline-flex items-center text-sm font-bold text-primary group-hover:text-secondary transition-colors">
                  Learn more <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
