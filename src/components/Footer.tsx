import { Link } from "react-router-dom";
import { Zap, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { services } from "@/data/services";

export default function Footer() {
  return (
    <footer className="bg-emerald-dark border-t-2 border-emerald-amber">
      <div className="container mx-auto px-4 py-16">
        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo + Tagline */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-amber flex items-center justify-center">
                <Zap size={18} className="text-emerald-dark" />
              </div>
              <span className="text-emerald-light font-heading font-bold text-lg">EMERALD PULSE</span>
            </Link>
            <p className="text-emerald-amber text-sm font-heading font-bold mb-2">
              Karachi's most trusted service and installation platform
            </p>
            <p className="text-emerald-light/60 text-sm leading-relaxed">
              Professional technical services and electronics delivery with open-box verification and free installation across all Karachi areas.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-emerald-amber font-heading font-bold text-sm mb-4 uppercase tracking-wider">Services</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="text-emerald-light/60 hover:text-emerald-amber text-sm transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-emerald-amber font-heading font-bold text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/book" className="text-emerald-light/60 hover:text-emerald-amber text-sm transition-colors">Book a Service</Link></li>
              <li><Link to="/contact" className="text-emerald-light/60 hover:text-emerald-amber text-sm transition-colors">Get a Quote</Link></li>
              <li><Link to="/shop" className="text-emerald-light/60 hover:text-emerald-amber text-sm transition-colors">Shop Electronics</Link></li>
              <li><Link to="/track" className="text-emerald-light/60 hover:text-emerald-amber text-sm transition-colors">Track Order</Link></li>
              <li><Link to="/about" className="text-emerald-light/60 hover:text-emerald-amber text-sm transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-emerald-light/60 hover:text-emerald-amber text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-emerald-amber font-heading font-bold text-sm mb-4 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-emerald-light/60 text-sm">
                <MessageCircle size={14} className="text-emerald-brand" /> +92 300 000 0000
              </li>
              <li className="flex items-center gap-2 text-emerald-light/60 text-sm">
                <Phone size={14} className="text-emerald-brand" /> +92 300 000 0000
              </li>
              <li className="flex items-center gap-2 text-emerald-light/60 text-sm">
                <Mail size={14} className="text-emerald-brand" /> hello@emeraldpulse.pk
              </li>
              <li className="flex items-center gap-2 text-emerald-light/60 text-sm">
                <MapPin size={14} className="text-emerald-brand" /> Karachi, Pakistan
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-emerald-light/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-emerald-light/40">
          <span>© 2025 Emerald Pulse. All rights reserved.</span>
          <span>Made for Karachi 🇵🇰</span>
          <div className="flex gap-4">
            <span className="hover:text-emerald-amber cursor-pointer transition-colors">Facebook</span>
            <span className="hover:text-emerald-amber cursor-pointer transition-colors">Instagram</span>
            <span className="hover:text-emerald-amber cursor-pointer transition-colors">LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
