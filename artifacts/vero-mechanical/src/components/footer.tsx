import { Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <img 
              src="https://veromechanical.ca/wp-content/themes/veromechanical/images/logo.png" 
              alt="Vero Mechanical Logo" 
              className="h-12 object-contain mb-6"
            />
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Premium heating, cooling, and mechanical solutions for Calgary's most discerning homeowners and businesses.
            </p>
            <div className="flex space-x-4">
              {/* Social placeholders if needed, kept clean for now */}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground text-lg mb-6">Services</h4>
            <ul className="space-y-3 text-muted-foreground">
               <li><a href="/service/heating" className="hover:text-primary transition-colors">Heating Installation</a></li>
               <li><a href="/service/air-conditioning" className="hover:text-primary transition-colors">Air Conditioning</a></li>
               <li><a href="/service/hot-water" className="hover:text-primary transition-colors">Water Heaters</a></li>
               <li><a href="/service/air-quality" className="hover:text-primary transition-colors">Indoor Air Quality</a></li>
               <li><a href="/service/commercial-hvac" className="hover:text-primary transition-colors">Commercial HVAC</a></li>
               <li><a href="/contact" className="hover:text-primary transition-colors text-destructive font-medium">24/7 Emergency Service</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-foreground text-lg mb-6">Company</h4>
            <ul className="space-y-3 text-muted-foreground">
                <li><a href="/#about" className="hover:text-primary transition-colors">About Us</a></li>
               <li><a href="/#reviews" className="hover:text-primary transition-colors">Testimonials</a></li>
               <li><a href="/blog" className="hover:text-primary transition-colors">Blog</a></li>
               <li><a href="mailto:Alvaro.hvacservices@gmail.com?subject=Career%20opportunities" className="hover:text-primary transition-colors">Careers</a></li>
               <li><a href="/contact" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-foreground text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-muted-foreground mb-6">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                 <span>4409 Valiant Drive NW<br/>Calgary, AB, Canada</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+14038284420" className="hover:text-primary transition-colors font-medium">
                   (+1) 403 828 4420
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                 <a href="mailto:Alvaro.hvacservices@gmail.com" className="hover:text-primary transition-colors break-all">
                   Alvaro.hvacservices@gmail.com
                </a>
              </li>
            </ul>
             <Button className="w-full font-bold" asChild><a href="/contact">Request a Quote</a></Button>
          </div>

        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Vero Mechanical. All rights reserved.</p>
          <p>Crafted with precision.</p>
        </div>
      </div>
    </footer>
  );
}
