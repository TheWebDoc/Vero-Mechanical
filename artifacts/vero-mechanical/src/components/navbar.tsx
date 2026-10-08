import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-2" : "bg-white py-3"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" aria-label="Vero Mechanical home" className="flex shrink-0 items-center -ml-1 md:-ml-2">
          <img 
            src="/vero-mechanical-logo.png" 
            alt="Vero Mechanical Heating and Cooling" 
            className="h-20 w-20 object-contain md:h-24 md:w-24"
            width="192"
            height="192"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
           <div className="relative">
             <button
               type="button"
               aria-expanded={servicesOpen}
               onClick={() => setServicesOpen(!servicesOpen)}
               className="flex items-center gap-1 text-foreground hover:text-secondary font-medium transition-colors text-sm uppercase tracking-wider"
             >
               Services <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
             </button>
             {servicesOpen && (
               <div className="absolute left-1/2 top-full mt-5 w-[440px] -translate-x-1/2 rounded-2xl border border-border bg-white p-5 shadow-2xl">
                 <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                   <div>
                     <p className="mb-2 text-xs font-bold uppercase tracking-widest text-destructive">Heating</p>
                     <a href="/service/heating" onClick={() => setServicesOpen(false)} className="block py-1 text-sm font-bold text-primary hover:text-destructive">Heating overview</a>
                     <a href="/service/heating/furnace-installation" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Furnace installation</a>
                     <a href="/service/heating/furnace-repair" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Furnace repair</a>
                     <a href="/service/heating/furnace-replacement" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Furnace replacement</a>
                     <a href="/service/heating/furnace-tune-up" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Furnace tune-up</a>
                     <a href="/service/heating/heating-products" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Heating products</a>
                   </div>
                   <div>
                     <p className="mb-2 text-xs font-bold uppercase tracking-widest text-destructive">Air conditioning</p>
                     <a href="/service/air-conditioning" onClick={() => setServicesOpen(false)} className="block py-1 text-sm font-bold text-primary hover:text-destructive">AC overview</a>
                     <a href="/service/air-conditioning/air-conditioning-installations" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">AC installation</a>
                     <a href="/service/air-conditioning/air-conditioning-repair" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">AC repair</a>
                     <a href="/service/air-conditioning/air-conditioning-tune-ups" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">AC tune-ups</a>
                     <a href="/service/air-conditioning/air-conditioning-products" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">AC products</a>
                   </div>
                   <div>
                     <p className="mb-2 text-xs font-bold uppercase tracking-widest text-destructive">Hot water</p>
                     <a href="/service/hot-water" onClick={() => setServicesOpen(false)} className="block py-1 text-sm font-bold text-primary hover:text-destructive">Hot water overview</a>
                     <a href="/service/hot-water/water-heater-installation" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Water heater installation</a>
                     <a href="/service/hot-water/tankless-water-heater-services" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Tankless water heaters</a>
                     <a href="/service/hot-water/hot-water-heater-repair" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Water heater repair</a>
                     <a href="/service/hot-water/gas-line-repair" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Gas line repair</a>
                   </div>
                   <div>
                     <p className="mb-2 text-xs font-bold uppercase tracking-widest text-destructive">More services</p>
                     <a href="/service/air-quality" onClick={() => setServicesOpen(false)} className="block py-1 text-sm font-bold text-primary hover:text-destructive">Indoor air quality</a>
                      <a href="/service/air-quality/duct-cleaning" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Duct cleaning</a>
                      <a href="/service/air-quality/humidifier-installation" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Humidifier installation</a>
                      <a href="/service/air-quality/filter-upgrade" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Filter upgrade</a>
                      <a href="/service/air-quality/thermostat-installation-and-repair" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Thermostat installation & repair</a>
                      <a href="/service/air-quality/housing-ventilation" onClick={() => setServicesOpen(false)} className="block py-1 text-sm text-slate-600 hover:text-primary">Housing ventilation</a>
                     <a href="/service/commercial-hvac" onClick={() => setServicesOpen(false)} className="block py-1 text-sm font-bold text-primary hover:text-destructive">Commercial HVAC</a>
                  <a href="/contact" onClick={() => setServicesOpen(false)} className="mt-3 block border-t border-border pt-3 text-sm font-bold text-destructive hover:text-primary">Need help now? Contact us →</a>
                   </div>
                 </div>
               </div>
             )}
           </div>
          <a href="#about" className="text-foreground hover:text-secondary font-medium transition-colors text-sm uppercase tracking-wider">About Us</a>
           <a href="/service/commercial-hvac" className="text-foreground hover:text-secondary font-medium transition-colors text-sm uppercase tracking-wider">Commercial</a>
           <a href="/reviews" className="text-foreground hover:text-secondary font-medium transition-colors text-sm uppercase tracking-wider">Reviews</a>
           <a href="/blog" className="text-foreground hover:text-secondary font-medium transition-colors text-sm uppercase tracking-wider">Blog</a>
            <a href="/contact" className="mr-4 whitespace-nowrap text-foreground hover:text-secondary font-medium transition-colors text-sm uppercase tracking-wider">Contact</a>
        </nav>

         <div className="hidden lg:flex items-center gap-8">
           <a href="tel:+14038284420" className="flex items-center gap-2 whitespace-nowrap text-primary font-bold hover:text-secondary transition-colors group">
            <div className="bg-primary/10 p-2 rounded-full group-hover:bg-secondary/20 transition-colors">
              <Phone className="w-4 h-4" />
            </div>
            (403) 828-4420
          </a>
           <Button variant="secondary" className="font-bold shadow-lg shadow-secondary/20 rounded-full px-8" asChild>
             <a href="/contact">Get a Free Quote</a>
           </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-border p-4 shadow-xl flex flex-col gap-4 animate-in slide-in-from-top-2">
           <div className="border-b border-border px-4 py-3">
             <button type="button" onClick={() => setServicesOpen(!servicesOpen)} className="flex w-full items-center justify-between text-left text-lg font-medium">
               Services <ChevronDown className={`h-5 w-5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
             </button>
             {servicesOpen && (
               <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 pb-2">
                 <a href="/service/heating" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-primary">Heating</a>
                 <a href="/service/air-conditioning" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-primary">Air conditioning</a>
                 <a href="/service/heating/furnace-installation" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-600">Furnace installation</a>
                 <a href="/service/air-conditioning/air-conditioning-installations" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-600">AC installation</a>
                 <a href="/service/heating/furnace-replacement" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-600">Furnace replacement</a>
                 <a href="/service/air-conditioning/air-conditioning-tune-ups" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-600">AC tune-ups</a>
                 <a href="/service/heating/furnace-repair" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-600">Furnace repair</a>
                 <a href="/service/air-conditioning/air-conditioning-repair" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-600">AC repair</a>
                 <a href="/service/heating/furnace-tune-up" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-600">Furnace tune-up</a>
                 <a href="/service/hot-water" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-primary">Hot water</a>
                 <a href="/service/air-quality" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-primary">Air quality</a>
                 <a href="/service/commercial-hvac" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-primary">Commercial HVAC</a>
                  <a href="/service/air-quality/duct-cleaning" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-600">Duct cleaning</a>
                  <a href="/service/air-quality/humidifier-installation" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-600">Humidifier installation</a>
                  <a href="/service/air-quality/filter-upgrade" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-600">Filter upgrade</a>
                  <a href="/service/air-quality/thermostat-installation-and-repair" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-600">Thermostat installation & repair</a>
                 <a href="/service/air-quality/housing-ventilation" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-600">Ventilation</a>
                  <a href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-destructive">Contact us →</a>
               </div>
             )}
           </div>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium border-b border-border">About Us</a>
          <a href="#commercial" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium border-b border-border">Commercial</a>
           <a href="/reviews" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium border-b border-border">Reviews</a>
           <a href="/blog" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium border-b border-border">Blog</a>
           <a href="/contact" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium border-b border-border">Contact</a>
          
          <div className="flex flex-col gap-3 mt-4 p-4">
            <a href="tel:+14038284420" className="flex items-center justify-center gap-2 text-primary font-bold text-lg">
              <Phone className="w-5 h-5" />
              (403) 828-4420
            </a>
             <Button variant="secondary" className="w-full font-bold shadow-lg mt-2" asChild>
               <a href="/contact">Get a Free Quote</a>
             </Button>
          </div>
        </div>
      )}
    </header>
  );
}
