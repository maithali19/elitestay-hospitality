import { HotelCard } from "@/components/HotelCard";
import { SearchBar } from "@/components/SearchBar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useHotels } from "@/hooks/useHotels";
import { Link } from "@tanstack/react-router";
import {
  Award,
  Building2,
  Car,
  ChevronRight,
  Coffee,
  Dumbbell,
  Shield,
  Star,
  Users,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import { motion } from "motion/react";

const HERO_IMAGE =
  "/assets/img-20260427-wa0013-019e1d62-3a73-7347-bd90-9816bf87eba0.jpg";

const SERVICES = [
  {
    icon: Building2,
    title: "Corporate Stays",
    description:
      "Tailored packages for business travellers — negotiated rates, billing accounts, and dedicated support for long-term stays.",
    href: "/corporate",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: Star,
    title: "Banquet & Events",
    description:
      "Elegant halls for weddings, conferences, and celebrations seating up to 600 guests with full in-house catering.",
    href: "/banquets",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Users,
    title: "Group Bookings",
    description:
      "Dedicated coordinators for groups of 10+, with flexible check-in, interconnected rooms, and customised dining.",
    href: "/booking",
    color: "text-accent",
    bg: "bg-accent/10",
  },
];

const WHY_US = [
  {
    icon: Award,
    label: "Premium Locations",
    desc: "3 hotels across Nagpur's key business & leisure districts",
  },
  {
    icon: Shield,
    label: "Best Rate Guarantee",
    desc: "Book direct for the lowest guaranteed room rates",
  },
  {
    icon: Wifi,
    label: "High-Speed Wi-Fi",
    desc: "Complimentary fibre-speed internet across all properties",
  },
  {
    icon: Coffee,
    label: "Gourmet Dining",
    desc: "Multi-cuisine restaurants and 24-hour room service",
  },
  {
    icon: Car,
    label: "Valet Parking",
    desc: "Complimentary parking and valet service for every guest",
  },
  {
    icon: UtensilsCrossed,
    label: "Personalised Service",
    desc: "Dedicated concierge available around the clock",
  },
];

const STATS = [
  { value: "3", label: "Premium Hotels" },
  { value: "250+", label: "Luxury Rooms" },
  { value: "10K+", label: "Happy Guests" },
  { value: "15+", label: "Years of Excellence" },
];

const _GALLERY_IMAGES = [
  "/assets/img-20260427-wa0015-019e1d62-3ade-738b-a63b-13f315a44e6a.jpg",
  "/assets/img-20260427-wa0017-019e1d62-3acb-71fc-b678-ff016cfd694c.jpg",
  "/assets/img-20260427-wa0019-019e1d62-3de3-7669-b1a6-47905cca5397.jpg",
  "/assets/img-20260427-wa0021-019e1d62-3c30-746f-ab30-e74fadea386d.jpg",
  "/assets/img-20260427-wa0022-019e1d62-3c39-732c-bfc9-6c1b194e409f.jpg",
  "/assets/img-20260427-wa0024-019e1d62-3c6f-731f-8084-08d037ced055.jpg",
];

export default function Home() {
  const { data: hotels = [], isLoading } = useHotels();

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section
        className="relative min-h-[80vh] flex items-center justify-center"
        data-ocid="home.hero_section"
      >
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="EliteStay Hospitality"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 text-xs font-semibold tracking-widest uppercase bg-accent/20 border border-accent/40 text-accent rounded-full mb-6">
              Nagpur's Premier Hospitality
            </span>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4 leading-tight">
              Welcome to
              <br />
              <span className="text-accent">EliteStay</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed">
              Three iconic hotels across Nagpur — crafted for corporate
              travellers, grand celebrations, and unforgettable stays.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-3xl mx-auto"
          >
            <SearchBar />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section
        className="bg-primary text-primary-foreground py-10"
        data-ocid="home.stats_section"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="font-display text-3xl md:text-4xl font-bold text-accent mb-1">
                  {s.value}
                </div>
                <div className="text-sm text-primary-foreground/70 font-medium">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hotels */}
      <section
        className="bg-background py-16 md:py-24"
        data-ocid="home.hotels_section"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-accent">
              Our Properties
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mt-2 mb-4">
              Three Hotels, One Standard of Excellence
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Strategically located across Nagpur's business, cultural, and
              commercial hubs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {isLoading
              ? ["a", "b", "c"].map((k) => (
                  <Skeleton key={k} className="h-80 rounded-xl" />
                ))
              : hotels.slice(0, 3).map((hotel, i) => (
                  <motion.div
                    key={hotel.id.toString()}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <HotelCard
                      hotel={hotel}
                      index={i}
                      dataOcid={`home.hotel_card.${i + 1}`}
                    />
                  </motion.div>
                ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/hotels" data-ocid="home.view_all_hotels_button">
              <Button
                variant="outline"
                className="border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground px-8"
              >
                View All Hotels <ChevronRight size={16} className="ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        className="bg-muted/30 py-16 md:py-24"
        data-ocid="home.services_section"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-accent">
              What We Offer
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mt-2 mb-4">
              Hospitality Beyond Rooms
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From business travel to grand banquets — EliteStay is your
              complete hospitality partner.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, x: i === 1 ? 0 : i === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border shadow-hotel hover:shadow-elevated transition-smooth group"
                data-ocid={`home.service_card.${i + 1}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${svc.bg} flex items-center justify-center mb-4`}
                >
                  <svc.icon className={`${svc.color}`} size={22} />
                </div>
                <h3 className="font-display text-xl font-bold text-primary mb-2">
                  {svc.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {svc.description}
                </p>
                <Link
                  to={svc.href as "/booking" | "/corporate" | "/banquets"}
                  {...(svc.href === "/booking"
                    ? { search: { hotelId: "", roomId: "" } }
                    : {})}
                  data-ocid={`home.service_card.${i + 1}.link`}
                >
                  <span
                    className={`text-sm font-semibold ${svc.color} flex items-center gap-1 group-hover:gap-2 transition-smooth`}
                  >
                    Learn More <ChevronRight size={14} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section
        className="bg-background py-16 md:py-24"
        data-ocid="home.why_us_section"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-xs font-semibold tracking-widest uppercase text-accent">
                Why EliteStay
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mt-2 mb-4">
                Crafted for the Discerning Traveller
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Every property is designed to deliver the finest hospitality —
                from the moment you arrive to the moment you leave, everything
                is taken care of.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_US.map((item, _i) => (
                  <div key={item.label} className="flex gap-3">
                    <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <item.icon size={16} className="text-accent" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-primary">
                        {item.label}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-3"
            >
              {[
                "/assets/img-20260427-wa0016-019e1d62-3ac6-7415-9791-ff035ef810c1.jpg",
                "/assets/img-20260427-wa0018-019e1d62-3ad3-7532-a974-3fe9e5756029.jpg",
                "/assets/img-20260427-wa0020-019e1d62-4133-73ee-bd68-38e447a46f63.jpg",
                "/assets/img-20260427-wa0023-019e1d62-3e82-74ac-9c1b-3a8bd07a060c.jpg",
              ].map((src, imgIdx) => (
                <div
                  key={src}
                  className={`rounded-xl overflow-hidden ${imgIdx === 1 ? "mt-6" : ""} ${imgIdx === 3 ? "-mt-6" : ""}`}
                >
                  <img
                    src={src}
                    alt="EliteStay interior"
                    className="w-full h-36 object-cover"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-accent py-16" data-ocid="home.cta_section">
        <div className="container mx-auto px-4 text-center">
          <Dumbbell
            className="mx-auto mb-4 text-accent-foreground/50"
            size={32}
          />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-accent-foreground mb-3">
            Ready for an Exceptional Stay?
          </h2>
          <p className="text-accent-foreground/80 mb-8 max-w-lg mx-auto">
            Book now and enjoy exclusive direct-booking rates, flexible
            check-out, and complimentary breakfast.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              search={{ hotelId: "", roomId: "" }}
              data-ocid="home.cta.book_now_button"
            >
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 py-3 text-base transition-smooth">
                Book Your Stay
              </Button>
            </Link>
            <Link to="/contact" data-ocid="home.cta.contact_button">
              <Button
                variant="outline"
                className="border-accent-foreground/40 text-accent-foreground hover:bg-accent-foreground/10 px-8 py-3 text-base"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
