import type { BookingPublic } from "@/backend";
import { BookingStatus } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useUpdateBookingStatus } from "@/hooks/useAdmin";
import { useBookings } from "@/hooks/useBooking";
import { useHotels } from "@/hooks/useHotels";
import { ChevronDown, ChevronRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

function statusColor(s: BookingStatus) {
  const map: Record<BookingStatus, string> = {
    [BookingStatus.Confirmed]: "bg-green-100 text-green-800",
    [BookingStatus.PendingPayment]: "bg-yellow-100 text-yellow-800",
    [BookingStatus.CheckedIn]: "bg-blue-100 text-blue-800",
    [BookingStatus.CheckedOut]: "bg-muted text-muted-foreground",
    [BookingStatus.Cancelled]: "bg-red-100 text-red-800",
  };
  return map[s] ?? "bg-muted text-muted-foreground";
}

function formatCurrency(v: bigint) {
  return `₹${Number(v).toLocaleString("en-IN")}`;
}

function BookingRow({
  booking,
  hotelName,
  onStatusChange,
}: {
  booking: BookingPublic;
  hotelName: string;
  onStatusChange: (id: bigint, s: BookingStatus) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <tr
        className="hover:bg-muted/20 cursor-pointer"
        onClick={() => setExpanded((p) => !p)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setExpanded((p) => !p);
        }}
      >
        <td className="px-4 py-3">
          <button
            type="button"
            className="text-muted-foreground"
            aria-label="toggle row"
          >
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
        </td>
        <td className="px-4 py-3 font-medium">{booking.guestName}</td>
        <td className="px-4 py-3 text-muted-foreground">{hotelName}</td>
        <td className="px-4 py-3 text-muted-foreground">{booking.checkIn}</td>
        <td className="px-4 py-3 text-muted-foreground">{booking.checkOut}</td>
        <td className="px-4 py-3 font-semibold">
          {formatCurrency(booking.totalAmount)}
        </td>
        <td
          className="px-4 py-3"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <select
            value={booking.bookingStatus}
            onChange={(e) =>
              onStatusChange(booking.id, e.target.value as BookingStatus)
            }
            className={`rounded-full px-2 py-0.5 text-xs font-semibold border-0 cursor-pointer ${statusColor(booking.bookingStatus)}`}
            data-ocid={`bookings.status_select.${booking.id.toString()}`}
          >
            {Object.values(BookingStatus).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </td>
      </tr>
      {expanded && (
        <tr className="bg-muted/10">
          <td colSpan={7} className="px-6 py-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              {(
                [
                  ["Email", booking.guestEmail],
                  ["Phone", booking.guestPhone],
                  ["Guests", booking.guestCount.toString()],
                  ["Room ID", booking.roomId.toString()],
                  ["Payment Status", booking.paymentStatus.toString()],
                  ["Razorpay Order", booking.razorpayOrderId || "—"],
                  ["Special Requests", booking.specialRequests || "None"],
                ] as [string, string][]
              ).map(([k, v]) => (
                <div key={k}>
                  <p className="text-xs text-muted-foreground">{k}</p>
                  <p className="font-medium text-foreground break-words">{v}</p>
                </div>
              ))}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export default function AdminBookings() {
  const { data: bookings = [], isLoading } = useBookings();
  const { data: hotels = [] } = useHotels();
  const updateStatus = useUpdateBookingStatus();

  const [search, setSearch] = useState("");
  const [hotelFilter, setHotelFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchSearch =
        !search ||
        b.guestName.toLowerCase().includes(search.toLowerCase()) ||
        b.guestEmail.toLowerCase().includes(search.toLowerCase());
      const matchHotel = !hotelFilter || b.hotelId.toString() === hotelFilter;
      const matchStatus = !statusFilter || b.bookingStatus === statusFilter;
      return matchSearch && matchHotel && matchStatus;
    });
  }, [bookings, search, hotelFilter, statusFilter]);

  const handleStatusChange = async (id: bigint, status: BookingStatus) => {
    try {
      await updateStatus.mutateAsync({ id, status });
      toast.success("Status updated");
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="space-y-5" data-ocid="bookings.page">
      <div>
        <h2 className="font-display text-2xl font-bold text-primary">
          Bookings
        </h2>
        <p className="text-muted-foreground text-sm mt-0.5">
          All reservations across all properties
        </p>
      </div>

      {/* Filters */}
      <div
        className="flex flex-wrap gap-3 items-center"
        data-ocid="bookings.filters_section"
      >
        <div className="relative flex-1 min-w-[180px]">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by guest name / email..."
            className="pl-8"
            data-ocid="bookings.search_input"
          />
        </div>
        <select
          value={hotelFilter}
          onChange={(e) => setHotelFilter(e.target.value)}
          className="border border-input rounded-md px-3 py-2 text-sm bg-background"
          data-ocid="bookings.hotel_filter_select"
        >
          <option value="">All Hotels</option>
          {hotels.map((h) => (
            <option key={h.id.toString()} value={h.id.toString()}>
              {h.name}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-input rounded-md px-3 py-2 text-sm bg-background"
          data-ocid="bookings.status_filter_select"
        >
          <option value="">All Statuses</option>
          {Object.values(BookingStatus).map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-14" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="bookings.empty_state"
        >
          No bookings found.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th className="w-8 px-4 py-3" />
                {[
                  "Guest",
                  "Hotel",
                  "Check-In",
                  "Check-Out",
                  "Amount",
                  "Status",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-xs font-semibold tracking-wide"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((b, idx) => {
                const hotel = hotels.find((h) => h.id === b.hotelId);
                return (
                  <BookingRow
                    key={b.id.toString()}
                    booking={b}
                    hotelName={hotel?.name ?? "—"}
                    onStatusChange={handleStatusChange}
                    data-ocid={`bookings.item.${idx + 1}`}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
