import { PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmergencyBanner() {
  return (
    <section className="bg-destructive py-16 relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '30px 30px' }}>
      </div>
      
      <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-white max-w-2xl text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">No Heat? AC Broken? Don't Wait.</h2>
          <p className="text-lg text-white/90">
            Our emergency response team is standing by 24/7. Real people, real solutions, right when you need them most.
          </p>
        </div>
        
        <div className="flex-shrink-0">
          <Button 
            size="lg" 
            variant="secondary" 
            className="h-16 px-8 text-xl rounded-full shadow-2xl shadow-black/20 hover:scale-105 transition-transform"
            asChild
          >
            <a href="tel:+14038284420" className="flex items-center gap-3">
              <PhoneCall className="w-6 h-6 animate-pulse" />
              (403) 828-4420
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
