import { c as createLucideIcon, j as jsxRuntimeExports, f as cn, r as reactExports, g as BookingStatus, H as Hotel, L as Link } from "./index-CVZ7Aavn.js";
import { u as useHotels, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { e as useBookings } from "./useBooking-Dn-jlroH.js";
import { C as Clock } from "./clock-zio_kSSO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m9 16 2 2 4-4", key: "19s6y9" }]
];
const CalendarCheck = createLucideIcon("calendar-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 3h12", key: "ggurg9" }],
  ["path", { d: "M6 8h12", key: "6g4wlu" }],
  ["path", { d: "m6 13 8.5 8", key: "u1kupk" }],
  ["path", { d: "M6 13h3", key: "wdp6ag" }],
  ["path", { d: "M9 13c6.667 0 6.667-10 0-10", key: "1nkvk2" }]
];
const IndianRupee = createLucideIcon("indian-rupee", __iconNode);
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-header",
      className: cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      ),
      ...props
    }
  );
}
function CardTitle({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-title",
      className: cn("leading-none font-semibold", className),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}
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
function AdminDashboard() {
  const { data: bookings = [], isLoading: bLoading } = useBookings();
  const { data: hotels = [], isLoading: hLoading } = useHotels();
  const stats = reactExports.useMemo(() => {
    const total = bookings.length;
    const revenue = bookings.filter(
      (b) => b.bookingStatus === BookingStatus.Confirmed || b.bookingStatus === BookingStatus.CheckedIn || b.bookingStatus === BookingStatus.CheckedOut
    ).reduce((sum, b) => sum + Number(b.totalAmount), 0);
    const pending = bookings.filter(
      (b) => b.bookingStatus === BookingStatus.PendingPayment
    ).length;
    const activeHotels = hotels.filter(
      (h) => h.status.toString() === "Active"
    ).length;
    return { total, revenue, pending, activeHotels };
  }, [bookings, hotels]);
  const recent = reactExports.useMemo(
    () => [...bookings].sort((a, b) => Number(b.createdAt) - Number(a.createdAt)).slice(0, 5),
    [bookings]
  );
  const statCards = [
    {
      label: "Total Bookings",
      value: stats.total,
      icon: CalendarCheck,
      color: "text-blue-600",
      ocid: "dashboard.total_bookings_card"
    },
    {
      label: "Total Revenue",
      value: formatCurrency(BigInt(Math.round(stats.revenue))),
      icon: IndianRupee,
      color: "text-green-600",
      ocid: "dashboard.total_revenue_card"
    },
    {
      label: "Active Hotels",
      value: stats.activeHotels,
      icon: Hotel,
      color: "text-primary",
      ocid: "dashboard.active_hotels_card"
    },
    {
      label: "Pending Bookings",
      value: stats.pending,
      icon: Clock,
      color: "text-yellow-600",
      ocid: "dashboard.pending_bookings_card"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary", children: "Dashboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Welcome back. Here's an overview of EliteStay." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 md:grid-cols-4 gap-4",
        "data-ocid": "dashboard.stats_section",
        children: statCards.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": s.ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: bLoading || hLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: s.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground mt-1", children: s.value })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { size: 22, className: s.color })
        ] }) }) }, s.label))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "dashboard.recent_bookings_card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "flex flex-row items-center justify-between pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-primary", children: "Recent Bookings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/admin/bookings",
            className: "text-xs text-accent hover:underline flex items-center gap-1",
            "data-ocid": "dashboard.view_all_bookings_link",
            children: [
              "View all ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 12 })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: bLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" }, i)) }) : recent.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "text-center py-10 text-muted-foreground",
          "data-ocid": "dashboard.bookings_empty_state",
          children: "No bookings yet."
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [
          "Guest",
          "Hotel",
          "Check-In",
          "Check-Out",
          "Amount",
          "Status"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "text-left px-4 py-2.5 text-xs font-medium text-muted-foreground",
            children: h
          },
          h
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: recent.map((b, idx) => {
          const hotel = hotels.find((h) => h.id === b.hotelId);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "hover:bg-muted/20",
              "data-ocid": `dashboard.recent_booking.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium truncate max-w-[120px]", children: b.guestName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground truncate max-w-[120px]", children: (hotel == null ? void 0 : hotel.name) ?? "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: b.checkIn }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: b.checkOut }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold", children: formatCurrency(b.totalAmount) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `px-2 py-0.5 rounded-full text-xs font-semibold ${statusColor(b.bookingStatus)}`,
                    children: b.bookingStatus
                  }
                ) })
              ]
            },
            b.id.toString()
          );
        }) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 md:grid-cols-3 gap-3",
        "data-ocid": "dashboard.quick_links_section",
        children: [
          {
            label: "Manage Hotels",
            to: "/admin/hotels",
            ocid: "dashboard.hotels_quick_link"
          },
          {
            label: "Room Management",
            to: "/admin/rooms",
            ocid: "dashboard.rooms_quick_link"
          },
          {
            label: "All Bookings",
            to: "/admin/bookings",
            ocid: "dashboard.bookings_quick_link"
          },
          {
            label: "Banquet Halls",
            to: "/admin/banquets",
            ocid: "dashboard.banquets_quick_link"
          },
          {
            label: "Corporate Packages",
            to: "/admin/corporate",
            ocid: "dashboard.corporate_quick_link"
          }
        ].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: l.to,
            "data-ocid": l.ocid,
            className: "flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:border-accent hover:shadow-sm transition-smooth text-sm font-medium text-primary",
            children: [
              l.label,
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14, className: "text-accent" })
            ]
          },
          l.to
        ))
      }
    )
  ] });
}
export {
  AdminDashboard as default
};
