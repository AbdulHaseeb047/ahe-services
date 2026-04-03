import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, Mail, MapPin, Clock, Check } from "lucide-react";
import Layout from "@/components/Layout";
import { karachiAreas } from "@/data/services";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Layout>
      <section className="bg-emerald-dark dot-pattern py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-emerald-light">Get in Touch</h1>
          <p className="text-emerald-light/60 mt-3">We respond within 2 hours. Available Mon–Sat, 9am–7pm</p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              {submitted ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-emerald-brand mx-auto flex items-center justify-center mb-4">
                    <Check size={32} className="text-emerald-light" />
                  </div>
                  <h2 className="text-2xl font-heading font-extrabold text-foreground">Message Sent!</h2>
                  <p className="text-muted-foreground mt-2">We'll get back to you within 2 hours.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <input placeholder="Your Name" className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
                  <input placeholder="Phone Number" className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
                  <input placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
                  <select className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground">
                    <option value="">Subject...</option>
                    <option>Book a Service</option>
                    <option>Get a Quote</option>
                    <option>Corporate Inquiry</option>
                    <option>Other</option>
                  </select>
                  <textarea placeholder="Your Message" rows={4} className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground resize-none" />
                  <button onClick={() => setSubmitted(true)} className="w-full py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow">
                    Send Message
                  </button>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="space-y-4">
              {[
                { icon: MessageCircle, label: "WhatsApp", value: "+92 300 000 0000", action: "Chat Now", href: "https://wa.me/923000000000", color: "bg-[#25D366]" },
                { icon: Phone, label: "Phone", value: "+92 300 000 0000", action: "Call Now", href: "tel:+923000000000", color: "bg-emerald-brand" },
                { icon: Mail, label: "Email", value: "hello@emeraldpulse.pk", action: null, href: null, color: "" },
                { icon: MapPin, label: "Address", value: "Karachi, Pakistan", action: null, href: null, color: "" },
                { icon: Clock, label: "Hours", value: "Mon–Sat 9am–7pm", action: null, href: null, color: "" },
              ].map(c => (
                <div key={c.label} className="bg-card rounded-xl p-5 border border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <c.icon size={20} className="text-emerald-brand" />
                    <div>
                      <span className="text-xs text-muted-foreground">{c.label}</span>
                      <p className="font-heading font-bold text-foreground text-sm">{c.value}</p>
                    </div>
                  </div>
                  {c.action && c.href && (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className={`px-4 py-2 rounded-full ${c.color} text-emerald-light font-heading font-bold text-xs`}>
                      {c.action}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-emerald-dark dot-pattern py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-heading font-extrabold text-emerald-light mb-6">Areas We Serve</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {karachiAreas.map(a => (
              <span key={a} className="px-3 py-1.5 rounded-full bg-emerald-light/10 text-emerald-light text-sm">
                <MapPin size={12} className="inline mr-1" />{a}
              </span>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
