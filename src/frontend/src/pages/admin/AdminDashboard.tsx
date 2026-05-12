import { BookingStatus } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useBookings } from "@/hooks/useBooking";
import { useHotels } from "@/hooks/useHotels";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  Hotel,
  IndianRupee,
} from "lucide-react";
import { useMemo } from "react";

function formatCurrency(amount: bigint) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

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

export default function AdminDashboard() {
  const { data: bookings = [], isLoading: bLoading } = useBookings();
  const { data: hotels = [], isLoading: hLoading } = useHotels();

  const stats = useMemo(() => {
    const total = bookings.length;
    const revenue = bookings
      .filter(
        (b) =>
          b.bookingStatus === BookingStatus.Confirmed ||
          b.bookingStatus === BookingStatus.CheckedIn ||
          b.bookingStatus === BookingStatus.CheckedOut,
      )
      .reduce((sum, b) => sum + Number(b.totalAmount), 0);
    const pending = bookings.filter(
      (b) => b.bookingStatus === BookingStatus.PendingPayment,
    ).length;
    const activeHotels = hotels.filter(
      (h) => h.status.toString() === "Active",
    ).length;
    return { total, revenue, pending, activeHotels };
  }, [bookings, hotels]);

  const recent = useMemo(
    () =>
      [...bookings]
        .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
        .slice(0, 5),
    [bookings],
  );

  const statCards = [
    {
      label: "Total Bookings",
      value: stats.total,
      icon: CalendarCheck,
      color: "text-blue-600",
      ocid: "dashboard.total_bookings_card",
    },
    {
      label: "Total Revenue",
      value: formatCurrency(BigInt(Math.round(stats.revenue))),
      icon: IndianRupee,
      color: "text-green-600",
      ocid: "dashboard.total_revenue_card",
    },
    {
      label: "Active Hotels",
      value: stats.activeHotels,
      icon: Hotel,
      color: "text-primary",
      ocid: "dashboard.active_hotels_card",
    },
    {
      label: "Pending Bookings",
      value: stats.pending,
      icon: Clock,
      color: "text-yellow-600",
      ocid: "dashboard.pending_bookings_card",
    },
  ];

  return (
    <div className="space-y-6" data-ocid="dashboard.page">
      <div>
        <h2 className="font-display text-2xl font-bold text-primary">
          Dashboard
        </h2>
        <p className="text-muted-foreground text-sm mt-1">
          Welcome back. Here&apos;s an overview of EliteStay.
        </p>
      </div>

      {/* Stats */}
      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
        data-ocid="dashboard.stats_section"
      >
        {statCards.map((s) => (
          <Card key={s.label} data-ocid={s.ocid}>
            <CardContent className="p-5">
              {bLoading || hLoading ? (
                <Skeleton className="h-10 w-full" />
              ) : (
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">
                      {s.label}
                    </p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      {s.value}
                    </p>
                  </div>
                  <s.icon size={22} className={s.color} />
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Bookings */}
      <Card data-ocid="dashboard.recent_bookings_card">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-base font-semibold text-primary">
            Recent Bookings
          </CardTitle>
          <Link
            to="/admin/bookings"
            className="text-xs text-accent hover:underline flex items-center gap-1"
            data-ocid="dashboard.view_all_bookings_link"
          >
            View all <ArrowRight size={12} />
          </Link>
        </CardHeader>
        <CardContent className="p-0">
          {bLoading ? (
            <div className="p-4 space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-8 w-full" />
              ))}
            </div>
          ) : recent.length === 0 ? (
            <div
              className="text-center py-10 text-muted-foreground"
              data-ocid="dashboard.bookings_empty_state"
            >
              No bookings yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/40">
                  <tr>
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
                        className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recent.map((b, idx) => {
                    const hotel = hotels.find((h) => h.id === b.hotelId);
                    return (
                      <tr
                        key={b.id.toString()}
                        className="hover:bg-muted/20"
                        data-ocid={`dashboard.recent_booking.item.${idx + 1}`}
                      >
                        <td className="px-4 py-3 font-medium truncate max-w-[120px]">
                          {b.guestName}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground truncate max-w-[120px]">
                          {hotel?.name ?? "—"}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {b.checkIn}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {b.checkOut}
                        </td>
                        <td className="px-4 py-3 font-semibold">
                          {formatCurrency(b.totalAmount)}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusColor(b.bookingStatus)}`}
                          >
                            {b.bookingStatus}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick links */}
      <div
        className="grid grid-cols-2 md:grid-cols-3 gap-3"
        data-ocid="dashboard.quick_links_section"
      >
        {[
          {
            label: "Manage Hotels",
            to: "/admin/hotels",
            ocid: "dashboard.hotels_quick_link",
          },
          {
            label: "Room Management",
            to: "/admin/rooms",
            ocid: "dashboard.rooms_quick_link",
          },
          {
            label: "All Bookings",
            to: "/admin/bookings",
            ocid: "dashboard.bookings_quick_link",
          },
          {
            label: "Banquet Halls",
            to: "/admin/banquets",
            ocid: "dashboard.banquets_quick_link",
          },
          {
            label: "Corporate Packages",
            to: "/admin/corporate",
            ocid: "dashboard.corporate_quick_link",
          },
        ].map((l) => (
          <Link
            key={l.to}
            to={l.to}
            data-ocid={l.ocid}
            className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:border-accent hover:shadow-sm transition-smooth text-sm font-medium text-primary"
          >
            {l.label} <ArrowRight size={14} className="text-accent" />
          </Link>
        ))}
      </div>
    </div>
  );
}
