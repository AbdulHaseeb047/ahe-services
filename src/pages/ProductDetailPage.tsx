import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, Heart, PackageOpen, ShieldCheck } from "lucide-react";
import Layout from "@/components/Layout";
import { products } from "@/data/products";

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find(p => p.slug === slug);
  const [wishlisted, setWishlisted] = useState(false);

  if (!product) return <Layout><div className="container mx-auto px-4 py-32 text-center"><h1 className="text-2xl font-heading font-bold">Product not found</h1><Link to="/shop" className="text-emerald-brand mt-4 inline-block">← Back to Shop</Link></div></Layout>;

  const related = products.filter(p => p.slug !== slug).slice(0, 3);

  return (
    <Layout>
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="text-muted-foreground text-sm mb-6">
            <Link to="/" className="hover:text-emerald-brand">Home</Link> → <Link to="/shop" className="hover:text-emerald-brand">Shop</Link> → {product.name}
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-muted rounded-xl h-80 lg:h-[500px] flex items-center justify-center relative">
              <span className="text-muted-foreground">Product Image</span>
              {product.freeInstall && <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-emerald-amber text-emerald-dark text-sm font-bold">Free Install</span>}
              {product.openBox && <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-emerald-brand text-emerald-light text-sm font-bold">Open Box Verified</span>}
            </div>
            <div>
              <h1 className="text-3xl font-heading font-extrabold text-foreground">{product.name}</h1>
              <p className="text-emerald-amber font-heading font-extrabold text-3xl mt-2">PKR {product.price.toLocaleString()}</p>
              <p className="text-muted-foreground mt-4">{product.description}</p>

              <div className="mt-6">
                <h3 className="font-heading font-bold text-foreground mb-3">Key Specs</h3>
                <table className="w-full text-sm">
                  <tbody>
                    {product.specs.map(s => (
                      <tr key={s.label} className="border-b border-border">
                        <td className="py-2 text-muted-foreground">{s.label}</td>
                        <td className="py-2 font-medium text-foreground text-right">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6">
                <h3 className="font-heading font-bold text-foreground mb-3">What's included with delivery</h3>
                <div className="space-y-2">
                  {product.included.map(i => (
                    <div key={i} className="flex items-center gap-2 text-sm"><Check size={16} className="text-emerald-brand" />{i}</div>
                  ))}
                </div>
              </div>

              <Link to="/cart" className="mt-8 block w-full text-center py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow">
                Add to Cart
              </Link>
              <button onClick={() => setWishlisted(!wishlisted)} className="mt-3 w-full py-3 rounded-full border-2 border-border text-foreground font-heading font-bold flex items-center justify-center gap-2 hover:border-emerald-brand transition-colors">
                <Heart size={18} className={wishlisted ? "fill-red-500 text-red-500" : ""} /> {wishlisted ? "Wishlisted" : "Add to Wishlist"}
              </button>
            </div>
          </div>

          {/* Open box promise */}
          <div className="mt-12 bg-emerald-dark rounded-xl p-8 dot-pattern">
            <div className="flex items-start gap-4">
              <PackageOpen size={32} className="text-emerald-amber flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-heading font-extrabold text-emerald-light">The Open Box Promise</h3>
                <p className="text-emerald-light/70 mt-2">Our delivery agent will open the box in front of you, power on the product, run all necessary tests, complete the installation, and only then ask you to sign off. If anything is wrong, we take it back immediately — no questions asked.</p>
              </div>
            </div>
          </div>

          {/* Related */}
          <div className="mt-16">
            <h2 className="text-2xl font-heading font-extrabold text-foreground mb-6">Related Products</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map(p => (
                <Link key={p.slug} to={`/shop/${p.slug}`} className="bg-card rounded-xl overflow-hidden border border-border card-hover">
                  <div className="h-32 bg-muted flex items-center justify-center"><span className="text-muted-foreground text-sm">Image</span></div>
                  <div className="p-4">
                    <h3 className="font-heading font-bold text-foreground text-sm">{p.name}</h3>
                    <p className="text-emerald-amber font-bold mt-1">PKR {p.price.toLocaleString()}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
