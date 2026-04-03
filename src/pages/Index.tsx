import { useState } from "react";
import { Link } from "react-router-dom";
import { X, Snowflake, Plug, Sun, Thermometer, Cable, Lightbulb, Building2, ClipboardCheck, Users, Clock, ShieldCheck, PackageOpen, ChevronRight, Star, Phone, MessageCircle } from "lucide-react";
import Layout from "@/components/Layout";
import { useFadeUp } from "@/hooks/use-fade-up";
import { services } from "@/data/services";

const iconMap: Record<string, React.ElementType> = {
  Snowflake, Plug, Sun, Thermometer, Cable, Lightbulb, Building2, ClipboardCheck,
};

function AnnouncementBar() {
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <div className="bg-emerald-dark border-l-4 border-cyan-400 text-emerald-light text-sm py-2 px-4 flex items-center justify-between">
      <span>🟢 Now serving all areas of Karachi — Free installation on selected electronics</span>
      <button onClick={() => setShow(false)} className="text-emerald-light/60 hover:text-emerald-light ml-4"><X size={16} /></button>
    </div>
  );
}

function WhatWeDoStrip() {
  const f = useFadeUp();
  return (
    <div ref={f.ref} className={f.className}>
      <div className="bg-emerald-dark py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex-1">
            <span className="text-emerald-brand text-xs font-bold uppercase tracking-wider">Technical Services</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {["AC Maintenance", "Electrician", "Solar Installation", "Chiller Setup", "House Wiring", "Profile Lighting", "Office Contracts", "Consultancy"].map(t => (
                <span key={t} className="px-3 py-1 rounded-full bg-emerald-brand/20 text-emerald-light text-xs">{t}</span>
              ))}
            </div>
          </div>
          <div className="hidden md:block w-px h-16 bg-emerald-amber/40" />
          <div className="flex-1">
            <span className="text-emerald-amber text-xs font-bold uppercase tracking-wider">Shop & Install</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {["Electronics Delivery", "Open Box Verified", "Free Installation", "Doorstep Demo"].map(t => (
                <span key={t} className="px-3 py-1 rounded-full bg-emerald-amber/20 text-emerald-light text-xs">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const stats = [
    { icon: Users, value: "500+", label: "Jobs Done Monthly" },
    { icon: Clock, value: "48hr", label: "Response Guarantee" },
    { icon: ShieldCheck, value: "100%", label: "Verified Technicians" },
    { icon: PackageOpen, value: "✓", label: "Open Box Promise" },
  ];
  return (
    <section className="bg-emerald-dark dot-pattern relative overflow-hidden">
      <div className="container mx-auto px-4 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-extrabold text-emerald-light leading-tight">
              AC, Solar, Wiring & Electronics —{" "}
              <span className="text-emerald-amber">Booked, Installed, Guaranteed.</span>
            </h1>
            <p className="mt-6 text-emerald-light/70 text-lg max-w-xl leading-relaxed">
              Karachi's only platform where every service comes with verified technicians and every product arrives open-box with free installation.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/book" className="px-8 py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow transition-all">
                Book a Service
              </Link>
              <Link to="/shop" className="px-8 py-3 rounded-full border-2 border-emerald-light/30 text-emerald-light font-heading font-bold hover:border-emerald-amber hover:text-emerald-amber transition-all">
                Explore Shop
              </Link>
            </div>
            <div className="flex items-center gap-3 mt-8">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-9 h-9 rounded-full bg-emerald-brand/60 border-2 border-emerald-dark flex items-center justify-center text-emerald-light text-xs font-bold">
                    {String.fromCharCode(64+i)}
                  </div>
                ))}
              </div>
              <span className="text-emerald-light/60 text-sm">500+ Karachi customers trust us</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4" style={{ animationDelay: "0.2s" }}>
            {stats.map((s) => (
              <div key={s.label} className="bg-emerald-light/5 backdrop-blur-sm border border-emerald-light/10 rounded-xl p-5 card-hover">
                <s.icon size={24} className="text-emerald-amber mb-3" />
                <div className="text-2xl font-heading font-extrabold text-emerald-light">{s.value}</div>
                <div className="text-emerald-light/60 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Open Box Delivery", "Free Installation", "Verified Technicians", "Karachi-Wide", "Same Day Booking", "Doorstep Demo", "500+ Happy Customers", "30-Day Warranty"];
  const text = items.map(i => `${i} · `).join("");
  return (
    <div className="bg-emerald-dark border-y border-emerald-amber/20 py-3 overflow-hidden">
      <div className="animate-marquee whitespace-nowrap text-emerald-amber font-heading font-bold text-sm">
        {text}{text}
      </div>
    </div>
  );
}

function ServicesSection() {
  const f = useFadeUp();
  return (
    <section className="bg-background py-20">
      <div ref={f.ref} className={`container mx-auto px-4 ${f.className}`}>
        <div className="text-center mb-12">
          <span className="text-emerald-brand text-xs font-bold uppercase tracking-wider">What We Offer</span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground mt-2">Every Service, Your Way</h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Available with or without materials across all Karachi areas</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || ClipboardCheck;
            return (
              <div key={service.slug} className="bg-card rounded-xl overflow-hidden shadow-sm card-hover border border-border hover:border-l-4 hover:border-l-emerald-brand transition-all">
                <div className="bg-emerald-dark p-4 flex items-center gap-3">
                  <Icon size={20} className="text-emerald-amber" />
                  <h3 className="text-emerald-light font-heading font-bold text-sm">{service.name}</h3>
                </div>
                <div className="p-4">
                  <p className="text-muted-foreground text-sm mb-3">{service.description}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {service.subServices.map(s => (
                      <span key={s} className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs">{s}</span>
                    ))}
                  </div>
                  <span className="text-xs text-emerald-brand font-medium">With or Without Materials</span>
                  <Link to={`/services/${service.slug}`} className="mt-3 flex items-center gap-1 text-emerald-amber font-heading font-bold text-sm hover:gap-2 transition-all">
                    View Service <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const f = useFadeUp();
  const steps = [
    { num: "01", title: "Book in 60 seconds", desc: "Online, WhatsApp, or call us — takes under a minute" },
    { num: "02", title: "We confirm & assign", desc: "Our team calls to confirm and assigns a verified technician" },
    { num: "03", title: "Done. Pay after.", desc: "Job completed and invoice sent — you pay only when satisfied" },
  ];
  return (
    <section className="bg-emerald-dark dot-pattern py-20">
      <div ref={f.ref} className={`container mx-auto px-4 ${f.className}`}>
        <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-emerald-light text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((s, i) => (
            <div key={i} className="text-center relative">
              <div className="w-16 h-16 rounded-full bg-emerald-amber mx-auto flex items-center justify-center text-emerald-dark font-heading font-extrabold text-xl">{s.num}</div>
              {i < 2 && <div className="hidden md:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-emerald-amber/40" />}
              <h3 className="text-emerald-light font-heading font-bold text-lg mt-4">{s.title}</h3>
              <p className="text-emerald-light/60 text-sm mt-2">{s.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-emerald-light/50 text-sm text-center mt-10 max-w-xl mx-auto italic">
          For electronics orders — delivery agent opens the box, tests the product and installs it before you sign off
        </p>
      </div>
    </section>
  );
}

function ShopPreview() {
  const f = useFadeUp();
  const items = [
    { name: "Inverter Split AC 1.5 Ton", price: "PKR 89,000", slug: "inverter-split-ac-1-5ton" },
    { name: "Solar Panel 550W Mono", price: "PKR 32,000", slug: "solar-panel-550w" },
    { name: "LED Profile Light Set", price: "PKR 12,500", slug: "led-profile-light-set" },
  ];
  return (
    <section className="bg-background py-20">
      <div ref={f.ref} className={`container mx-auto px-4 ${f.className}`}>
        <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground text-center mb-12">Shop & Get It Installed</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map(item => (
            <div key={item.slug} className="bg-card rounded-xl overflow-hidden shadow-sm card-hover border border-border">
              <div className="h-48 bg-muted flex items-center justify-center relative">
                <span className="text-muted-foreground text-sm">Product Image</span>
                <span className="absolute top-3 left-3 px-2 py-1 rounded-full bg-emerald-amber text-emerald-dark text-xs font-bold">Free Install</span>
                <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-emerald-brand text-emerald-light text-xs font-bold">Open Box</span>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-bold text-foreground">{item.name}</h3>
                <p className="text-emerald-amber font-heading font-bold text-lg mt-1">{item.price}</p>
                <Link to={`/shop/${item.slug}`} className="mt-4 block text-center px-4 py-2 rounded-lg bg-emerald-dark text-emerald-light font-heading font-bold text-sm hover:bg-emerald-brand transition-colors">
                  Shop Now
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 bg-emerald-dark rounded-xl p-6 text-center">
          <p className="text-emerald-light font-heading font-bold">
            Every product opened in front of you, tested, and installed — or we take it back.
          </p>
        </div>
        <div className="text-center mt-6">
          <Link to="/shop" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow">
            Explore Full Shop <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const f = useFadeUp();
  const features = [
    { icon: ShieldCheck, name: "Background Checked Technicians", desc: "Every technician is verified, trained and rated by previous customers" },
    { icon: PackageOpen, name: "Open Box Promise", desc: "We open every product at your door and test it before you accept" },
    { icon: Users, name: "Transparent Pricing", desc: "Fixed rates across Karachi, no surprise charges after the job" },
    { icon: Clock, name: "With or Without Materials", desc: "You supply the parts or we handle everything — your choice" },
  ];
  return (
    <section className="bg-emerald-dark dot-pattern py-20">
      <div ref={f.ref} className={`container mx-auto px-4 ${f.className}`}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-emerald-light leading-tight">
              We don't just deliver. We install, verify, and{" "}
              <span className="border-b-4 border-emerald-amber">guarantee.</span>
            </h2>
          </div>
          <div className="space-y-6">
            {features.map((f) => (
              <div key={f.name} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-amber/20 flex items-center justify-center flex-shrink-0">
                  <f.icon size={20} className="text-emerald-amber" />
                </div>
                <div>
                  <h3 className="text-emerald-light font-heading font-bold">{f.name}</h3>
                  <p className="text-emerald-light/60 text-sm mt-1">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const f = useFadeUp();
  const reviews = [
    { quote: "Best AC service in Karachi. They came on time, did a thorough job, and the pricing was exactly what they quoted.", name: "Ahmed K.", location: "DHA", service: "AC Maintenance" },
    { quote: "Got solar panels installed through Emerald Pulse. The team was professional, and the system has been running perfectly.", name: "Fatima S.", location: "Gulshan", service: "Solar Installation" },
    { quote: "Our office AC contract with them has been hassle-free. Monthly maintenance, no surprises, great team.", name: "Hassan R.", location: "Clifton", service: "Office Contract" },
  ];
  return (
    <section className="bg-background py-20">
      <div ref={f.ref} className={`container mx-auto px-4 ${f.className}`}>
        <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground text-center mb-12">Voices of Trust</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-card rounded-xl p-6 shadow-sm card-hover border border-border relative overflow-hidden">
              <div className="absolute top-2 right-4 text-6xl text-emerald-amber/10 font-heading font-extrabold">"</div>
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map(s => <Star key={s} size={16} className="text-emerald-amber fill-emerald-amber" />)}
              </div>
              <p className="text-foreground text-sm leading-relaxed relative z-10">"{r.quote}"</p>
              <div className="mt-4">
                <span className="font-heading font-bold text-foreground">{r.name}</span>
                <div className="flex gap-2 mt-2">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-brand/10 text-emerald-brand text-xs">{r.location}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-amber/10 text-emerald-amber text-xs">{r.service}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  const f = useFadeUp();
  return (
    <section className="bg-emerald-dark dot-pattern py-16">
      <div ref={f.ref} className={`container mx-auto px-4 text-center ${f.className}`}>
        <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-emerald-light mb-8">
          One platform. Every service. All of Karachi.
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="https://wa.me/923000000000" className="px-6 py-3 rounded-full bg-[#25D366] text-card font-heading font-bold flex items-center gap-2">
            <MessageCircle size={18} /> WhatsApp
          </a>
          <Link to="/book" className="px-6 py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow">
            Book Now
          </Link>
          <a href="tel:+923000000000" className="px-6 py-3 rounded-full border-2 border-emerald-light/30 text-emerald-light font-heading font-bold flex items-center gap-2 hover:border-emerald-amber transition-colors">
            <Phone size={18} /> Call Us
          </a>
        </div>
        <p className="text-emerald-light/50 text-sm mt-6">Average response time: under 2 hours</p>
      </div>
    </section>
  );
}

export default function Index() {
  return (
    <Layout>
      <AnnouncementBar />
      <WhatWeDoStrip />
      <Hero />
      <Marquee />
      <ServicesSection />
      <HowItWorks />
      <ShopPreview />
      <WhyChooseUs />
      <Testimonials />
      <CTABanner />
    </Layout>
  );
}
