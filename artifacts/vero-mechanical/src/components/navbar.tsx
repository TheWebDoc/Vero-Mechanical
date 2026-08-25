import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-white py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <img 
            src="https://veromechanical.ca/wp-content/themes/veromechanical/images/logo.png" 
            alt="Vero Mechanical Logo" 
            className="h-10 md:h-12 object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
           <a href="#services" className="text-foreground hover:text-secondary font-medium transition-colors text-sm uppercase tracking-wider">Services</a>
          <a href="#about" className="text-foreground hover:text-secondary font-medium transition-colors text-sm uppercase tracking-wider">About Us</a>
           <a href="/service/commercial-hvac" className="text-foreground hover:text-secondary font-medium transition-colors text-sm uppercase tracking-wider">Commercial</a>
          <a href="#reviews" className="text-foreground hover:text-secondary font-medium transition-colors text-sm uppercase tracking-wider">Reviews</a>
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a href="tel:+14038284420" className="flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors group">
            <div className="bg-primary/10 p-2 rounded-full group-hover:bg-secondary/20 transition-colors">
              <Phone className="w-4 h-4" />
            </div>
            (403) 828-4420
          </a>
          <Button variant="secondary" className="font-bold shadow-lg shadow-secondary/20 rounded-full px-8">
            Get a Free Quote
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
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium border-b border-border">Services</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium border-b border-border">About Us</a>
          <a href="#commercial" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium border-b border-border">Commercial</a>
          <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-lg font-medium border-b border-border">Reviews</a>
          
          <div className="flex flex-col gap-3 mt-4 p-4">
            <a href="tel:+14038284420" className="flex items-center justify-center gap-2 text-primary font-bold text-lg">
              <Phone className="w-5 h-5" />
              (403) 828-4420
            </a>
            <Button variant="secondary" className="w-full font-bold shadow-lg mt-2">
              Get a Free Quote
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
