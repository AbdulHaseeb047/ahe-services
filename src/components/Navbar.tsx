import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Zap } from "lucide-react";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-emerald-dark shadow-lg" : "bg-emerald-dark/80 backdrop-blur-md"
      }`}>
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-emerald-amber flex items-center justify-center">
              <Zap size={18} className="text-emerald-dark" />
            </div>
            <span className="text-emerald-light font-heading font-bold text-lg tracking-tight">
              EMERALD PULSE
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors ${
                  location.pathname.startsWith(link.href)
                    ? "text-emerald-amber"
                    : "text-emerald-light/80 hover:text-emerald-amber"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Link
              to="/book"
              className="inline-flex items-center px-5 py-2 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold text-sm btn-glow transition-all"
            >
              Book Now
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-emerald-light p-2"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[60] bg-emerald-dark transition-transform duration-300 md:hidden ${
        open ? "translate-x-0" : "translate-x-full"
      }`}>
        <div className="flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-amber flex items-center justify-center">
              <Zap size={18} className="text-emerald-dark" />
            </div>
            <span className="text-emerald-light font-heading font-bold text-lg">EMERALD PULSE</span>
          </Link>
          <button onClick={() => setOpen(false)} className="text-emerald-light p-2">
            <X size={24} />
          </button>
        </div>
        <div className="flex flex-col items-center gap-8 pt-16">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-2xl font-heading font-bold text-emerald-light hover:text-emerald-amber transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/book"
            className="mt-4 inline-flex items-center px-8 py-3 rounded-full bg-emerald-amber text-emerald-dark font-heading font-bold text-lg"
          >
            Book Now
          </Link>
        </div>
      </div>
    </>
  );
}
