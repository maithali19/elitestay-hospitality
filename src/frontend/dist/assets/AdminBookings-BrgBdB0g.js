import { c as createLucideIcon, t as useUpdateBookingStatus, r as reactExports, j as jsxRuntimeExports, g as BookingStatus } from "./index-CVZ7Aavn.js";
import { I as Input } from "./input-BID3t7R4.js";
import { u as useHotels, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { e as useBookings } from "./useBooking-Dn-jlroH.js";
import { u as ue } from "./index-DH9fHCZA.js";
import { S as Search } from "./search-BEjqxu-H.js";
import { C as ChevronRight } from "./chevron-right-D1Q-mmSh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode);
function statusColor(s) {
  const map = {
    [BookingStatus.Confirmed]: "bg-green-100 text-green-800",
    [BookingStatus.PendingPayment]: "bg-yellow-100 text-yellow-800",
    [BookingStatus.CheckedIn]: "bg-blue-100 text-blue-800",
    [BookingStatus.CheckedOut]: "bg-muted text-muted-foreground",
    [BookingStatus.Cancelled]: "bg-red-100 text-red-800"
  };
  return map[s] ?? "bg-muted text-muted-foreground";
}
function formatCurrency(v) {
  return `₹${Number(v).toLocaleString("en-IN")}`;
}
function BookingRow({
  booking,
  hotelName,
  onStatusChange
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        className: "hover:bg-muted/20 cursor-pointer",
        onClick: () => setExpanded((p) => !p),
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") setExpanded((p) => !p);
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "text-muted-foreground",
              "aria-label": "toggle row",
              children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14 })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: booking.guestName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: hotelName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: booking.checkIn }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: booking.checkOut }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold", children: formatCurrency(booking.totalAmount) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              className: "px-4 py-3",
              onClick: (e) => e.stopPropagation(),
              onKeyDown: (e) => e.stopPropagation(),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  value: booking.bookingStatus,
                  onChange: (e) => onStatusChange(booking.id, e.target.value),
                  className: `rounded-full px-2 py-0.5 text-xs font-semibold border-0 cursor-pointer ${statusColor(booking.bookingStatus)}`,
                  "data-ocid": `bookings.status_select.${booking.id.toString()}`,
                  children: Object.values(BookingStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
                }
              )
            }
          )
        ]
      }
    ),
    expanded && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, className: "px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 text-sm", children: [
      ["Email", booking.guestEmail],
      ["Phone", booking.guestPhone],
      ["Guests", booking.guestCount.toString()],
      ["Room ID", booking.roomId.toString()],
      ["Payment Status", booking.paymentStatus.toString()],
      ["Razorpay Order", booking.razorpayOrderId || "—"],
      ["Special Requests", booking.specialRequests || "None"]
    ].map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: k }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground break-words", children: v })
    ] }, k)) }) }) })
  ] });
}
function AdminBookings() {
  const { data: bookings = [], isLoading } = useBookings();
  const { data: hotels = [] } = useHotels();
  const updateStatus = useUpdateBookingStatus();
  const [search, setSearch] = reactExports.useState("");
  const [hotelFilter, setHotelFilter] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("");
  const filtered = reactExports.useMemo(() => {
    return bookings.filter((b) => {
      const matchSearch = !search || b.guestName.toLowerCase().includes(search.toLowerCase()) || b.guestEmail.toLowerCase().includes(search.toLowerCase());
      const matchHotel = !hotelFilter || b.hotelId.toString() === hotelFilter;
      const matchStatus = !statusFilter || b.bookingStatus === statusFilter;
      return matchSearch && matchHotel && matchStatus;
    });
  }, [bookings, search, hotelFilter, statusFilter]);
  const handleStatusChange = async (id, status) => {
    try {
      await updateStatus.mutateAsync({ id, status });
      ue.success("Status updated");
    } catch {
      ue.error("Failed to update status");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "bookings.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary", children: "Bookings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "All reservations across all properties" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-wrap gap-3 items-center",
        "data-ocid": "bookings.filters_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[180px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Search,
              {
                size: 14,
                className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: search,
                onChange: (e) => setSearch(e.target.value),
                placeholder: "Search by guest name / email...",
                className: "pl-8",
                "data-ocid": "bookings.search_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              value: hotelFilter,
              onChange: (e) => setHotelFilter(e.target.value),
              className: "border border-input rounded-md px-3 py-2 text-sm bg-background",
              "data-ocid": "bookings.hotel_filter_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Hotels" }),
                hotels.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: h.id.toString(), children: h.name }, h.id.toString()))
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              value: statusFilter,
              onChange: (e) => setStatusFilter(e.target.value),
              className: "border border-input rounded-md px-3 py-2 text-sm bg-background",
              "data-ocid": "bookings.status_filter_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Statuses" }),
                Object.values(BookingStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
              ]
            }
          )
        ]
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "text-center py-16 text-muted-foreground",
        "data-ocid": "bookings.empty_state",
        children: "No bookings found."
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-xl border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-8 px-4 py-3" }),
        [
          "Guest",
          "Hotel",
          "Check-In",
          "Check-Out",
          "Amount",
          "Status"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "text-left px-4 py-3 text-xs font-semibold tracking-wide",
            children: h
          },
          h
        ))
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: filtered.map((b, idx) => {
        const hotel = hotels.find((h) => h.id === b.hotelId);
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          BookingRow,
          {
            booking: b,
            hotelName: (hotel == null ? void 0 : hotel.name) ?? "—",
            onStatusChange: handleStatusChange,
            "data-ocid": `bookings.item.${idx + 1}`
          },
          b.id.toString()
        );
      }) })
    ] }) })
  ] });
}
export {
  AdminBookings as default
};
