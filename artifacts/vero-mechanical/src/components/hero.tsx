import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, ShieldCheck, Clock, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import heroBg from "@/assets/vero-team.webp";
import { motion } from "framer-motion";
import { submitNetlifyForm } from "@/lib/netlify-form";

export function Hero() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError(false);
    try {
      await submitNetlifyForm(event.currentTarget, "contact");
      setSubmitted(true);
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="relative flex items-center overflow-hidden pb-16 pt-28 md:pb-20 md:pt-36">
      {/* Full-bleed background image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Vero Mechanical team in Calgary" 
          className="w-full h-full object-cover"
          width="1600"
          height="1067"
          fetchPriority="high"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
          <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="hero-copy-shadow inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-white mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              Calgary's Premier HVAC Experts
            </div>
            
            <h1 className="hero-copy-shadow max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-6xl lg:text-7xl">
              Calgary Furnace Repair and <span className="text-secondary">HVAC Services</span>
            </h1>
            <a href="tel:+14038284420" className="mt-5 inline-flex rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-primary/90">
              No heat? Call 24/7: (403) 828-4420
            </a>
            
            <p className="hero-copy-shadow mb-10 max-w-2xl text-lg font-light leading-relaxed text-white md:text-xl">
              Vero Mechanical provides HVAC, plumbing, piping, installation, maintenance, and repair for Calgary homeowners, commercial properties, and industrial customers.
            </p>
            
            <div className="mb-10 flex flex-col gap-4 sm:flex-row">
              <a href="#contact" className="inline-flex h-14 items-center justify-center rounded-full bg-secondary px-7 font-bold text-primary shadow-lg shadow-secondary/20 transition-transform hover:-translate-y-0.5">
                Request Service or a Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a href="#services" className="inline-flex h-14 items-center justify-center rounded-full bg-primary px-7 font-bold text-white shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5 hover:bg-primary/90">
                Explore Services
              </a>
            </div>
            
            <div className="hero-copy-shadow grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="bg-secondary p-2 rounded-lg text-primary">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div className="text-white">
                  <p className="font-bold leading-none">5.0 Star Rated</p>
                  <p className="text-xs text-white/60 mt-1">Calgary & Area</p>
                </div>
              </div>
              <div className="flex min-w-0 items-center gap-3">
                <div className="bg-secondary p-2 rounded-lg text-primary">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-white">
                  <p className="font-bold leading-none">24/7 Service</p>
                  <p className="text-xs text-white/60 mt-1">Ready when you need</p>
                </div>
              </div>
              <div className="flex min-w-0 items-center gap-3">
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

          <motion.div
            id="contact"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-3xl border border-white/15 bg-white p-6 text-primary shadow-2xl shadow-black/20 sm:p-8"
          >
            <div className="mb-6">
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-destructive">Let’s get you comfortable</p>
              <h2 className="text-2xl font-bold leading-tight sm:text-3xl">Tell us what you need.</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">We’ll get back to you quickly with a clear next step and no pressure.</p>
            </div>

            {submitted ? (
              <div className="rounded-2xl bg-primary/5 p-6 text-center">
                <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-green-600" />
                <h3 className="font-bold">Thanks — we got your request.</h3>
                <p className="mt-2 text-sm text-slate-600">A Vero Mechanical team member will be in touch shortly.</p>
                <button type="button" onClick={() => setSubmitted(false)} className="mt-4 text-sm font-bold text-primary underline underline-offset-4">Send another request</button>
              </div>
            ) : (
              <form name="contact" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={handleSubmit} className="space-y-3">
                <input type="hidden" name="form-name" value="contact" />
                <div hidden><label>Don’t fill this out: <input name="bot-field" /></label></div>
                <div className="space-y-1">
                  <label htmlFor="quote-name" className="text-xs font-semibold text-slate-700">Name <span className="text-destructive" aria-hidden="true">*</span><span className="sr-only"> required</span></label>
                  <input required id="quote-name" name="name" placeholder="Your name" aria-label="Your name" className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-secondary/40" />
                </div>
                <div className="space-y-1">
                  <label htmlFor="quote-phone" className="text-xs font-semibold text-slate-700">Phone number <span className="text-destructive" aria-hidden="true">*</span><span className="sr-only"> required</span></label>
                  <input required id="quote-phone" type="tel" name="phone" placeholder="Phone number" aria-label="Phone number" className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-secondary/40" />
                </div>
                <div className="space-y-1">
                  <label htmlFor="quote-email" className="text-xs font-semibold text-slate-700">Email address <span className="text-destructive" aria-hidden="true">*</span><span className="sr-only"> required</span></label>
                  <input required id="quote-email" type="email" name="email" placeholder="Email address" aria-label="Email address" className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-secondary/40" />
                </div>
                <select name="service" aria-label="Service needed" defaultValue="" className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-500 outline-none transition focus:border-primary focus:ring-2 focus:ring-secondary/40">
                  <option value="" disabled>What can we help with?</option>
                  <option>Heating & furnace</option>
                  <option>Air conditioning</option>
                  <option>Hot water</option>
                  <option>Indoor air quality</option>
                  <option>Commercial HVAC</option>
                  <option>Emergency service</option>
                </select>
                <textarea name="message" placeholder="Anything else we should know?" aria-label="Anything else we should know?" rows={3} className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-secondary/40" />
                <Button type="submit" size="lg" disabled={submitting} className="h-12 w-full rounded-xl font-bold shadow-lg shadow-primary/20">
                  {submitting ? "Sending request..." : "Request a Free Quote"}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
                {submitError && <p role="alert" className="text-sm font-medium text-destructive">We couldn’t send your request. Please call (403) 828-4420 or email the Vero team directly.</p>}
              </form>
            )}

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
              <a href="tel:+14038284420" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-primary/15 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white">
                Contact Us
              </a>
              <a href="sms:+14038284420" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-secondary text-sm font-bold text-primary transition-transform hover:-translate-y-0.5">
                <MessageSquare className="h-4 w-4" />
                Text Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
