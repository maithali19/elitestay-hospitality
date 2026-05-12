import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const HOTELS = [
  {
    name: "EliteStay Sitabuldi",
    address: "12, Central Avenue, Sitabuldi, Nagpur – 440012",
    phone: "+91 712 222 1100",
    email: "sitabuldi@elitestayhospitality.com",
    hours: "Reception: 24 hours | Check-in: 2 PM | Check-out: 11 AM",
    mapSrc: "https://maps.google.com/maps?q=Sitabuldi+Nagpur&output=embed",
    img: "/assets/img-20260427-wa0013-019e1d62-3a73-7347-bd90-9816bf87eba0.jpg",
  },
  {
    name: "EliteStay Dharampeth",
    address: "45, Wardha Road, Dharampeth, Nagpur – 440010",
    phone: "+91 712 233 2200",
    email: "dharampeth@elitestayhospitality.com",
    hours: "Reception: 24 hours | Check-in: 2 PM | Check-out: 11 AM",
    mapSrc: "https://maps.google.com/maps?q=Dharampeth+Nagpur&output=embed",
    img: "/assets/img-20260427-wa0017-019e1d62-3acb-71fc-b678-ff016cfd694c.jpg",
  },
  {
    name: "EliteStay Manish Nagar",
    address: "8, South Ambazari Road, Manish Nagar, Nagpur – 440015",
    phone: "+91 712 244 3300",
    email: "manishnagar@elitestayhospitality.com",
    hours: "Reception: 24 hours | Check-in: 2 PM | Check-out: 11 AM",
    mapSrc: "https://maps.google.com/maps?q=Manish+Nagar+Nagpur&output=embed",
    img: "/assets/img-20260427-wa0015-019e1d62-3ade-738b-a63b-13f315a44e6a.jpg",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitted(true);
    toast.success("Message sent! We'll get back to you within 24 hours.");
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-accent">
            Get in Touch
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mt-2 mb-2">
            Contact Us
          </h1>
          <p className="text-muted-foreground max-w-lg">
            Our team is available around the clock to assist with reservations,
            inquiries, and any special requirements.
          </p>
        </div>
      </div>

      {/* Hotel contacts */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="font-display text-2xl font-bold text-primary mb-6">
          Our Properties
        </h2>
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          data-ocid="contact.hotels_section"
        >
          {HOTELS.map((hotel, i) => (
            <div
              key={hotel.name}
              className="bg-card rounded-2xl border border-border shadow-hotel overflow-hidden"
              data-ocid={`contact.hotel_card.${i + 1}`}
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={hotel.img}
                  alt={hotel.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-primary mb-3">
                  {hotel.name}
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-accent mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">
                      {hotel.address}
                    </span>
                  </div>
                  <a
                    href={`tel:${hotel.phone}`}
                    className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-smooth"
                  >
                    <Phone size={14} className="text-accent" /> {hotel.phone}
                  </a>
                  <a
                    href={`mailto:${hotel.email}`}
                    className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-smooth"
                  >
                    <Mail size={14} className="text-accent" /> {hotel.email}
                  </a>
                  <div className="flex items-start gap-2">
                    <Clock size={14} className="text-accent mt-0.5 shrink-0" />
                    <span className="text-muted-foreground text-xs">
                      {hotel.hours}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Maps + contact form */}
      <div className="bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Map embeds */}
            <div>
              <h2 className="font-display text-xl font-bold text-primary mb-4">
                Find Us
              </h2>
              <div className="space-y-4">
                {HOTELS.map((h) => (
                  <div
                    key={h.name}
                    className="rounded-xl overflow-hidden border border-border shadow-hotel"
                    data-ocid="contact.map_section"
                  >
                    <div className="bg-card px-4 py-2 text-sm font-medium text-primary border-b border-border">
                      {h.name}
                    </div>
                    <iframe
                      title={h.name}
                      src={h.mapSrc}
                      width="100%"
                      height="160"
                      loading="lazy"
                      className="block"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Contact form */}
            <div data-ocid="contact.form_section">
              <h2 className="font-display text-xl font-bold text-primary mb-4">
                Send a Message
              </h2>
              {submitted ? (
                <div
                  className="bg-card border border-border rounded-2xl p-8 text-center"
                  data-ocid="contact.form.success_state"
                >
                  <div className="text-4xl mb-3">📨</div>
                  <h3 className="font-display text-xl font-bold text-primary mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground">
                    We'll respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-hotel"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label>Your Name *</Label>
                      <div className="relative mt-1">
                        <User
                          size={14}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />
                        <Input
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          placeholder="Amit Patel"
                          className="pl-9"
                          data-ocid="contact.form.name_input"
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
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          placeholder="amit@example.com"
                          className="pl-9"
                          data-ocid="contact.form.email_input"
                        />
                      </div>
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
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="pl-9"
                        data-ocid="contact.form.phone_input"
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Subject</Label>
                    <Input
                      value={form.subject}
                      onChange={(e) =>
                        setForm({ ...form, subject: e.target.value })
                      }
                      placeholder="Booking enquiry, feedback, etc."
                      className="mt-1"
                      data-ocid="contact.form.subject_input"
                    />
                  </div>
                  <div>
                    <Label>Message *</Label>
                    <div className="relative mt-1">
                      <MessageSquare
                        size={14}
                        className="absolute left-3 top-3 text-muted-foreground"
                      />
                      <textarea
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        rows={4}
                        placeholder="How can we help you?"
                        className="w-full pl-9 pr-3 py-2 border border-input rounded-md bg-background text-sm resize-none focus:outline-none focus:ring-1 focus:ring-ring"
                        data-ocid="contact.form.message_textarea"
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                    data-ocid="contact.form.submit_button"
                  >
                    <Send size={16} className="mr-2" /> Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
