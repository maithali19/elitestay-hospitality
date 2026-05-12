import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useSubmitBanquetInquiry } from "@/hooks/useBooking";
import { useBanquetHalls } from "@/hooks/useHotels";
import {
  Calendar,
  ChevronRight,
  Mail,
  MessageSquare,
  Phone,
  Star,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const FALLBACK_HALLS = [
  {
    id: "1",
    name: "Grand Ballroom",
    capacity: 600n,
    basePricing: 150000n,
    description:
      "Our flagship ballroom — an opulent space for weddings, gala dinners, and large corporate events, with state-of-the-art AV and a full-service kitchen.",
    amenities: [
      "AV System",
      "Stage",
      "Dance Floor",
      "Full Catering",
      "Valet Parking",
    ],
    photo:
      "/assets/img-20260427-wa0023-019e1d62-3e82-74ac-9c1b-3a8bd07a060c.jpg",
    hotelId: "1",
  },
  {
    id: "2",
    name: "Crystal Hall",
    capacity: 300n,
    basePricing: 80000n,
    description:
      "Elegant mid-sized venue ideal for corporate conferences, product launches, and private celebrations with modern décor.",
    amenities: ["Projector", "Mic System", "Bridal Suite", "Catering", "AC"],
    photo:
      "/assets/img-20260427-wa0020-019e1d62-4133-73ee-bd68-38e447a46f63.jpg",
    hotelId: "2",
  },
  {
    id: "3",
    name: "Garden Terrace",
    capacity: 150n,
    basePricing: 40000n,
    description:
      "An open-air terrace with lush greenery — perfect for intimate wedding receptions, sundowners, and private parties.",
    amenities: ["Open Air", "Garden View", "Lighting", "Bar Setup"],
    photo:
      "/assets/img-20260427-wa0019-019e1d62-3de3-7669-b1a6-47905cca5397.jpg",
    hotelId: "3",
  },
];

export default function Banquets() {
  const { data: halls = [], isLoading: hallsLoading } = useBanquetHalls();
  const submitInquiry = useSubmitBanquetInquiry();

  const displayHalls = halls.length > 0 ? halls : FALLBACK_HALLS;

  const [selectedHallId, setSelectedHallId] = useState("");
  const [form, setForm] = useState({
    guestName: "",
    guestEmail: "",
    guestPhone: "",
    eventDate: "",
    eventType: "",
    guestCount: "50",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.guestName || !form.guestEmail || !selectedHallId) {
      toast.error(
        "Please fill in all required fields and select a banquet hall.",
      );
      return;
    }
    const selectedHall = displayHalls.find(
      (h) => h.id?.toString() === selectedHallId,
    );
    if (!selectedHall) {
      toast.error("Invalid hall selection.");
      return;
    }

    if (halls.length > 0) {
      try {
        await submitInquiry.mutateAsync({
          banquetHallId: BigInt(selectedHallId),
          hotelId: BigInt(selectedHall.hotelId?.toString() ?? "1"),
          guestName: form.guestName,
          guestEmail: form.guestEmail,
          guestPhone: form.guestPhone,
          eventDate: form.eventDate,
          eventType: form.eventType,
          guestCount: BigInt(form.guestCount),
          message: form.message,
        });
      } catch {
        toast.error("Failed to submit inquiry. Please try again.");
        return;
      }
    }
    setSubmitted(true);
    toast.success(
      "Inquiry submitted! Our events team will contact you within 24 hours.",
    );
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-accent">
            Events &amp; Celebrations
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mt-2 mb-2">
            Banquet Halls
          </h1>
          <p className="text-muted-foreground max-w-lg">
            Celebrate life's milestones in spaces designed for grandeur — from
            intimate gatherings to lavish weddings.
          </p>
        </div>
      </div>

      {/* Halls */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="font-display text-2xl font-bold text-primary mb-6">
          Our Venues
        </h2>
        {hallsLoading ? (
          <div className="space-y-6">
            {["a", "b"].map((k) => (
              <Skeleton key={k} className="h-48 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-6" data-ocid="banquets.halls_list">
            {displayHalls.map((hall, i) => (
              <div
                key={hall.id?.toString() ?? i}
                className="bg-card rounded-2xl border border-border shadow-hotel overflow-hidden flex flex-col md:flex-row hover:shadow-elevated transition-smooth"
                data-ocid={`banquets.hall_card.${i + 1}`}
              >
                <div className="md:w-64 h-48 md:h-auto shrink-0 overflow-hidden">
                  <img
                    src={
                      "photo" in hall
                        ? hall.photo
                        : (hall.photos?.[0]?.getDirectURL() ??
                          "/assets/img-20260427-wa0023-019e1d62-3e82-74ac-9c1b-3a8bd07a060c.jpg")
                    }
                    alt={hall.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-primary">
                        {hall.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Users size={13} className="text-accent" />
                        <span className="text-sm text-muted-foreground">
                          Up to {Number(hall.capacity)} guests
                        </span>
                        <Star size={13} className="text-accent ml-2" />
                        <span className="text-sm text-muted-foreground">
                          Premium Venue
                        </span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-display text-xl font-bold text-accent">
                        &#8377;{Number(hall.basePricing).toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        starting price
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {hall.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {(hall.amenities ?? []).map((a: string) => (
                      <Badge key={a} variant="secondary" className="text-xs">
                        {a}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                    onClick={() => setSelectedHallId(hall.id?.toString() ?? "")}
                    data-ocid={`banquets.hall_card.${i + 1}.inquire_button`}
                  >
                    Enquire Now <ChevronRight size={14} className="ml-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Inquiry form */}
      <div className="bg-muted/30 py-16" data-ocid="banquets.inquiry_section">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl font-bold text-primary mb-2">
              Book a Banquet Hall
            </h2>
            <p className="text-muted-foreground">
              Fill in the form below and our events coordinator will get back to
              you within 4 hours.
            </p>
          </div>
          {submitted ? (
            <div
              className="bg-card border border-border rounded-2xl p-8 text-center"
              data-ocid="banquets.inquiry.success_state"
            >
              <div className="text-4xl mb-3">🎉</div>
              <h3 className="font-display text-xl font-bold text-primary mb-2">
                Inquiry Received!
              </h3>
              <p className="text-muted-foreground">
                Our events team will contact you within 4 hours to discuss your
                requirements.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-hotel"
            >
              <div>
                <Label>Select Venue *</Label>
                <select
                  value={selectedHallId}
                  onChange={(e) => setSelectedHallId(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  data-ocid="banquets.inquiry.hall_select"
                >
                  <option value="">— Select a banquet hall —</option>
                  {displayHalls.map((h) => (
                    <option
                      key={h.id?.toString()}
                      value={h.id?.toString() ?? ""}
                    >
                      {h.name} (Up to {Number(h.capacity)} guests)
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Your Name *</Label>
                  <div className="relative mt-1">
                    <User
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      value={form.guestName}
                      onChange={(e) =>
                        setForm({ ...form, guestName: e.target.value })
                      }
                      placeholder="Priya Mehta"
                      className="pl-9"
                      data-ocid="banquets.inquiry.name_input"
                    />
                  </div>
                </div>
                <div>
                  <Label>Email *</Label>
                  <div className="relative mt-1">
                    <Mail
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      type="email"
                      value={form.guestEmail}
                      onChange={(e) =>
                        setForm({ ...form, guestEmail: e.target.value })
                      }
                      placeholder="priya@example.com"
                      className="pl-9"
                      data-ocid="banquets.inquiry.email_input"
                    />
                  </div>
                </div>
                <div>
                  <Label>Phone</Label>
                  <div className="relative mt-1">
                    <Phone
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      type="tel"
                      value={form.guestPhone}
                      onChange={(e) =>
                        setForm({ ...form, guestPhone: e.target.value })
                      }
                      placeholder="+91 98765 43210"
                      className="pl-9"
                      data-ocid="banquets.inquiry.phone_input"
                    />
                  </div>
                </div>
                <div>
                  <Label>Event Date</Label>
                  <div className="relative mt-1">
                    <Calendar
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      type="date"
                      value={form.eventDate}
                      onChange={(e) =>
                        setForm({ ...form, eventDate: e.target.value })
                      }
                      className="pl-9"
                      data-ocid="banquets.inquiry.date_input"
                    />
                  </div>
                </div>
                <div>
                  <Label>Event Type</Label>
                  <select
                    value={form.eventType}
                    onChange={(e) =>
                      setForm({ ...form, eventType: e.target.value })
                    }
                    className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                    data-ocid="banquets.inquiry.event_type_select"
                  >
                    <option value="">— Select type —</option>
                    <option>Wedding</option>
                    <option>Reception</option>
                    <option>Corporate Conference</option>
                    <option>Birthday</option>
                    <option>Product Launch</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <Label>Expected Guest Count</Label>
                  <Input
                    type="number"
                    min={1}
                    value={form.guestCount}
                    onChange={(e) =>
                      setForm({ ...form, guestCount: e.target.value })
                    }
                    className="mt-1"
                    data-ocid="banquets.inquiry.count_input"
                  />
                </div>
              </div>
              <div>
                <Label>Additional Details</Label>
                <textarea
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  rows={3}
                  placeholder="Décor preferences, catering requirements, AV needs…"
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm resize-none focus:outline-none focus:ring-1 focus:ring-ring"
                  data-ocid="banquets.inquiry.message_textarea"
                />
              </div>
              <Button
                type="submit"
                disabled={submitInquiry.isPending}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                data-ocid="banquets.inquiry.submit_button"
              >
                <MessageSquare size={16} className="mr-2" />
                {submitInquiry.isPending ? "Submitting…" : "Submit Inquiry"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
