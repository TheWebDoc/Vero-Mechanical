import { Star } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Sarah Jenkins",
    location: "SW Calgary",
    text: "Our furnace died on a -30°C night. Vero Mechanical was there within the hour. Not only did they fix it fast, but the technician took the time to explain what went wrong. Absolute lifesavers.",
  },
  {
    name: "David T.",
    location: "Airdrie",
    text: "Had them install a new AC unit before summer. The quote was exact, the crew was incredibly clean (wore booties, cleaned up all debris), and the unit is whisper quiet. Truly professional.",
  },
  {
    name: "The Miller Family",
    location: "NW Calgary",
    text: "We switched to a tankless water heater with Vero. Their pricing was competitive, but it was their communication that won us over. You can tell they actually care about their reputation.",
  }
];

export function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Abstract background shapes */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-3">Client Stories</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6">Built on word of mouth.</h3>
          <p className="text-lg text-white/80">
            We don't just fix equipment; we build relationships. See why Calgary homeowners trust Vero Mechanical.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-2xl relative group hover:bg-white/15 transition-colors"
            >
              <div className="flex gap-1 mb-6 text-secondary">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-white/90 text-lg leading-relaxed mb-8 italic">
                "{review.text}"
              </p>
              <div>
                <p className="font-bold text-white">{review.name}</p>
                <p className="text-sm text-white/60">{review.location}</p>
              </div>
              
              {/* Decorative quote mark */}
              <div className="absolute top-6 right-8 text-6xl text-white/10 font-serif leading-none group-hover:text-white/20 transition-colors">
                "
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
