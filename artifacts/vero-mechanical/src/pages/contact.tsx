import { useState } from "react";
import { CheckCircle2, Mail, Phone, Send } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { submitNetlifyForm } from "@/lib/netlify-form";
import { SeoHead } from "@/components/seo-head";
import { PageHeading, SeoContent } from "@/components/seo-content";

export default function Contact() {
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
    <div className="min-h-screen bg-background font-sans">
      <SeoHead />
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-primary pb-20 pt-40 text-white md:pb-28">
          <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
          <div className="container relative mx-auto px-4 md:px-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">Contact Vero Mechanical</p>
            <PageHeading fallback="Contact Vero Mechanical for Calgary HVAC Service" className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-6xl" />
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">Tell us what is happening and our team will help you find the right next step for your home or business.</p>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="container mx-auto grid gap-12 px-4 md:px-6 lg:grid-cols-[1fr_440px]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-destructive">We’re here to help</p>
              <h2 className="mt-4 text-3xl font-bold text-foreground md:text-5xl">Talk to the Vero team.</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">Whether you need an urgent repair, a seasonal tune-up, or a quote for new equipment, reach out directly. We keep the process clear, practical, and pressure-free.</p>
              <div className="mt-10 space-y-6">
                <a href="tel:+14038284420" className="flex items-start gap-4 text-foreground hover:text-primary">
                  <span className="rounded-xl bg-secondary p-3 text-primary"><Phone className="h-5 w-5" /></span>
                  <span><strong className="block text-lg">(+1) 403 828 4420</strong><small className="text-muted-foreground">Call us anytime for 24/7 service</small></span>
                </a>
                <a href="mailto:Alvaro.hvacservices@gmail.com" className="flex items-start gap-4 text-foreground hover:text-primary">
                  <span className="rounded-xl bg-secondary p-3 text-primary"><Mail className="h-5 w-5" /></span>
                  <span><strong className="block break-all text-lg">Alvaro.hvacservices@gmail.com</strong><small className="text-muted-foreground">Email the Vero Mechanical team</small></span>
                </a>
              </div>
              <div className="mt-12 rounded-2xl border-l-4 border-secondary bg-muted/60 p-6">
                <p className="font-bold text-foreground">Emergency heating or cooling issue?</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Call us directly for the fastest response. We are available 24/7 across Calgary and the surrounding area.</p>
              </div>
              <div className="mt-12"><SeoContent /></div>
            </div>

            <div id="service-request-form" className="scroll-mt-32 rounded-3xl border border-border bg-white p-6 shadow-xl md:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
                  <h3 className="mt-5 text-2xl font-bold text-foreground">Thanks for reaching out.</h3>
                  <p className="mt-3 text-muted-foreground">Your request has been noted. A Vero team member will be in touch shortly.</p>
                  <button type="button" onClick={() => setSubmitted(false)} className="mt-6 text-sm font-bold text-primary underline underline-offset-4">Send another message</button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-foreground">Send us a message</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Complete the form and we’ll follow up with a clear next step.</p>
                  <form name="contact" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={handleSubmit} className="mt-7 space-y-4">
                    <input type="hidden" name="form-name" value="contact" />
                    <div hidden><label>Don’t fill this out: <input name="bot-field" /></label></div>
                    <div className="space-y-1">
                      <label htmlFor="contact-name" className="text-xs font-semibold text-slate-700">Name <span className="text-destructive" aria-hidden="true">*</span><span className="sr-only"> required</span></label>
                      <input required id="contact-name" name="name" placeholder="Your name" aria-label="Your name" className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-secondary/40" />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="contact-phone" className="text-xs font-semibold text-slate-700">Phone number <span className="text-destructive" aria-hidden="true">*</span><span className="sr-only"> required</span></label>
                      <input required id="contact-phone" type="tel" name="phone" placeholder="Phone number" aria-label="Phone number" className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-secondary/40" />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="contact-email" className="text-xs font-semibold text-slate-700">Email address <span className="text-destructive" aria-hidden="true">*</span><span className="sr-only"> required</span></label>
                      <input required id="contact-email" type="email" name="email" placeholder="Email address" aria-label="Email address" className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-secondary/40" />
                    </div>
                    <select name="service" defaultValue="" aria-label="Service needed" className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-500 outline-none focus:border-primary focus:ring-2 focus:ring-secondary/40">
                      <option value="" disabled>What can we help with?</option>
                      <option>Heating and furnace</option><option>Air conditioning</option><option>Hot water</option><option>Indoor air quality</option><option>Commercial HVAC</option><option>Emergency service</option>
                    </select>
                    <textarea name="message" placeholder="Describe the issue, equipment and preferred timing. For a business, include the building type." aria-label="Service details and preferred timing" rows={5} className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-secondary/40" />
                    <Button type="submit" size="lg" disabled={submitting} className="h-12 w-full rounded-xl font-bold">{submitting ? "Sending message..." : "Send message"} <Send className="ml-2 h-4 w-4" /></Button>
                    {submitError && <p role="alert" className="text-sm font-medium text-destructive">We couldn’t send your message. Please call (403) 828-4420 or email the Vero team directly.</p>}
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}