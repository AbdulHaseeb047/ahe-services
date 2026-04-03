import { useState } from "react";
import { Check, Phone, Star, User } from "lucide-react";
import Layout from "@/components/Layout";

const steps = ["Confirmed", "Assigned", "On the Way", "Completed"];

export default function TrackPage() {
  const [tracked, setTracked] = useState(false);
  const currentStep = 2;

  return (
    <Layout>
      <section className="bg-emerald-dark dot-pattern py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-emerald-light">Track Your Order</h1>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="container mx-auto px-4 max-w-lg">
          {!tracked ? (
            <div className="bg-card rounded-xl p-8 border border-border space-y-4">
              <input placeholder="Order Reference (e.g. EP-ABC123)" className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
              <input placeholder="Phone Number" className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground" />
              <button onClick={() => setTracked(true)} className="w-full py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold btn-glow">
                Track Now
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Order summary */}
              <div className="bg-card rounded-xl p-6 border border-border">
                <h2 className="font-heading font-bold text-foreground mb-3">Order Details</h2>
                <div className="space-y-1 text-sm">
                  <p className="text-muted-foreground">Service: <span className="text-foreground font-medium">AC Maintenance — General Service</span></p>
                  <p className="text-muted-foreground">Date: <span className="text-foreground font-medium">April 5, 2026</span></p>
                  <p className="text-muted-foreground">Area: <span className="text-foreground font-medium">DHA Phase 6</span></p>
                </div>
              </div>

              {/* Progress stepper */}
              <div className="bg-card rounded-xl p-6 border border-border">
                <h2 className="font-heading font-bold text-foreground mb-6">Status</h2>
                <div className="flex justify-between relative">
                  <div className="absolute top-4 left-0 right-0 h-0.5 bg-border" />
                  {steps.map((s, i) => (
                    <div key={s} className="relative z-10 flex flex-col items-center text-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        i <= currentStep ? "bg-emerald-amber text-emerald-dark" : "bg-muted text-muted-foreground"
                      }`}>
                        {i < currentStep ? <Check size={16} /> : <span className="text-xs font-bold">{i + 1}</span>}
                      </div>
                      <span className={`text-xs mt-2 font-heading font-bold ${i <= currentStep ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
                    </div>
                  ))}
                </div>
                <p className="text-emerald-amber font-heading font-bold text-sm text-center mt-6">Estimated arrival: 2:30 PM today</p>
              </div>

              {/* Technician */}
              <div className="bg-card rounded-xl p-6 border border-border flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-emerald-brand/20 flex items-center justify-center">
                  <User size={24} className="text-emerald-brand" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-foreground">Usman Ali</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star size={12} className="text-emerald-amber fill-emerald-amber" /> 4.9 • AC Specialist
                  </div>
                </div>
                <a href="tel:+923000000000" className="px-4 py-2 rounded-full bg-emerald-brand text-emerald-light font-heading font-bold text-xs flex items-center gap-1">
                  <Phone size={12} /> Call
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
