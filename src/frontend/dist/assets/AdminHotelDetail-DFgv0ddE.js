import { c as createLucideIcon, b as useParams, j as jsxRuntimeExports, L as Link, B as Button, a as BedDouble } from "./index-CVZ7Aavn.js";
import { a as useHotel, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-C_ZIxMYi.js";
import "./index-DqsR2ubQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
function AdminHotelDetail() {
  const { id } = useParams({ from: "/admin/hotels/$id" });
  const hotelId = BigInt(id);
  const { data: hotel, isLoading } = useHotel(hotelId);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "hotel_detail.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/hotels", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          "data-ocid": "hotel_detail.back_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 14, className: "mr-1" }),
            " Hotels"
          ]
        }
      ) }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-40" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-primary", children: (hotel == null ? void 0 : hotel.name) ?? "Hotel Detail" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full" }, i)) }) : hotel ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "info", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { "data-ocid": "hotel_detail.tabs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "info", "data-ocid": "hotel_detail.info_tab", children: "Info" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "rooms", "data-ocid": "hotel_detail.rooms_tab", children: "Rooms" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "info", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 text-sm", children: [
          ["Name", hotel.name],
          ["Location", hotel.location],
          ["Address", hotel.address],
          ["Phone", hotel.contactPhone],
          ["Email", hotel.contactEmail],
          ["Check-In", hotel.checkInTime],
          ["Check-Out", hotel.checkOutTime],
          ["Status", hotel.status.toString()]
        ].map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: k }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mt-0.5", children: v })
        ] }, k)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium mb-1", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: hotel.description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium mb-1", children: "Cancellation Policy" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: hotel.cancellationPolicy })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium mb-1", children: "Amenities" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mt-1", children: hotel.amenities.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "px-2 py-0.5 rounded-full bg-muted text-xs font-medium text-muted-foreground",
              children: a
            },
            a
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/hotels", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: "outline",
            "data-ocid": "hotel_detail.edit_redirect_button",
            children: "Edit via Hotels List"
          }
        ) }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "rooms", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          BedDouble,
          {
            size: 36,
            className: "mx-auto mb-3 text-muted-foreground/40"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "Manage rooms for this hotel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 mb-4", children: "Go to the Rooms section and filter by this hotel." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/rooms", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "bg-accent hover:bg-accent/90 text-accent-foreground",
            "data-ocid": "hotel_detail.rooms_link_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BedDouble, { size: 14, className: "mr-1" }),
              " Manage Rooms"
            ]
          }
        ) })
      ] }) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "text-center py-16 text-muted-foreground",
        "data-ocid": "hotel_detail.not_found_state",
        children: "Hotel not found."
      }
    )
  ] });
}
export {
  AdminHotelDetail as default
};
