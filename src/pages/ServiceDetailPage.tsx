import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Snowflake, Plug, Sun, Thermometer, Cable, Lightbulb, Building2, ClipboardCheck, Check, ChevronRight, Phone, MessageCircle, MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import { useFadeUp } from "@/hooks/use-fade-up";
import { services, karachiAreas, type ServiceData } from "@/data/services";

const iconMap: Record<string, React.ElementType> = {
  Snowflake, Plug, Sun, Thermometer, Cable, Lightbulb, Building2, ClipboardCheck,
};

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find(s => s.slug === slug);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [withMaterials, setWithMaterials] = useState(true);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const f1 = useFadeUp();
  const f2 = useFadeUp();
  const f3 = useFadeUp();

  if (!service) return <Layout><div className="container mx-auto px-4 py-32 text-center"><h1 className="text-2xl font-heading font-bold">Service not found</h1><Link to="/services" className="text-emerald-brand mt-4 inline-block">← Back to Services</Link></div></Layout>;

  const Icon = iconMap[service.icon] || ClipboardCheck;
  const related = services.filter(s => s.slug !== slug).slice(0, 3);

  return (
    <Layout>
      {/* Header */}
      <section className="bg-emerald-dark dot-pattern py-16">
        <div className="container mx-auto px-4">
          <div className="text-emerald-light/60 text-sm mb-4">
            <Link to="/" className="hover:text-emerald-amber">Home</Link> → <Link to="/services" className="hover:text-emerald-amber">Services</Link> → {service.name}
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-emerald-light">{service.name}</h1>
              <p className="text-emerald-light/70 mt-4 text-lg">{service.description}</p>
              <div className="flex flex-wrap gap-4 mt-6">
                <Link to="/book" className="px-8 py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow">Book This Service</Link>
                <Link to="/contact" className="px-8 py-3 rounded-full border-2 border-emerald-light/30 text-emerald-light font-heading font-bold hover:border-emerald-amber transition-colors">Get a Quote</Link>
              </div>
            </div>
            <div className="bg-emerald-light/5 backdrop-blur-sm border border-emerald-light/10 rounded-xl p-8 flex items-center justify-center">
              <Icon size={80} className="text-emerald-amber/50" />
            </div>
          </div>
        </div>
      </section>

      {/* Overview pills */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4 flex flex-wrap gap-4">
          {[
            { label: "Duration", value: service.duration },
            { label: "Coverage", value: service.coverage },
            { label: "Materials", value: service.materials },
            { label: "Guarantee", value: service.guarantee },
          ].map(p => (
            <div key={p.label} className="px-4 py-2 rounded-full bg-muted text-sm">
              <span className="text-muted-foreground">{p.label}: </span>
              <span className="font-heading font-bold text-foreground">{p.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Variants */}
      <section className="bg-background py-16">
        <div ref={f1.ref} className={`container mx-auto px-4 ${f1.className}`}>
          <h2 className="text-2xl font-heading font-extrabold text-foreground mb-8">Choose Your Service Type</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.variants.map((v, i) => (
              <button key={i} onClick={() => setSelectedVariant(i)}
                className={`text-left p-5 rounded-xl border-2 transition-all card-hover ${
                  selectedVariant === i ? "border-emerald-amber bg-emerald-amber/5 shadow-lg" : "border-border bg-card"
                }`}>
                <h3 className="font-heading font-bold text-foreground">{v.name}</h3>
                <p className="text-muted-foreground text-sm mt-1">{v.description}</p>
                <p className="text-emerald-amber font-heading font-bold mt-3">{v.price}</p>
                <span className="mt-3 inline-block px-4 py-2 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold text-sm">Book This</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Included */}
      <section className="bg-emerald-dark dot-pattern py-16">
        <div ref={f2.ref} className={`container mx-auto px-4 ${f2.className}`}>
          <h2 className="text-2xl font-heading font-extrabold text-emerald-light mb-8">What's Included</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {service.included.map(item => (
              <div key={item} className="flex items-center gap-3 bg-emerald-light/5 rounded-lg p-4">
                <Check size={18} className="text-emerald-amber flex-shrink-0" />
                <span className="text-emerald-light text-sm">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-emerald-amber/10 border border-emerald-amber/30 rounded-xl p-4 text-center">
            <span className="text-emerald-amber font-heading font-bold text-sm">Need something custom? <Link to="/contact" className="underline">Contact us</Link></span>
          </div>
        </div>
      </section>

      {/* Materials toggle */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-heading font-extrabold text-foreground mb-8 text-center">With or Without Materials</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <button onClick={() => setWithMaterials(true)}
              className={`p-6 rounded-xl border-2 transition-all text-left ${withMaterials ? "border-emerald-brand bg-emerald-brand/5" : "border-border"}`}>
              <h3 className="font-heading font-bold text-foreground text-lg">With Materials</h3>
              <p className="text-muted-foreground text-sm mt-2">We source and bring all required materials. Hassle-free experience.</p>
            </button>
            <button onClick={() => setWithMaterials(false)}
              className={`p-6 rounded-xl border-2 transition-all text-left ${!withMaterials ? "border-emerald-brand bg-emerald-brand/5" : "border-border"}`}>
              <h3 className="font-heading font-bold text-foreground text-lg">Without Materials</h3>
              <p className="text-muted-foreground text-sm mt-2">You provide the materials, we provide the expertise. Save on costs.</p>
            </button>
          </div>
        </div>
      </section>

      {/* Service zones */}
      <section className="bg-emerald-dark dot-pattern py-16">
        <div ref={f3.ref} className={`container mx-auto px-4 text-center ${f3.className}`}>
          <h2 className="text-2xl font-heading font-extrabold text-emerald-light mb-6">Karachi Service Zones</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {karachiAreas.map(a => (
              <span key={a} className="px-3 py-1.5 rounded-full bg-emerald-light/10 text-emerald-light text-sm flex items-center gap-1">
                <MapPin size={12} /> {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-heading font-extrabold text-foreground mb-8">Related Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map(s => {
              const SIcon = iconMap[s.icon] || ClipboardCheck;
              return (
                <Link key={s.slug} to={`/services/${s.slug}`} className="bg-card rounded-xl p-5 border border-border card-hover flex items-center gap-4">
                  <SIcon size={24} className="text-emerald-amber flex-shrink-0" />
                  <div>
                    <h3 className="font-heading font-bold text-foreground">{s.name}</h3>
                    <span className="text-emerald-amber text-sm flex items-center gap-1 mt-1">View <ChevronRight size={14} /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sticky CTA */}
      <div className={`fixed bottom-0 left-0 right-0 z-40 bg-emerald-dark border-t border-emerald-amber/20 transition-transform duration-300 ${showSticky ? "translate-y-0" : "translate-y-full"}`}>
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="text-emerald-light">
            <span className="font-heading font-bold">{service.name}</span>
            <span className="text-emerald-amber ml-2 text-sm">{service.variants[0].price}</span>
          </div>
          <div className="flex gap-3">
            <Link to="/book" className="px-5 py-2 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold text-sm">Book Now</Link>
            <a href="https://wa.me/923000000000" className="px-5 py-2 rounded-full border border-emerald-light/30 text-emerald-light font-heading font-bold text-sm flex items-center gap-1">
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}
