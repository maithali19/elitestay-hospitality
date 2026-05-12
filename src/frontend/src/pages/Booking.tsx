import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCreateBooking,
  useInitiatePayment,
  useVerifyPayment,
} from "@/hooks/useBooking";
import { useHotels, useRoomCategories } from "@/hooks/useHotels";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { Check, CreditCard, Hotel, User } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => { open(): void };
  }
}

interface RazorpayOptions {
  key: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  image?: string;
  handler: (response: {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
  }) => void;
  prefill?: { name?: string; email?: string; contact?: string };
  theme?: { color?: string };
}

const STEPS = [
  { id: 1, label: "Select Room", icon: Hotel },
  { id: 2, label: "Guest Details", icon: User },
  { id: 3, label: "Payment", icon: CreditCard },
];

export default function Booking() {
  const search = useSearch({ from: "/public-layout/booking" });
  const navigate = useNavigate();

  const { data: hotels = [], isLoading: hotelsLoading } = useHotels();
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    hotelId: search.hotelId ?? "",
    roomId: search.roomId ?? "",
    checkIn: new Date().toISOString().split("T")[0],
    checkOut: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    guests: 1,
    guestName: "",
    guestEmail: "",
    guestPhone: "",
    specialRequests: "",
  });

  const selectedHotelId = form.hotelId ? BigInt(form.hotelId) : null;
  const { data: rooms = [], isLoading: roomsLoading } =
    useRoomCategories(selectedHotelId);

  const selectedRoom = rooms.find((r) => r.id.toString() === form.roomId);
  const nights = Math.max(
    1,
    Math.ceil(
      (new Date(form.checkOut).getTime() - new Date(form.checkIn).getTime()) /
        86400000,
    ),
  );
  const totalAmount = selectedRoom
    ? Number(selectedRoom.basePricePerNight) * nights
    : 0;

  const createBooking = useCreateBooking();
  const initiatePayment = useInitiatePayment();
  const verifyPayment = useVerifyPayment();

  const handlePayment = async () => {
    if (!form.hotelId || !form.roomId) {
      toast.error("Please select a hotel and room.");
      return;
    }
    try {
      const bookingInput = {
        hotelId: BigInt(form.hotelId),
        roomId: BigInt(form.roomId),
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        guestCount: BigInt(form.guests),
        guestName: form.guestName,
        guestEmail: form.guestEmail,
        guestPhone: form.guestPhone,
        specialRequests: form.specialRequests,
        totalAmount: BigInt(Math.round(totalAmount * 100)),
      };
      const bookingId = await createBooking.mutateAsync(bookingInput);
      const orderJson = await initiatePayment.mutateAsync(bookingId);
      const order = JSON.parse(orderJson) as {
        id: string;
        amount: number;
        currency: string;
        key: string;
      };

      const rzp = new window.Razorpay({
        key: order.key,
        order_id: order.id,
        amount: order.amount,
        currency: order.currency,
        name: "EliteStay Hospitality",
        description: `Booking at ${hotels.find((h) => h.id.toString() === form.hotelId)?.name ?? "EliteStay"}`,
        prefill: {
          name: form.guestName,
          email: form.guestEmail,
          contact: form.guestPhone,
        },
        theme: { color: "#b8941f" },
        handler: async (response) => {
          try {
            await verifyPayment.mutateAsync({
              bookingId,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              razorpaySignature: response.razorpay_signature,
            });
            navigate({
              to: "/booking/confirmation",
              search: { bookingId: bookingId.toString() },
            });
          } catch {
            toast.error("Payment verification failed. Please contact support.");
          }
        },
      });
      rzp.open();
    } catch (_err) {
      toast.error("Booking failed. Please try again.");
    }
  };

  const step1Valid =
    !!form.hotelId &&
    !!form.roomId &&
    !!form.checkIn &&
    !!form.checkOut &&
    new Date(form.checkOut) > new Date(form.checkIn);
  const step2Valid = !!form.guestName && !!form.guestEmail && !!form.guestPhone;

  return (
    <div className="bg-background min-h-screen">
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
            Complete Your Booking
          </h1>
          {/* Steps */}
          <div className="flex items-center gap-0" data-ocid="booking.steps">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center">
                <div
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-smooth ${
                    step === s.id
                      ? "bg-accent text-accent-foreground"
                      : step > s.id
                        ? "bg-primary/20 text-primary"
                        : "bg-muted text-muted-foreground"
                  }`}
                  data-ocid={`booking.step.${s.id}`}
                >
                  {step > s.id ? <Check size={14} /> : <s.icon size={14} />}
                  <span className="hidden sm:inline">{s.label}</span>
                  <span className="sm:hidden">{s.id}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`h-px w-6 md:w-12 mx-1 ${step > s.id ? "bg-primary/30" : "bg-border"}`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-5" data-ocid="booking.step1_panel">
            <h2 className="font-display text-xl font-bold text-primary">
              Select Hotel &amp; Room
            </h2>
            <div>
              <Label>Hotel</Label>
              {hotelsLoading ? (
                <Skeleton className="h-10 mt-1" />
              ) : (
                <select
                  value={form.hotelId}
                  onChange={(e) =>
                    setForm({ ...form, hotelId: e.target.value, roomId: "" })
                  }
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  data-ocid="booking.hotel_select"
                >
                  <option value="">— Select a hotel —</option>
                  {hotels.map((h) => (
                    <option key={h.id.toString()} value={h.id.toString()}>
                      {h.name}
                    </option>
                  ))}
                </select>
              )}
            </div>
            {form.hotelId && (
              <div>
                <Label>Room Type</Label>
                {roomsLoading ? (
                  <Skeleton className="h-10 mt-1" />
                ) : (
                  <select
                    value={form.roomId}
                    onChange={(e) =>
                      setForm({ ...form, roomId: e.target.value })
                    }
                    className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                    data-ocid="booking.room_select"
                  >
                    <option value="">— Select a room —</option>
                    {rooms.map((r) => (
                      <option key={r.id.toString()} value={r.id.toString()}>
                        {r.name} — ₹
                        {Number(r.basePricePerNight).toLocaleString()}/night
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Check-in</Label>
                <Input
                  type="date"
                  value={form.checkIn}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) =>
                    setForm({ ...form, checkIn: e.target.value })
                  }
                  className="mt-1"
                  data-ocid="booking.checkin_input"
                />
              </div>
              <div>
                <Label>Check-out</Label>
                <Input
                  type="date"
                  value={form.checkOut}
                  min={form.checkIn}
                  onChange={(e) =>
                    setForm({ ...form, checkOut: e.target.value })
                  }
                  className="mt-1"
                  data-ocid="booking.checkout_input"
                />
              </div>
            </div>
            <div className="max-w-xs">
              <Label>Guests</Label>
              <select
                value={form.guests}
                onChange={(e) =>
                  setForm({ ...form, guests: Number(e.target.value) })
                }
                className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="booking.guests_select"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} guest{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
            {selectedRoom && (
              <div className="bg-accent/10 border border-accent/30 rounded-xl p-4">
                <div className="text-sm font-medium text-primary mb-1">
                  {selectedRoom.name} &bull; {nights} night
                  {nights > 1 ? "s" : ""}
                </div>
                <div className="font-display text-2xl font-bold text-accent">
                  &#8377;{totalAmount.toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  Total estimated amount
                </div>
              </div>
            )}
            <Button
              type="button"
              disabled={!step1Valid}
              onClick={() => setStep(2)}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8"
              data-ocid="booking.next_step1_button"
            >
              Continue to Guest Details
            </Button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-5" data-ocid="booking.step2_panel">
            <h2 className="font-display text-xl font-bold text-primary">
              Guest Details
            </h2>
            <div>
              <Label>Full Name</Label>
              <Input
                value={form.guestName}
                onChange={(e) =>
                  setForm({ ...form, guestName: e.target.value })
                }
                placeholder="Rahul Sharma"
                className="mt-1"
                data-ocid="booking.guest_name_input"
              />
            </div>
            <div>
              <Label>Email Address</Label>
              <Input
                type="email"
                value={form.guestEmail}
                onChange={(e) =>
                  setForm({ ...form, guestEmail: e.target.value })
                }
                placeholder="rahul@company.com"
                className="mt-1"
                data-ocid="booking.guest_email_input"
              />
            </div>
            <div>
              <Label>Phone Number</Label>
              <Input
                type="tel"
                value={form.guestPhone}
                onChange={(e) =>
                  setForm({ ...form, guestPhone: e.target.value })
                }
                placeholder="+91 98765 43210"
                className="mt-1"
                data-ocid="booking.guest_phone_input"
              />
            </div>
            <div>
              <Label>
                Special Requests{" "}
                <span className="text-muted-foreground text-xs">
                  (optional)
                </span>
              </Label>
              <textarea
                value={form.specialRequests}
                onChange={(e) =>
                  setForm({ ...form, specialRequests: e.target.value })
                }
                placeholder="e.g. High floor room, extra towels, early check-in…"
                rows={3}
                className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm resize-none focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="booking.special_requests_textarea"
              />
            </div>
            <div className="bg-muted/40 rounded-xl p-4 text-sm">
              <div className="font-medium text-primary mb-2">
                Booking Summary
              </div>
              <div className="grid grid-cols-2 gap-1 text-muted-foreground">
                <span>Hotel:</span>
                <span className="text-primary">
                  {hotels.find((h) => h.id.toString() === form.hotelId)?.name}
                </span>
                <span>Room:</span>
                <span className="text-primary">{selectedRoom?.name}</span>
                <span>Check-in:</span>
                <span className="text-primary">{form.checkIn}</span>
                <span>Check-out:</span>
                <span className="text-primary">{form.checkOut}</span>
                <span>Nights:</span>
                <span className="text-primary">{nights}</span>
                <span className="font-semibold text-primary">Total:</span>
                <span className="font-bold text-accent">
                  &#8377;{totalAmount.toLocaleString()}
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
                className="px-6"
                data-ocid="booking.back_step2_button"
              >
                Back
              </Button>
              <Button
                type="button"
                disabled={!step2Valid}
                onClick={() => setStep(3)}
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8"
                data-ocid="booking.next_step2_button"
              >
                Proceed to Payment
              </Button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-5" data-ocid="booking.step3_panel">
            <h2 className="font-display text-xl font-bold text-primary">
              Confirm &amp; Pay
            </h2>
            <div className="bg-card border border-border rounded-xl p-5 space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-2 text-muted-foreground">
                <span>Guest:</span>
                <span className="text-primary font-medium">
                  {form.guestName}
                </span>
                <span>Email:</span>
                <span className="text-primary">{form.guestEmail}</span>
                <span>Phone:</span>
                <span className="text-primary">{form.guestPhone}</span>
                <span>Hotel:</span>
                <span className="text-primary">
                  {hotels.find((h) => h.id.toString() === form.hotelId)?.name}
                </span>
                <span>Room:</span>
                <span className="text-primary">{selectedRoom?.name}</span>
                <span>Dates:</span>
                <span className="text-primary">
                  {form.checkIn} → {form.checkOut}
                </span>
                <span>Guests:</span>
                <span className="text-primary">{form.guests}</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-display">
                <span className="font-semibold text-primary">Total Amount</span>
                <span className="text-2xl font-bold text-accent">
                  &#8377;{totalAmount.toLocaleString()}
                </span>
              </div>
            </div>
            <div className="bg-accent/10 border border-accent/30 rounded-lg p-3 flex items-center gap-2 text-xs text-muted-foreground">
              <CreditCard size={14} className="text-accent shrink-0" />
              Secure payment powered by Razorpay. Cards, UPI, Net Banking and
              Wallets accepted.
            </div>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(2)}
                className="px-6"
                data-ocid="booking.back_step3_button"
              >
                Back
              </Button>
              <Button
                type="button"
                onClick={handlePayment}
                disabled={createBooking.isPending || initiatePayment.isPending}
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8"
                data-ocid="booking.pay_now_button"
              >
                {createBooking.isPending || initiatePayment.isPending
                  ? "Processing…"
                  : `Pay ₹${totalAmount.toLocaleString()}`}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
