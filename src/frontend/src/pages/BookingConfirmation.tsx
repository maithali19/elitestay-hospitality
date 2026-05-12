import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useBooking } from "@/hooks/useBooking";
import { useHotel } from "@/hooks/useHotels";
import { useSearch } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Calendar, CheckCircle, Download, Home, Phone } from "lucide-react";

export default function BookingConfirmation() {
  const { bookingId } = useSearch({
    from: "/public-layout/booking/confirmation",
  });
  const id = bookingId ? BigInt(bookingId) : null;
  const { data: booking, isLoading } = useBooking(id);
  const hotelId = booking ? booking.hotelId : null;
  const { data: hotel } = useHotel(hotelId);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-xl">
        <Skeleton className="h-12 w-12 rounded-full mx-auto mb-4" />
        <Skeleton className="h-8 w-64 mx-auto mb-3" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    );
  }

  if (!booking) {
    return (
      <div
        className="container mx-auto px-4 py-24 text-center"
        data-ocid="confirmation.error_state"
      >
        <div className="text-4xl mb-3">❓</div>
        <h2 className="font-display text-2xl font-bold text-primary mb-2">
          Booking Not Found
        </h2>
        <p className="text-muted-foreground mb-6">
          We couldn't find your booking. Please contact support.
        </p>
        <Link to="/">
          <Button variant="outline">Return Home</Button>
        </Link>
      </div>
    );
  }

  const nights = Math.max(
    1,
    Math.ceil(
      (new Date(booking.checkOut).getTime() -
        new Date(booking.checkIn).getTime()) /
        86400000,
    ),
  );

  return (
    <div
      className="bg-background min-h-screen py-12"
      data-ocid="confirmation.page"
    >
      <div className="container mx-auto px-4 max-w-xl">
        {/* Success header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-green-600" />
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-muted-foreground">
            Your reservation has been successfully placed. A confirmation has
            been sent to <strong>{booking.guestEmail}</strong>.
          </p>
        </div>

        {/* Booking card */}
        <div
          className="bg-card border border-border rounded-2xl overflow-hidden shadow-hotel mb-6"
          data-ocid="confirmation.booking_card"
        >
          {/* Header */}
          <div className="bg-primary px-5 py-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-primary-foreground/60 uppercase tracking-wider mb-0.5">
                  Booking Reference
                </div>
                <div className="font-display text-xl font-bold text-accent">
                  ES-{booking.id.toString().padStart(6, "0")}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-primary-foreground/60">Status</div>
                <div className="text-sm font-semibold text-accent">
                  {booking.bookingStatus}
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                  Hotel
                </div>
                <div className="font-medium text-primary">
                  {hotel?.name ?? "EliteStay"}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                  Guest
                </div>
                <div className="font-medium text-primary">
                  {booking.guestName}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                  Check-in
                </div>
                <div className="flex items-center gap-1 font-medium text-primary">
                  <Calendar size={12} className="text-accent" />
                  {booking.checkIn}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                  Check-out
                </div>
                <div className="flex items-center gap-1 font-medium text-primary">
                  <Calendar size={12} className="text-accent" />
                  {booking.checkOut}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                  Nights
                </div>
                <div className="font-medium text-primary">{nights}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                  Guests
                </div>
                <div className="font-medium text-primary">
                  {Number(booking.guestCount)}
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-3 flex justify-between">
              <div className="text-sm font-semibold text-primary">
                Amount Paid
              </div>
              <div className="font-display text-xl font-bold text-accent">
                &#8377;{(Number(booking.totalAmount) / 100).toLocaleString()}
              </div>
            </div>

            {booking.specialRequests && (
              <div className="bg-muted/40 rounded-lg p-3 text-xs text-muted-foreground">
                <span className="font-medium text-primary">
                  Special Requests:{" "}
                </span>
                {booking.specialRequests}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.print()}
            className="flex items-center gap-2 border-primary/30 text-primary"
            data-ocid="confirmation.print_button"
          >
            <Download size={16} /> Print / Download
          </Button>
          <Link to="/" className="flex-1" data-ocid="confirmation.home_button">
            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold flex items-center gap-2">
              <Home size={16} /> Back to Home
            </Button>
          </Link>
        </div>

        {/* Support */}
        <div className="mt-6 text-center text-xs text-muted-foreground">
          Need help? Call us at{" "}
          <a
            href="tel:+917122221100"
            className="text-accent font-medium flex-inline items-center gap-0.5"
          >
            <Phone size={10} className="inline" /> +91 712 222 1100
          </a>
        </div>
      </div>
    </div>
  );
}
