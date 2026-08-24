import { Button } from "@/components/ui/button";
import { ArrowRight, Star, ShieldCheck, Clock } from "lucide-react";
import heroBg from "@assets/hero-bg.jpg";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Premium home in Calgary" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              Calgary's Premier HVAC Experts
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
              Total Comfort, <br />
              <span className="text-secondary relative">
                Zero Compromise.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="transparent" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl font-light leading-relaxed">
              Family-owned and relentlessly professional. We deliver expert heating, cooling, and air quality solutions for Calgary homes that demand the best.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" variant="secondary" className="font-bold rounded-full group h-14">
                Get Your Free Quote
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white/30 hover:bg-white hover:text-primary font-bold rounded-full h-14">
                Explore Services
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/15">
              <div className="flex items-center gap-3">
                <div className="bg-secondary p-2 rounded-lg text-primary">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div className="text-white">
                  <p className="font-bold leading-none">5.0 Star Rated</p>
                  <p className="text-xs text-white/60 mt-1">Calgary & Area</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-secondary p-2 rounded-lg text-primary">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-white">
                  <p className="font-bold leading-none">24/7 Service</p>
                  <p className="text-xs text-white/60 mt-1">Ready when you need</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-secondary p-2 rounded-lg text-primary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-white">
                  <p className="font-bold leading-none">Fully Licensed</p>
                  <p className="text-xs text-white/60 mt-1">& Insured Experts</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
