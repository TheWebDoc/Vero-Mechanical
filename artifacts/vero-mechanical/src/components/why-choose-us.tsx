import { CheckCircle2 } from "lucide-react";
import teamPhoto from "@/assets/vero-service-team.webp";
import { motion } from "framer-motion";

const reasons = [
  {
    title: "Family-Owned Pride",
    description: "We aren't a faceless corporation. Every job carries our family name, meaning the quality of our work is personal."
  },
  {
    title: "Transparent Pricing",
    description: "No hidden fees, no surprise upcharges. We provide clear, detailed quotes before any work begins."
  },
  {
    title: "Uncompromising Craft",
    description: "Our installations are meticulous. We believe that what you can't see behind the walls should be as perfect as what you can."
  },
  {
    title: "Calgary Focused",
    description: "We understand local building codes, extreme temperature swings, and the specific needs of Albertan homes."
  }
];

export function WhyChooseUs() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] md:aspect-square lg:aspect-[4/5] shadow-2xl">
              <img 
                src={teamPhoto} 
                alt="Vero Mechanical team outdoors in Calgary" 
                className="w-full h-full object-cover"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-8 -right-8 md:-right-12 bg-white p-6 rounded-2xl shadow-xl border border-border max-w-[240px]">
              <div className="text-secondary font-bold text-5xl mb-2">15+</div>
              <p className="text-foreground font-medium leading-tight">Years of combined industry expertise.</p>
            </div>
          </motion.div>

          <div className="lg:pl-8 mt-12 lg:mt-0">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">The Vero Difference</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Craftsmanship isn't a buzzword. It's our baseline.
            </h3>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              When you invite us into your home, you're trusting us with your family's comfort and safety. We honor that trust through rigorous training, premium parts, and a refusal to cut corners.
            </p>

            <div className="space-y-8">
              {reasons.map((reason, i) => (
                <motion.div 
                  key={reason.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground mb-2">{reason.title}</h4>
                    <p className="text-muted-foreground">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
