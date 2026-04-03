import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { useFadeUp } from "@/hooks/use-fade-up";
import { products, productCategories } from "@/data/products";

export default function ShopPage() {
  const [cat, setCat] = useState("All");
  const [freeOnly, setFreeOnly] = useState(false);
  const f = useFadeUp();

  const filtered = products.filter(p => {
    if (cat !== "All" && p.category !== cat) return false;
    if (freeOnly && !p.freeInstall) return false;
    return true;
  });

  return (
    <Layout>
      <section className="bg-emerald-dark dot-pattern py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-emerald-light">Shop & Get It Installed</h1>
          <p className="text-emerald-light/60 mt-3">Every product open-box verified and installed at your door</p>
        </div>
      </section>

      <div className="sticky top-16 z-30 bg-card border-b border-emerald-brand/20">
        <div className="container mx-auto px-4 py-3 flex items-center gap-4 overflow-x-auto">
          <div className="flex gap-2">
            {productCategories.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-sm font-heading font-bold whitespace-nowrap ${
                  cat === c ? "bg-emerald-brand text-emerald-light" : "bg-muted text-muted-foreground"
                }`}>{c}</button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-muted-foreground whitespace-nowrap ml-auto">
            <input type="checkbox" checked={freeOnly} onChange={e => setFreeOnly(e.target.checked)} className="rounded" />
            Free Install Only
          </label>
        </div>
      </div>

      <section className="bg-background py-16">
        <div ref={f.ref} className={`container mx-auto px-4 ${f.className}`}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(p => (
              <div key={p.slug} className="bg-card rounded-xl overflow-hidden shadow-sm card-hover border border-border">
                <div className="h-48 bg-muted flex items-center justify-center relative">
                  <span className="text-muted-foreground text-sm">Product Image</span>
                  {p.freeInstall && <span className="absolute top-3 left-3 px-2 py-1 rounded-full bg-emerald-amber text-emerald-dark text-xs font-bold">Free Install</span>}
                  {p.openBox && <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-emerald-brand text-emerald-light text-xs font-bold">Open Box</span>}
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-foreground">{p.name}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{p.description.slice(0, 60)}…</p>
                  <p className="text-emerald-amber font-heading font-bold text-lg mt-2">PKR {p.price.toLocaleString()}</p>
                  <div className="flex gap-3 mt-4">
                    <Link to={`/shop/${p.slug}`} className="flex-1 text-center py-2 rounded-lg bg-emerald-dark text-emerald-light font-heading font-bold text-sm hover:bg-emerald-brand transition-colors">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-dark py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-emerald-light font-heading font-bold">
            Every product we deliver is opened in front of you, tested, and installed — or we take it back. No questions asked.
          </p>
        </div>
      </section>
    </Layout>
  );
}
