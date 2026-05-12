import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useCorporatePackages } from "@/hooks/useHotels";
import {
  Building2,
  Check,
  Mail,
  MessageSquare,
  Phone,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const FALLBACK_PACKAGES = [
  {
    id: "1",
    name: "Business Starter",
    ratePerRoomPerNight: 3500n,
    minStay: 1n,
    description:
      "Perfect for solo business travel with all essentials included.",
    includedServices: [
      "Complimentary Breakfast",
      "High-Speed Wi-Fi",
      "Workspace",
      "24-hr Room Service",
    ],
    groupDiscountTiers: "5% off 5+ rooms",
  },
  {
    id: "2",
    name: "Corporate Executive",
    ratePerRoomPerNight: 5500n,
    minStay: 2n,
    description:
      "Designed for senior executives requiring superior amenities and privacy.",
    includedServices: [
      "Complimentary Breakfast & Dinner",
      "Airport Transfer",
      "Executive Lounge",
      "Laundry",
      "Dedicated Concierge",
    ],
    groupDiscountTiers: "10% off 10+ rooms, 15% off 20+ rooms",
  },
  {
    id: "3",
    name: "Team Retreat",
    ratePerRoomPerNight: 4200n,
    minStay: 2n,
    description: "Curated for corporate off-sites and team-building stays.",
    includedServices: [
      "All Meals Included",
      "Conference Room Access",
      "Team Activities",
      "Transport",
      "Dedicated Coordinator",
    ],
    groupDiscountTiers: "12% off 15+ rooms",
  },
];

const HERO_IMG =
  "/assets/img-20260427-wa0014-019e1d62-4022-730e-b4f6-4071c5fee47f.jpg";

export default function Corporate() {
  const { data: packages = [], isLoading } = useCorporatePackages();
  const displayPackages = packages.length > 0 ? packages : FALLBACK_PACKAGES;

  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    rooms: "5",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryForm.name || !inquiryForm.email) {
      toast.error("Please fill in required fields.");
      return;
    }
    setSubmitted(true);
    toast.success(
      "Inquiry submitted! Our corporate team will contact you within 24 hours.",
    );
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={HERO_IMG}
          alt="Corporate stays"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-accent mb-2 block">
              For Businesses
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
              Corporate Packages
            </h1>
            <p className="text-primary-foreground/80 max-w-lg">
              Tailored solutions for business travel, team retreats, and
              long-term stays — with dedicated account management.
            </p>
          </div>
        </div>
      </div>

      {/* Packages */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-3">
            Corporate Rate Plans
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            All packages include dedicated support, flexible billing, and
            priority service across all three properties.
          </p>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["a", "b", "c"].map((k) => (
              <Skeleton key={k} className="h-72 rounded-xl" />
            ))}
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            data-ocid="corporate.packages_list"
          >
            {displayPackages.map((pkg, i) => (
              <div
                key={pkg.id?.toString() ?? i}
                className={`bg-card rounded-2xl border overflow-hidden shadow-hotel hover:shadow-elevated transition-smooth ${
                  i === 1
                    ? "border-accent shadow-elevated ring-2 ring-accent/30"
                    : "border-border"
                }`}
                data-ocid={`corporate.package_card.${i + 1}`}
              >
                {i === 1 && (
                  <div className="bg-accent text-accent-foreground text-xs font-bold text-center py-1.5 tracking-wider uppercase">
                    Most Popular
                  </div>
                )}
                <div className="p-6">
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                    <Building2 size={20} className="text-accent" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-primary mb-1">
                    {pkg.name}
                  </h3>
                  <div className="font-display text-3xl font-bold text-accent mb-1">
                    &#8377;{Number(pkg.ratePerRoomPerNight).toLocaleString()}
                    <span className="text-sm font-normal text-muted-foreground">
                      /room/night
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mb-3">
                    Min. {Number(pkg.minStay)} night
                    {Number(pkg.minStay) > 1 ? "s" : ""}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {pkg.description}
                  </p>
                  <div className="space-y-1.5 mb-4">
                    {pkg.includedServices.map((s) => (
                      <div key={s} className="flex items-center gap-2 text-sm">
                        <Check size={13} className="text-accent shrink-0" />
                        <span className="text-foreground">{s}</span>
                      </div>
                    ))}
                  </div>
                  {pkg.groupDiscountTiers && (
                    <Badge variant="secondary" className="text-xs">
                      {pkg.groupDiscountTiers}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Inquiry form */}
      <div className="bg-muted/30 py-16" data-ocid="corporate.inquiry_section">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl font-bold text-primary mb-2">
              Request a Corporate Quote
            </h2>
            <p className="text-muted-foreground">
              Share your requirements and our team will prepare a customised
              proposal within 24 hours.
            </p>
          </div>
          {submitted ? (
            <div
              className="bg-card border border-border rounded-2xl p-8 text-center"
              data-ocid="corporate.inquiry.success_state"
            >
              <div className="text-4xl mb-3">✅</div>
              <h3 className="font-display text-xl font-bold text-primary mb-2">
                Inquiry Received!
              </h3>
              <p className="text-muted-foreground">
                Our corporate team will reach out to you within 24 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-hotel"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Contact Name *</Label>
                  <div className="relative mt-1">
                    <User
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      value={inquiryForm.name}
                      onChange={(e) =>
                        setInquiryForm({ ...inquiryForm, name: e.target.value })
                      }
                      placeholder="Rajesh Kumar"
                      className="pl-9"
                      data-ocid="corporate.inquiry.name_input"
                    />
                  </div>
                </div>
                <div>
                  <Label>Company Name</Label>
                  <div className="relative mt-1">
                    <Building2
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      value={inquiryForm.company}
                      onChange={(e) =>
                        setInquiryForm({
                          ...inquiryForm,
                          company: e.target.value,
                        })
                      }
                      placeholder="Acme Corporation"
                      className="pl-9"
                      data-ocid="corporate.inquiry.company_input"
                    />
                  </div>
                </div>
                <div>
                  <Label>Email Address *</Label>
                  <div className="relative mt-1">
                    <Mail
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      type="email"
                      value={inquiryForm.email}
                      onChange={(e) =>
                        setInquiryForm({
                          ...inquiryForm,
                          email: e.target.value,
                        })
                      }
                      placeholder="rajesh@company.com"
                      className="pl-9"
                      data-ocid="corporate.inquiry.email_input"
                    />
                  </div>
                </div>
                <div>
                  <Label>Phone Number</Label>
                  <div className="relative mt-1">
                    <Phone
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      type="tel"
                      value={inquiryForm.phone}
                      onChange={(e) =>
                        setInquiryForm({
                          ...inquiryForm,
                          phone: e.target.value,
                        })
                      }
                      placeholder="+91 98765 43210"
                      className="pl-9"
                      data-ocid="corporate.inquiry.phone_input"
                    />
                  </div>
                </div>
              </div>
              <div>
                <Label>Number of Rooms Required</Label>
                <Input
                  type="number"
                  min={1}
                  value={inquiryForm.rooms}
                  onChange={(e) =>
                    setInquiryForm({ ...inquiryForm, rooms: e.target.value })
                  }
                  className="mt-1 max-w-xs"
                  data-ocid="corporate.inquiry.rooms_input"
                />
              </div>
              <div>
                <Label>Additional Requirements</Label>
                <textarea
                  value={inquiryForm.message}
                  onChange={(e) =>
                    setInquiryForm({ ...inquiryForm, message: e.target.value })
                  }
                  rows={3}
                  placeholder="Tell us about your travel requirements, dates, and any special needs…"
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm resize-none focus:outline-none focus:ring-1 focus:ring-ring"
                  data-ocid="corporate.inquiry.message_textarea"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                data-ocid="corporate.inquiry.submit_button"
              >
                <MessageSquare size={16} className="mr-2" /> Submit Inquiry
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
