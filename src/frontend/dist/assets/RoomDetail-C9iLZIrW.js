import { b as useParams, u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, a as BedDouble, U as Users } from "./index-CVZ7Aavn.js";
import { B as Badge } from "./badge-Dpxquc63.js";
import { c as useRoomCategory, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { C as ChevronLeft } from "./chevron-left-Baishcw3.js";
import { C as ChevronRight } from "./chevron-right-D1Q-mmSh.js";
const STATIC_IMAGES = [
  "/assets/img-20260427-wa0018-019e1d62-3ad3-7532-a974-3fe9e5756029.jpg",
  "/assets/img-20260427-wa0021-019e1d62-3c30-746f-ab30-e74fadea386d.jpg",
  "/assets/img-20260427-wa0022-019e1d62-3c39-732c-bfc9-6c1b194e409f.jpg",
  "/assets/img-20260427-wa0024-019e1d62-3c6f-731f-8084-08d037ced055.jpg"
];
function RoomDetail() {
  const { id, roomId } = useParams({
    from: "/public-layout/hotels/$id/rooms/$roomId"
  });
  const navigate = useNavigate();
  const categoryId = BigInt(roomId);
  const { data: room, isLoading } = useRoomCategory(categoryId);
  const [imgIndex, setImgIndex] = reactExports.useState(0);
  const images = room && room.photos.length > 0 ? room.photos.map((p) => p.getDirectURL()) : STATIC_IMAGES;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-80 rounded-2xl mb-6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48 mb-3" })
    ] });
  }
  if (!room) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "container mx-auto px-4 py-24 text-center",
        "data-ocid": "room_detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "🛏️" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary mb-2", children: "Room Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/hotels/$id", params: { id }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", children: "Back to Hotel" }) })
        ]
      }
    );
  }
  const pricePerNight = Number(room.basePricePerNight);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative h-64 md:h-96 overflow-hidden bg-primary",
        "data-ocid": "room_detail.carousel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: images[imgIndex],
              alt: room.name,
              className: "w-full h-full object-cover transition-opacity duration-500"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" }),
          images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setImgIndex((i) => i === 0 ? images.length - 1 : i - 1),
                className: "absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60",
                "aria-label": "Previous",
                "data-ocid": "room_detail.carousel_prev",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 18 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setImgIndex((i) => i === images.length - 1 ? 0 : i + 1),
                className: "absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60",
                "aria-label": "Next",
                "data-ocid": "room_detail.carousel_next",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/hotels/$id", params: { id }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "secondary",
              className: "text-xs bg-white/80 hover:bg-white text-primary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 14, className: "mr-1" }),
                " Back to Hotel"
              ]
            }
          ) }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl md:text-3xl font-bold text-primary mb-2", children: room.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-4 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BedDouble, { size: 14, className: "text-accent" }),
            " ",
            room.bedConfiguration
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 14, className: "text-accent" }),
            " Up to",
            " ",
            Number(room.maxOccupancy),
            " guests"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-6", children: room.description }),
        room.amenities.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-primary uppercase tracking-wider mb-3", children: "Room Amenities" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: room.amenities.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", children: a }, a)) })
        ] }),
        images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto pb-1", children: images.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setImgIndex(i),
            className: `shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-smooth ${i === imgIndex ? "border-accent" : "border-transparent"}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src,
                alt: "",
                className: "w-full h-full object-cover"
              }
            )
          },
          src
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-xl p-5 shadow-hotel h-fit",
          "data-ocid": "room_detail.book_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-3xl font-bold text-accent", children: [
                "₹",
                pricePerNight.toLocaleString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: "per night (base rate)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                className: "w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold mb-3",
                onClick: () => navigate({
                  to: "/booking",
                  search: { hotelId: id, roomId }
                }),
                "data-ocid": "room_detail.book_button",
                children: "Book This Room"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Free cancellation available. Best rate guaranteed when booking direct." })
          ]
        }
      )
    ] }) })
  ] });
}
export {
  RoomDetail as default
};
