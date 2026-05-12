import { j as jsxRuntimeExports, a as BedDouble, U as Users, L as Link, B as Button, b as useParams, r as reactExports, M as MapPin, S as Star, P as Phone, d as Mail } from "./index-CVZ7Aavn.js";
import { B as Badge } from "./badge-Dpxquc63.js";
import { a as useHotel, b as useRoomCategories, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { C as ChevronLeft } from "./chevron-left-Baishcw3.js";
import { C as ChevronRight } from "./chevron-right-D1Q-mmSh.js";
import { C as Clock } from "./clock-zio_kSSO.js";
const STATIC_IMAGES$1 = [
  "/assets/img-20260427-wa0018-019e1d62-3ad3-7532-a974-3fe9e5756029.jpg",
  "/assets/img-20260427-wa0021-019e1d62-3c30-746f-ab30-e74fadea386d.jpg",
  "/assets/img-20260427-wa0022-019e1d62-3c39-732c-bfc9-6c1b194e409f.jpg",
  "/assets/img-20260427-wa0024-019e1d62-3c6f-731f-8084-08d037ced055.jpg"
];
function RoomCard({
  room,
  hotelId,
  index = 0,
  dataOcid
}) {
  const pricePerNight = Number(room.basePricePerNight);
  const coverImage = room.photos.length > 0 ? room.photos[0].getDirectURL() : STATIC_IMAGES$1[index % STATIC_IMAGES$1.length];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "group bg-card rounded-xl overflow-hidden shadow-hotel hover:shadow-elevated transition-smooth border border-border",
      "data-ocid": dataOcid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-44 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: coverImage,
              alt: room.name,
              className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-primary leading-tight", children: room.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-lg font-bold text-accent", children: [
                "₹",
                pricePerNight.toLocaleString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: "per night" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BedDouble, { size: 12 }),
              room.bedConfiguration
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 12 }),
              "Up to ",
              Number(room.maxOccupancy),
              " guests"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2 mb-3 leading-relaxed", children: room.description }),
          room.amenities.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 mb-4", children: [
            room.amenities.slice(0, 3).map((amenity) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "text-[10px] font-normal",
                children: amenity
              },
              amenity
            )),
            room.amenities.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground self-center", children: [
              "+",
              room.amenities.length - 3
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/hotels/$id/rooms/$roomId",
              params: {
                id: hotelId ?? room.hotelId.toString(),
                roomId: room.id.toString()
              },
              "data-ocid": `${dataOcid}.book_button`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  className: "w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold transition-smooth",
                  children: "Book This Room"
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
const STATIC_IMAGES = [
  "/assets/img-20260427-wa0013-019e1d62-3a73-7347-bd90-9816bf87eba0.jpg",
  "/assets/img-20260427-wa0015-019e1d62-3ade-738b-a63b-13f315a44e6a.jpg",
  "/assets/img-20260427-wa0017-019e1d62-3acb-71fc-b678-ff016cfd694c.jpg",
  "/assets/img-20260427-wa0019-019e1d62-3de3-7669-b1a6-47905cca5397.jpg"
];
function HotelDetail() {
  const { id } = useParams({ from: "/public-layout/hotels/$id" });
  const hotelId = BigInt(id);
  const { data: hotel, isLoading: hotelLoading } = useHotel(hotelId);
  const { data: rooms = [], isLoading: roomsLoading } = useRoomCategories(hotelId);
  const [imgIndex, setImgIndex] = reactExports.useState(0);
  const images = hotel && hotel.photos.length > 0 ? hotel.photos.map((p) => p.getDirectURL()) : STATIC_IMAGES;
  const prevImg = () => setImgIndex((i) => i === 0 ? images.length - 1 : i - 1);
  const nextImg = () => setImgIndex((i) => i === images.length - 1 ? 0 : i + 1);
  if (hotelLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-96 rounded-2xl mb-6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-64 mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-96" })
    ] });
  }
  if (!hotel) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "container mx-auto px-4 py-24 text-center",
        "data-ocid": "hotel_detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "🏨" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary mb-2", children: "Hotel Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/hotels", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", children: "Browse Hotels" }) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative h-64 md:h-96 bg-primary overflow-hidden",
        "data-ocid": "hotel_detail.carousel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: images[imgIndex],
              alt: hotel.name,
              className: "w-full h-full object-cover transition-opacity duration-500"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" }),
          images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: prevImg,
                className: "absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-smooth",
                "aria-label": "Previous image",
                "data-ocid": "hotel_detail.carousel_prev",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 18 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: nextImg,
                className: "absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-smooth",
                "aria-label": "Next image",
                "data-ocid": "hotel_detail.carousel_next",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5", children: images.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setImgIndex(i),
                className: `w-1.5 h-1.5 rounded-full transition-smooth ${i === imgIndex ? "bg-white" : "bg-white/40"}`,
                "aria-label": `Go to image ${i + 1}`
              },
              src
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/hotels", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "secondary",
              className: "text-xs bg-white/80 hover:bg-white text-primary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 14, className: "mr-1" }),
                " All Hotels"
              ]
            }
          ) }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl md:text-3xl font-bold text-primary", children: hotel.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14, className: "text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
                hotel.location,
                ", Nagpur"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 bg-accent/10 text-accent px-3 py-1.5 rounded-full shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 14, fill: "currentColor" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold", children: "4.8" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-6", children: hotel.description }),
        hotel.amenities.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-primary text-sm uppercase tracking-wider mb-3", children: "Amenities" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: hotel.amenities.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: a }, a)) })
        ] }),
        hotel.cancellationPolicy && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 p-4 bg-muted/40 rounded-xl border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-primary text-sm mb-2", children: "Cancellation Policy" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: hotel.cancellationPolicy })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "hotel_detail.rooms_section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-primary mb-4", children: "Available Rooms" }),
          roomsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: ["a", "b"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 rounded-xl" }, k)) }) : rooms.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "py-12 text-center",
              "data-ocid": "hotel_detail.rooms.empty_state",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "No rooms listed yet. Check back soon." })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: rooms.map((room, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            RoomCard,
            {
              room,
              hotelId: id,
              index: i,
              dataOcid: `hotel_detail.room_card.${i + 1}`
            },
            room.id.toString()
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-xl p-5 shadow-hotel",
            "data-ocid": "hotel_detail.book_panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold text-primary mb-3", children: "Book Now" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "Reserve directly for the best rates and flexible cancellation." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/booking",
                  search: { hotelId: id, roomId: "" },
                  "data-ocid": "hotel_detail.book_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold", children: "Reserve a Room" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 shadow-hotel", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-primary uppercase tracking-wider mb-3", children: "Contact" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            hotel.contactPhone && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: `tel:${hotel.contactPhone}`,
                className: "flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 14, className: "text-accent" }),
                  " ",
                  hotel.contactPhone
                ]
              }
            ),
            hotel.contactEmail && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: `mailto:${hotel.contactEmail}`,
                className: "flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 14, className: "text-accent" }),
                  " ",
                  hotel.contactEmail
                ]
              }
            ),
            hotel.address && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 text-sm text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14, className: "text-accent mt-0.5 shrink-0" }),
              " ",
              hotel.address
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 shadow-hotel", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-primary uppercase tracking-wider mb-3", children: "Check-in / Check-out" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14, className: "text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Check-in:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-primary", children: hotel.checkInTime || "2:00 PM" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14, className: "text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Check-out:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-primary", children: hotel.checkOutTime || "11:00 AM" })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  HotelDetail as default
};
