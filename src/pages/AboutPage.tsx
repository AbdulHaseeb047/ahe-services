import { Link } from "react-router-dom";
import { ShieldCheck, Eye, Heart, PackageOpen, Users } from "lucide-react";
import Layout from "@/components/Layout";
import { useFadeUp } from "@/hooks/use-fade-up";

export default function AboutPage() {
  const f1 = useFadeUp();
  const f2 = useFadeUp();

  const values = [
    { icon: Eye, name: "Transparency", desc: "Clear pricing, honest communication, no surprises." },
    { icon: ShieldCheck, name: "Verified Expertise", desc: "Every technician is background-checked and trained." },
    { icon: Heart, name: "Customer First", desc: "Your satisfaction drives every decision we make." },
    { icon: PackageOpen, name: "Open Box Promise", desc: "Every product verified at your doorstep." },
  ];

  const team = [
    { name: "Ali Raza", role: "Founder & CEO", bio: "10+ years in Karachi's service industry." },
    { name: "Sara Khan", role: "Operations Lead", bio: "Manages 200+ technicians across Karachi." },
    { name: "Hassan Ahmed", role: "Tech Lead", bio: "Building the platform that powers it all." },
    { name: "Ayesha Malik", role: "Customer Success", bio: "Making sure every customer is delighted." },
  ];

  return (
    <Layout>
      <section className="bg-emerald-dark dot-pattern py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-emerald-light">Built for Karachi. By Karachi.</h1>
          <p className="text-emerald-light/60 mt-4 max-w-xl mx-auto">We're on a mission to make home and commercial services reliable, transparent, and hassle-free for every Karachi resident.</p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div ref={f1.ref} className={`container mx-auto px-4 ${f1.className}`}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-heading font-extrabold text-foreground mb-4">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Emerald Pulse started with a simple frustration: finding reliable service professionals in Karachi was nearly impossible. Unverified technicians, unclear pricing, and zero accountability plagued the industry.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We built Emerald Pulse to change that. Every technician on our platform is background-checked. Every price is transparent. And every product we deliver comes with our Open Box Promise — verified, installed, and guaranteed at your door.
              </p>
            </div>
            <div className="bg-muted rounded-xl h-64 flex items-center justify-center">
              <span className="text-muted-foreground">Team Photo</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-emerald-dark dot-pattern py-16">
        <div ref={f2.ref} className={`container mx-auto px-4 ${f2.className}`}>
          <h2 className="text-2xl font-heading font-extrabold text-emerald-light text-center mb-10">What We Stand For</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(v => (
              <div key={v.name} className="bg-emerald-light/5 border border-emerald-light/10 rounded-xl p-6 text-center card-hover">
                <v.icon size={32} className="text-emerald-amber mx-auto mb-4" />
                <h3 className="text-emerald-light font-heading font-bold">{v.name}</h3>
                <p className="text-emerald-light/60 text-sm mt-2">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-dark py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-heading font-extrabold text-emerald-light text-center mb-10">Our Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(t => (
              <div key={t.name} className="bg-emerald-light/5 border border-emerald-light/10 rounded-xl p-6 text-center card-hover">
                <div className="w-20 h-20 rounded-full bg-emerald-brand/30 mx-auto mb-4 flex items-center justify-center">
                  <Users size={24} className="text-emerald-amber" />
                </div>
                <h3 className="text-emerald-light font-heading font-bold">{t.name}</h3>
                <p className="text-emerald-amber text-xs font-medium mt-1">{t.role}</p>
                <p className="text-emerald-light/60 text-sm mt-2">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-emerald-amber py-12">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "500+", label: "Jobs Completed" },
            { value: "100%", label: "Verified Technicians" },
            { value: "48hr", label: "Response Time" },
            { value: "All", label: "Karachi Areas" },
          ].map(s => (
            <div key={s.label}>
              <div className="text-3xl font-heading font-extrabold text-emerald-dark">{s.value}</div>
              <div className="text-emerald-dark/70 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background py-16 text-center">
        <h2 className="text-2xl font-heading font-extrabold text-foreground mb-4">Ready to experience the difference?</h2>
        <Link to="/book" className="inline-block px-8 py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow">Book a Service</Link>
      </section>
    </Layout>
  );
}
