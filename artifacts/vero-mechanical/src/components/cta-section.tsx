import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="bg-white rounded-3xl p-8 md:p-16 border border-border shadow-xl max-w-5xl mx-auto text-center relative overflow-hidden">
          
          {/* Decorative accents */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Ready to elevate your comfort?
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Get a transparent, no-obligation quote for your next installation or schedule an expert service call today.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button size="lg" className="h-14 px-8 text-lg font-bold w-full sm:w-auto shadow-lg shadow-primary/20" asChild>
                <a href="/contact">Book a Consultation <ArrowRight className="ml-2 w-5 h-5" /></a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold w-full sm:w-auto" asChild>
                <a href="tel:+14038284420">Call (403) 828-4420</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
