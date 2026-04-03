import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Calendar, Clock, MapPin, User, Phone, MessageCircle } from "lucide-react";
import Layout from "@/components/Layout";
import { services, karachiAreas } from "@/data/services";

const timeSlots = [
  { label: "Morning (9–12)", value: "morning" },
  { label: "Afternoon (12–4)", value: "afternoon" },
  { label: "Evening (4–7)", value: "evening" },
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    service: "", variant: "", withMaterials: true,
    date: "", timeSlot: "", area: "", address: "", instructions: "",
    name: "", phone: "", whatsapp: "", sameAsPhone: true, hearAbout: "",
    agreed: false,
  });

  const selectedService = services.find(s => s.slug === form.service);

  const update = (key: string, value: any) => setForm(f => ({ ...f, [key]: value }));

  if (submitted) {
    return (
      <Layout>
        <section className="bg-background py-32">
          <div className="container mx-auto px-4 text-center max-w-md">
            <div className="w-20 h-20 rounded-full bg-emerald-brand mx-auto flex items-center justify-center mb-6">
              <Check size={40} className="text-emerald-light" />
            </div>
            <h1 className="text-3xl font-heading font-extrabold text-foreground">Booking Received!</h1>
            <p className="text-muted-foreground mt-3">Reference: <span className="font-bold text-foreground">EP-{Math.random().toString(36).substring(2, 8).toUpperCase()}</span></p>
            <p className="text-muted-foreground mt-2">We'll WhatsApp you shortly to confirm.</p>
            <div className="flex gap-4 justify-center mt-8">
              <button onClick={() => { setSubmitted(false); setStep(1); setForm(f => ({ ...f, service: "", variant: "" })); }} className="px-6 py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold">Book Another</button>
              <Link to="/" className="px-6 py-3 rounded-full border-2 border-border text-foreground font-heading font-bold">Go Home</Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="bg-background py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-3xl font-heading font-extrabold text-foreground text-center">Book a Service</h1>
          <p className="text-muted-foreground text-center mt-2">Fill in your details and we'll confirm within 2 hours</p>

          {/* Progress */}
          <div className="flex items-center justify-center gap-2 mt-8 mb-12">
            {[1,2,3].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-sm ${
                  step >= s ? "bg-emerald-amber text-emerald-dark" : "bg-muted text-muted-foreground"
                }`}>{s}</div>
                {s < 3 && <div className={`w-12 h-0.5 ${step > s ? "bg-emerald-amber" : "bg-muted"}`} />}
              </div>
            ))}
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-heading font-bold text-foreground mb-2">Select Service</label>
                <select value={form.service} onChange={e => update("service", e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground">
                  <option value="">Choose a service...</option>
                  {services.map(s => <option key={s.slug} value={s.slug}>{s.name}</option>)}
                </select>
              </div>
              {selectedService && (
                <div>
                  <label className="block text-sm font-heading font-bold text-foreground mb-2">Select Variant</label>
                  <select value={form.variant} onChange={e => update("variant", e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground">
                    <option value="">Choose a variant...</option>
                    {selectedService.variants.map(v => <option key={v.name} value={v.name}>{v.name} — {v.price}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label className="block text-sm font-heading font-bold text-foreground mb-2">Materials</label>
                <div className="flex gap-4">
                  <button onClick={() => update("withMaterials", true)} className={`flex-1 py-3 rounded-lg border-2 font-heading font-bold text-sm ${form.withMaterials ? "border-emerald-brand bg-emerald-brand/5" : "border-border"}`}>With Materials</button>
                  <button onClick={() => update("withMaterials", false)} className={`flex-1 py-3 rounded-lg border-2 font-heading font-bold text-sm ${!form.withMaterials ? "border-emerald-brand bg-emerald-brand/5" : "border-border"}`}>Without Materials</button>
                </div>
              </div>
              {selectedService && form.variant && (
                <div className="bg-emerald-amber/10 rounded-lg p-4 text-sm text-foreground">
                  Estimated: <span className="font-bold">{selectedService.variants.find(v => v.name === form.variant)?.price || "TBD"}</span>
                </div>
              )}
              <button onClick={() => setStep(2)} disabled={!form.service || !form.variant}
                className="w-full py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow disabled:opacity-50 disabled:cursor-not-allowed">
                Continue
              </button>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-heading font-bold text-foreground mb-2"><Calendar size={14} className="inline mr-1" />Preferred Date</label>
                <input type="date" value={form.date} onChange={e => update("date", e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
              </div>
              <div>
                <label className="block text-sm font-heading font-bold text-foreground mb-2"><Clock size={14} className="inline mr-1" />Time Slot</label>
                <div className="flex gap-3">
                  {timeSlots.map(t => (
                    <button key={t.value} onClick={() => update("timeSlot", t.value)}
                      className={`flex-1 py-3 rounded-lg border-2 font-heading font-bold text-xs ${form.timeSlot === t.value ? "border-emerald-amber bg-emerald-amber/10" : "border-border"}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-heading font-bold text-foreground mb-2"><MapPin size={14} className="inline mr-1" />Karachi Area</label>
                <select value={form.area} onChange={e => update("area", e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground">
                  <option value="">Select area...</option>
                  {karachiAreas.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-heading font-bold text-foreground mb-2">Full Address</label>
                <input type="text" value={form.address} onChange={e => update("address", e.target.value)} placeholder="House/Apt #, Street, Block..."
                  className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
              </div>
              <div>
                <label className="block text-sm font-heading font-bold text-foreground mb-2">Special Instructions (optional)</label>
                <textarea value={form.instructions} onChange={e => update("instructions", e.target.value)} rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground resize-none" />
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-full border-2 border-border text-foreground font-heading font-bold">Back</button>
                <button onClick={() => setStep(3)} disabled={!form.date || !form.timeSlot || !form.area}
                  className="flex-1 py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow disabled:opacity-50">Continue</button>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-heading font-bold text-foreground mb-2"><User size={14} className="inline mr-1" />Full Name</label>
                <input type="text" value={form.name} onChange={e => update("name", e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
              </div>
              <div>
                <label className="block text-sm font-heading font-bold text-foreground mb-2"><Phone size={14} className="inline mr-1" />Phone Number</label>
                <input type="tel" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="+92 3XX XXXXXXX"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
              </div>
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <input type="checkbox" checked={form.sameAsPhone} onChange={e => update("sameAsPhone", e.target.checked)} className="rounded" />
                WhatsApp same as phone
              </label>
              {!form.sameAsPhone && (
                <div>
                  <label className="block text-sm font-heading font-bold text-foreground mb-2"><MessageCircle size={14} className="inline mr-1" />WhatsApp Number</label>
                  <input type="tel" value={form.whatsapp} onChange={e => update("whatsapp", e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
                </div>
              )}

              {/* Summary */}
              <div className="bg-card rounded-xl border border-border p-5 space-y-2">
                <h3 className="font-heading font-bold text-foreground mb-3">Booking Summary</h3>
                <p className="text-sm text-muted-foreground">Service: <span className="text-foreground font-medium">{selectedService?.name}</span></p>
                <p className="text-sm text-muted-foreground">Variant: <span className="text-foreground font-medium">{form.variant}</span></p>
                <p className="text-sm text-muted-foreground">Date: <span className="text-foreground font-medium">{form.date}</span></p>
                <p className="text-sm text-muted-foreground">Time: <span className="text-foreground font-medium">{form.timeSlot}</span></p>
                <p className="text-sm text-muted-foreground">Area: <span className="text-foreground font-medium">{form.area}</span></p>
                <p className="text-sm text-muted-foreground">Materials: <span className="text-foreground font-medium">{form.withMaterials ? "With" : "Without"}</span></p>
              </div>

              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <input type="checkbox" checked={form.agreed} onChange={e => update("agreed", e.target.checked)} className="rounded" />
                I agree to be contacted for confirmation
              </label>

              <div className="flex gap-4">
                <button onClick={() => setStep(2)} className="flex-1 py-3 rounded-full border-2 border-border text-foreground font-heading font-bold">Back</button>
                <button onClick={() => setSubmitted(true)} disabled={!form.name || !form.phone || !form.agreed}
                  className="flex-1 py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow disabled:opacity-50">Confirm Booking</button>
              </div>
              <p className="text-center text-muted-foreground text-xs">We'll call you within 2 hours to confirm and give exact pricing</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
