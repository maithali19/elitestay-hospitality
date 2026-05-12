import { r as reactExports, j as jsxRuntimeExports } from "./index-CVZ7Aavn.js";
import { H as HotelCard } from "./HotelCard-C7DR2ZAf.js";
import { I as Input } from "./input-BID3t7R4.js";
import { u as useHotels, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { S as Search } from "./search-BEjqxu-H.js";
import "./badge-Dpxquc63.js";
function Hotels() {
  const { data: hotels = [], isLoading } = useHotels();
  const [query, setQuery] = reactExports.useState("");
  const filtered = hotels.filter(
    (h) => h.name.toLowerCase().includes(query.toLowerCase()) || h.location.toLowerCase().includes(query.toLowerCase())
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold tracking-widest uppercase text-accent", children: "Our Properties" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl md:text-4xl font-bold text-primary mt-2 mb-2", children: "Explore Our Hotels" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-lg", children: "Three premium hotels across Nagpur — each in a strategic location, each delivering the EliteStay promise." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative max-w-sm mb-8",
          "data-ocid": "hotels.search_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Search,
              {
                size: 16,
                className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Search by name or location…",
                value: query,
                onChange: (e) => setQuery(e.target.value),
                className: "pl-9",
                "data-ocid": "hotels.search_input"
              }
            )
          ]
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-80 rounded-xl" }, k)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-24", "data-ocid": "hotels.empty_state", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "🏨" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-primary mb-2", children: "No hotels found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Try a different search term." })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
          "data-ocid": "hotels.list",
          children: filtered.map((hotel, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            HotelCard,
            {
              hotel,
              index: i,
              dataOcid: `hotels.hotel_card.${i + 1}`
            },
            hotel.id.toString()
          ))
        }
      )
    ] })
  ] });
}
export {
  Hotels as default
};
