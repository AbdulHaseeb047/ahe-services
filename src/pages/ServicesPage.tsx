import { useState } from "react";
import { Link } from "react-router-dom";
import { Snowflake, Plug, Sun, Thermometer, Cable, Lightbulb, Building2, ClipboardCheck, ChevronRight, Check, X as XIcon } from "lucide-react";
import Layout from "@/components/Layout";
import { useFadeUp } from "@/hooks/use-fade-up";
import { services } from "@/data/services";

const iconMap: Record<string, React.ElementType> = {
  Snowflake, Plug, Sun, Thermometer, Cable, Lightbulb, Building2, ClipboardCheck,
};

const categories = ["All Services", "Installation", "Maintenance", "Contracts", "Consultancy"];

export default function ServicesPage() {
  const [cat, setCat] = useState("All Services");
  const f = useFadeUp();
  const f2 = useFadeUp();
  const f3 = useFadeUp();

  const filtered = cat === "All Services" ? services : services.filter(s => s.category === cat);

  return (
    <Layout>
      {/* Header */}
      <section className="bg-emerald-dark dot-pattern py-16">
        <div className="container mx-auto px-4">
          <div className="text-emerald-light/60 text-sm mb-2">
            <Link to="/" className="hover:text-emerald-amber">Home</Link> → Services
          </div>
          <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-emerald-light">Our Services</h1>
          <p className="text-emerald-light/60 mt-3 max-w-xl">Every service available with or without materials, backed by verified Karachi technicians</p>
        </div>
      </section>

      {/* Filter */}
      <div className="sticky top-16 z-30 bg-card border-b border-emerald-brand/20">
        <div className="container mx-auto px-4 py-3 flex gap-2 overflow-x-auto">
          {categories.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm font-heading font-bold whitespace-nowrap transition-all ${
                cat === c ? "bg-emerald-brand text-emerald-light" : "bg-muted text-muted-foreground hover:bg-emerald-brand/10"
              }`}>{c}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="bg-background py-16">
        <div ref={f.ref} className={`container mx-auto px-4 ${f.className}`}>
          <span className="text-emerald-brand text-xs font-bold uppercase tracking-wider">Technical Services</span>
          <h2 className="text-2xl font-heading font-extrabold text-foreground mt-2 mb-8">Installation, Maintenance & Contracts</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(service => {
              const Icon = iconMap[service.icon] || ClipboardCheck;
              return (
                <Link key={service.slug} to={`/services/${service.slug}`} className="bg-card rounded-xl overflow-hidden shadow-sm card-hover border border-border hover:border-l-4 hover:border-l-emerald-brand transition-all group">
                  <div className="bg-emerald-dark p-5 flex items-center gap-3">
                    <Icon size={24} className="text-emerald-amber" />
                    <h3 className="text-emerald-light font-heading font-bold">{service.name}</h3>
                  </div>
                  <div className="p-5">
                    <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {service.subServices.map(s => (
                        <span key={s} className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs">{s}</span>
                      ))}
                    </div>
                    <span className="text-xs text-emerald-brand font-medium">With or Without Materials</span>
                    <div className="mt-3 flex items-center gap-1 text-emerald-amber font-heading font-bold text-sm group-hover:gap-2 transition-all">
                      View Service <ChevronRight size={16} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Most booked */}
      <div className="bg-emerald-amber py-3 text-center">
        <span className="text-emerald-dark font-heading font-bold text-sm">⭐ Most booked this month: AC Maintenance · Solar Installation · House Wiring</span>
      </div>

      {/* Comparison */}
      <section className="bg-emerald-dark dot-pattern py-16">
        <div ref={f2.ref} className={`container mx-auto px-4 ${f2.className}`}>
          <h2 className="text-3xl font-heading font-extrabold text-emerald-light text-center mb-12">Why book through Emerald Pulse?</h2>
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="space-y-3">
              <h3 className="text-emerald-light/60 font-heading font-bold text-center mb-4">Other Services</h3>
              {["No upfront pricing", "Unverified technicians", "No material options", "No guarantee", "Blind delivery"].map(i => (
                <div key={i} className="flex items-center gap-2 text-red-400 text-sm"><XIcon size={16} /> {i}</div>
              ))}
            </div>
            <div className="flex items-center justify-center">
              <span className="text-emerald-amber font-heading font-extrabold text-2xl">VS</span>
            </div>
            <div className="space-y-3">
              <h3 className="text-emerald-amber font-heading font-bold text-center mb-4">Emerald Pulse</h3>
              {["Transparent pricing", "Background checked", "With or without materials", "30-day warranty", "Open box demo"].map(i => (
                <div key={i} className="flex items-center gap-2 text-emerald-brand text-sm"><Check size={16} /> {i}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* B2B */}
      <section className="bg-background py-16">
        <div ref={f3.ref} className={`container mx-auto px-4 ${f3.className}`}>
          <h2 className="text-2xl font-heading font-extrabold text-foreground text-center mb-8">Running an office, mall, or building?</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="bg-card rounded-xl p-6 border border-border card-hover text-center">
              <Building2 size={32} className="text-emerald-brand mx-auto mb-3" />
              <h3 className="font-heading font-bold text-foreground">Office AC Contract</h3>
              <Link to="/book" className="mt-4 inline-block px-5 py-2 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold text-sm">Get a Quote</Link>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border card-hover text-center">
              <Cable size={32} className="text-emerald-brand mx-auto mb-3" />
              <h3 className="font-heading font-bold text-foreground">Building Wiring Contract</h3>
              <Link to="/book" className="mt-4 inline-block px-5 py-2 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold text-sm">Get a Quote</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="bg-emerald-dark py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-heading font-extrabold text-emerald-light mb-4">Not sure which service you need?</h2>
          <Link to="/book" className="inline-block px-8 py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow">Book Free Consultation</Link>
          <p className="text-emerald-light/50 text-sm mt-4">Available Mon–Sat, 9am–7pm</p>
        </div>
      </section>
    </Layout>
  );
}
