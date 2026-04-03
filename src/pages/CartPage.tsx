import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import Layout from "@/components/Layout";
import { products } from "@/data/products";

interface CartItem { slug: string; qty: number; }

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([
    { slug: "inverter-split-ac-1-5ton", qty: 1 },
    { slug: "led-profile-light-set", qty: 2 },
  ]);

  const updateQty = (slug: string, delta: number) => {
    setItems(prev => prev.map(i => i.slug === slug ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  };
  const remove = (slug: string) => setItems(prev => prev.filter(i => i.slug !== slug));

  const cartProducts = items.map(i => ({ ...i, product: products.find(p => p.slug === i.slug)! })).filter(i => i.product);
  const subtotal = cartProducts.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const delivery = 500;
  const installFee = 0;

  return (
    <Layout>
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-heading font-extrabold text-foreground mb-8">Your Cart</h1>
          {items.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground">Your cart is empty</p>
              <Link to="/shop" className="mt-4 inline-block px-6 py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold">Browse Shop</Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {cartProducts.map(({ product, qty, slug }) => (
                  <div key={slug} className="bg-card rounded-xl p-5 border border-border flex items-center gap-4">
                    <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-muted-foreground text-xs">Image</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-bold text-foreground">{product.name}</h3>
                      <p className="text-emerald-amber font-bold">PKR {product.price.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(slug, -1)} className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center"><Minus size={14} /></button>
                      <span className="font-heading font-bold w-8 text-center">{qty}</span>
                      <button onClick={() => updateQty(slug, 1)} className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center"><Plus size={14} /></button>
                    </div>
                    <button onClick={() => remove(slug)} className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={18} /></button>
                  </div>
                ))}
              </div>
              <div className="bg-card rounded-xl p-6 border border-border h-fit sticky top-24">
                <h3 className="font-heading font-bold text-foreground mb-4">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="font-medium">PKR {subtotal.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span className="font-medium">PKR {delivery}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Installation</span><span className="font-medium text-emerald-brand">Free</span></div>
                  <div className="border-t border-border pt-2 flex justify-between font-heading font-bold">
                    <span>Total</span><span className="text-emerald-amber">PKR {(subtotal + delivery + installFee).toLocaleString()}</span>
                  </div>
                </div>
                <Link to="/checkout" className="mt-6 block text-center py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow">
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
