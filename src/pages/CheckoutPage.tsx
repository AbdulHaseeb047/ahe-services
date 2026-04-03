import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, CreditCard, Smartphone, Building2 } from "lucide-react";
import Layout from "@/components/Layout";
import { karachiAreas } from "@/data/services";

const paymentMethods = [
  { id: "cod", label: "Cash on Delivery", icon: CreditCard },
  { id: "easypaisa", label: "EasyPaisa", icon: Smartphone },
  { id: "jazzcash", label: "JazzCash", icon: Smartphone },
  { id: "bank", label: "Bank Transfer", icon: Building2 },
];

export default function CheckoutPage() {
  const [submitted, setSubmitted] = useState(false);
  const [payment, setPayment] = useState("cod");
  const [form, setForm] = useState({ name: "", phone: "", address: "", area: "", date: "", timeSlot: "" });
  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  if (submitted) {
    return (
      <Layout>
        <section className="bg-background py-32">
          <div className="container mx-auto px-4 text-center max-w-md">
            <div className="w-20 h-20 rounded-full bg-emerald-brand mx-auto flex items-center justify-center mb-6">
              <Check size={40} className="text-emerald-light" />
            </div>
            <h1 className="text-3xl font-heading font-extrabold text-foreground">Order Placed!</h1>
            <p className="text-muted-foreground mt-3">Order #EP-{Math.random().toString(36).substring(2, 8).toUpperCase()}</p>
            <p className="text-muted-foreground mt-2">We'll confirm your order via WhatsApp shortly.</p>
            <Link to="/" className="mt-8 inline-block px-8 py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold">Go Home</Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-heading font-extrabold text-foreground mb-8">Checkout</h1>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Delivery */}
              <div className="bg-card rounded-xl p-6 border border-border">
                <h2 className="font-heading font-bold text-foreground mb-4">Delivery Details</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <input placeholder="Full Name" value={form.name} onChange={e => update("name", e.target.value)} className="px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
                  <input placeholder="Phone (+92...)" value={form.phone} onChange={e => update("phone", e.target.value)} className="px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
                  <input placeholder="Full Address" value={form.address} onChange={e => update("address", e.target.value)} className="col-span-full px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
                  <select value={form.area} onChange={e => update("area", e.target.value)} className="px-4 py-3 rounded-lg border border-border bg-card text-foreground">
                    <option value="">Select Area</option>
                    {karachiAreas.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                  <input type="date" value={form.date} onChange={e => update("date", e.target.value)} className="px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
                </div>
              </div>

              {/* Payment */}
              <div className="bg-card rounded-xl p-6 border border-border">
                <h2 className="font-heading font-bold text-foreground mb-4">Payment Method</h2>
                <div className="grid grid-cols-2 gap-3">
                  {paymentMethods.map(m => (
                    <button key={m.id} onClick={() => setPayment(m.id)}
                      className={`p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${payment === m.id ? "border-emerald-amber bg-emerald-amber/5" : "border-border"}`}>
                      <m.icon size={20} className="text-emerald-brand" />
                      <span className="font-heading font-bold text-sm text-foreground">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-card rounded-xl p-6 border border-border h-fit sticky top-24">
              <h3 className="font-heading font-bold text-foreground mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>PKR 114,000</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>PKR 500</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Installation</span><span className="text-emerald-brand">Free</span></div>
                <div className="border-t border-border pt-2 flex justify-between font-heading font-bold">
                  <span>Total</span><span className="text-emerald-amber">PKR 114,500</span>
                </div>
              </div>
              <button onClick={() => setSubmitted(true)} className="mt-6 w-full py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow">
                Place Order
              </button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
