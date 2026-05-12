import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Hotels", href: "/hotels" },
  { label: "Corporate", href: "/corporate" },
  { label: "Banquets", href: "/banquets" },
  { label: "Contact", href: "/contact" },
];

const HOTELS = [
  {
    name: "EliteStay Sitabuldi",
    address: "12, Central Avenue, Sitabuldi, Nagpur - 440012",
    phone: "+91 712 222 1100",
  },
  {
    name: "EliteStay Dharampeth",
    address: "45, Wardha Road, Dharampeth, Nagpur - 440010",
    phone: "+91 712 233 2200",
  },
  {
    name: "EliteStay Manish Nagar",
    address: "8, South Ambazari Road, Manish Nagar, Nagpur - 440015",
    phone: "+91 712 244 3300",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const isActive = (href: string) =>
    currentPath === href || currentPath.startsWith(`${href}/`);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-hotel">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex flex-col leading-none"
              data-ocid="nav.logo_link"
            >
              <span className="font-display text-xl md:text-2xl font-bold text-primary tracking-tight">
                EliteStay
              </span>
              <span className="text-[10px] md:text-xs text-accent font-body tracking-widest uppercase font-semibold">
                Hospitality
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-smooth ${
                    isActive(link.href)
                      ? "text-accent bg-accent/10"
                      : "text-foreground hover:text-accent hover:bg-accent/5"
                  }`}
                  data-ocid={`nav.${link.label.toLowerCase()}_link`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-2">
              <Link
                to="/booking"
                search={{ hotelId: "", roomId: "" }}
                data-ocid="nav.book_now_button"
              >
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-5 transition-smooth">
                  Book Now
                </Button>
              </Link>
              <Link to="/admin" data-ocid="nav.admin_link">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  Admin
                </Button>
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              className="md:hidden p-2 text-foreground"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.mobile_menu_toggle"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-4 py-3 text-sm font-medium rounded-md transition-smooth ${
                    isActive(link.href)
                      ? "text-accent bg-accent/10"
                      : "text-foreground hover:text-accent hover:bg-accent/5"
                  }`}
                  onClick={() => setMenuOpen(false)}
                  data-ocid={`nav.mobile.${link.label.toLowerCase()}_link`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 flex flex-col gap-2">
                <Link
                  to="/booking"
                  search={{ hotelId: "", roomId: "" }}
                  onClick={() => setMenuOpen(false)}
                  data-ocid="nav.mobile.book_now_button"
                >
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                    Book Now
                  </Button>
                </Link>
                <Link
                  to="/admin"
                  onClick={() => setMenuOpen(false)}
                  data-ocid="nav.mobile.admin_link"
                >
                  <Button
                    variant="outline"
                    className="w-full text-primary border-primary/30"
                  >
                    Admin Panel
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="mb-4">
                <div className="font-display text-2xl font-bold text-primary-foreground">
                  EliteStay
                </div>
                <div className="text-xs text-accent tracking-widest uppercase font-semibold">
                  Hospitality
                </div>
              </div>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">
                Premium corporate hotel experiences across Nagpur's finest
                locations.
              </p>
            </div>

            {/* Hotels */}
            <div className="md:col-span-2">
              <h3 className="font-semibold text-sm tracking-wider uppercase text-accent mb-4">
                Our Hotels
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {HOTELS.map((hotel) => (
                  <div key={hotel.name} className="flex gap-3">
                    <MapPin size={14} className="text-accent mt-1 shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-primary-foreground">
                        {hotel.name}
                      </div>
                      <div className="text-xs text-primary-foreground/60">
                        {hotel.address}
                      </div>
                      <div className="text-xs text-accent mt-0.5 flex items-center gap-1">
                        <Phone size={10} />
                        {hotel.phone}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-sm tracking-wider uppercase text-accent mb-4">
                Contact
              </h3>
              <div className="space-y-2">
                <a
                  href="tel:+917122221100"
                  className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-accent transition-smooth"
                >
                  <Phone size={14} />
                  +91 712 222 1100
                </a>
                <a
                  href="mailto:info@elitestayhospitality.com"
                  className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-accent transition-smooth"
                >
                  <Mail size={14} />
                  info@elitestayhospitality.com
                </a>
              </div>
              <div className="mt-6">
                <h4 className="text-xs text-primary-foreground/50 uppercase tracking-wider mb-3">
                  Quick Links
                </h4>
                <div className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className="text-sm text-primary-foreground/70 hover:text-accent transition-smooth"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-foreground/10 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-primary-foreground/50">
              &copy; {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-accent transition-smooth"
              >
                caffeine.ai
              </a>
            </p>
            <p className="text-xs text-primary-foreground/50">
              Premium hospitality in Nagpur &mdash; Corporate &middot; Banquets
              &middot; Luxury Stays
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
