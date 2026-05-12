import { r as reactExports, j as jsxRuntimeExports, U as Users, S as Star, B as Button, d as Mail, P as Phone, C as Calendar } from "./index-CVZ7Aavn.js";
import { B as Badge } from "./badge-Dpxquc63.js";
import { I as Input } from "./input-BID3t7R4.js";
import { L as Label } from "./label-zIzRH6-p.js";
import { e as useBanquetHalls, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { d as useSubmitBanquetInquiry } from "./useBooking-Dn-jlroH.js";
import { u as ue } from "./index-DH9fHCZA.js";
import { C as ChevronRight } from "./chevron-right-D1Q-mmSh.js";
import { U as User } from "./user-BbU5UWIf.js";
import { M as MessageSquare } from "./message-square-BXbpj-zG.js";
const FALLBACK_HALLS = [
  {
    id: "1",
    name: "Grand Ballroom",
    capacity: 600n,
    basePricing: 150000n,
    description: "Our flagship ballroom — an opulent space for weddings, gala dinners, and large corporate events, with state-of-the-art AV and a full-service kitchen.",
    amenities: [
      "AV System",
      "Stage",
      "Dance Floor",
      "Full Catering",
      "Valet Parking"
    ],
    photo: "/assets/img-20260427-wa0023-019e1d62-3e82-74ac-9c1b-3a8bd07a060c.jpg",
    hotelId: "1"
  },
  {
    id: "2",
    name: "Crystal Hall",
    capacity: 300n,
    basePricing: 80000n,
    description: "Elegant mid-sized venue ideal for corporate conferences, product launches, and private celebrations with modern décor.",
    amenities: ["Projector", "Mic System", "Bridal Suite", "Catering", "AC"],
    photo: "/assets/img-20260427-wa0020-019e1d62-4133-73ee-bd68-38e447a46f63.jpg",
    hotelId: "2"
  },
  {
    id: "3",
    name: "Garden Terrace",
    capacity: 150n,
    basePricing: 40000n,
    description: "An open-air terrace with lush greenery — perfect for intimate wedding receptions, sundowners, and private parties.",
    amenities: ["Open Air", "Garden View", "Lighting", "Bar Setup"],
    photo: "/assets/img-20260427-wa0019-019e1d62-3de3-7669-b1a6-47905cca5397.jpg",
    hotelId: "3"
  }
];
function Banquets() {
  const { data: halls = [], isLoading: hallsLoading } = useBanquetHalls();
  const submitInquiry = useSubmitBanquetInquiry();
  const displayHalls = halls.length > 0 ? halls : FALLBACK_HALLS;
  const [selectedHallId, setSelectedHallId] = reactExports.useState("");
  const [form, setForm] = reactExports.useState({
    guestName: "",
    guestEmail: "",
    guestPhone: "",
    eventDate: "",
    eventType: "",
    guestCount: "50",
    message: ""
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  const handleSubmit = async (e) => {
    var _a;
    e.preventDefault();
    if (!form.guestName || !form.guestEmail || !selectedHallId) {
      ue.error(
        "Please fill in all required fields and select a banquet hall."
      );
      return;
    }
    const selectedHall = displayHalls.find(
      (h) => {
        var _a2;
        return ((_a2 = h.id) == null ? void 0 : _a2.toString()) === selectedHallId;
      }
    );
    if (!selectedHall) {
      ue.error("Invalid hall selection.");
      return;
    }
    if (halls.length > 0) {
      try {
        await submitInquiry.mutateAsync({
          banquetHallId: BigInt(selectedHallId),
          hotelId: BigInt(((_a = selectedHall.hotelId) == null ? void 0 : _a.toString()) ?? "1"),
          guestName: form.guestName,
          guestEmail: form.guestEmail,
          guestPhone: form.guestPhone,
          eventDate: form.eventDate,
          eventType: form.eventType,
          guestCount: BigInt(form.guestCount),
          message: form.message
        });
      } catch {
        ue.error("Failed to submit inquiry. Please try again.");
        return;
      }
    }
    setSubmitted(true);
    ue.success(
      "Inquiry submitted! Our events team will contact you within 24 hours."
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold tracking-widest uppercase text-accent", children: "Events & Celebrations" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl md:text-4xl font-bold text-primary mt-2 mb-2", children: "Banquet Halls" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-lg", children: "Celebrate life's milestones in spaces designed for grandeur — from intimate gatherings to lavish weddings." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary mb-6", children: "Our Venues" }),
      hallsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: ["a", "b"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-xl" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", "data-ocid": "banquets.halls_list", children: displayHalls.map((hall, i) => {
        var _a, _b, _c;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card rounded-2xl border border-border shadow-hotel overflow-hidden flex flex-col md:flex-row hover:shadow-elevated transition-smooth",
            "data-ocid": `banquets.hall_card.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:w-64 h-48 md:h-auto shrink-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "photo" in hall ? hall.photo : ((_b = (_a = hall.photos) == null ? void 0 : _a[0]) == null ? void 0 : _b.getDirectURL()) ?? "/assets/img-20260427-wa0023-019e1d62-3e82-74ac-9c1b-3a8bd07a060c.jpg",
                  alt: hall.name,
                  className: "w-full h-full object-cover"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-primary", children: hall.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 13, className: "text-accent" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
                        "Up to ",
                        Number(hall.capacity),
                        " guests"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 13, className: "text-accent ml-2" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Premium Venue" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-xl font-bold text-accent", children: [
                      "₹",
                      Number(hall.basePricing).toLocaleString()
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "starting price" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed mb-3", children: hall.description }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mb-4", children: (hall.amenities ?? []).map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: a }, a)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    className: "bg-accent hover:bg-accent/90 text-accent-foreground font-semibold",
                    onClick: () => {
                      var _a2;
                      return setSelectedHallId(((_a2 = hall.id) == null ? void 0 : _a2.toString()) ?? "");
                    },
                    "data-ocid": `banquets.hall_card.${i + 1}.inquire_button`,
                    children: [
                      "Enquire Now ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14, className: "ml-1" })
                    ]
                  }
                )
              ] })
            ]
          },
          ((_c = hall.id) == null ? void 0 : _c.toString()) ?? i
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/30 py-16", "data-ocid": "banquets.inquiry_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary mb-2", children: "Book a Banquet Hall" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Fill in the form below and our events coordinator will get back to you within 4 hours." })
      ] }),
      submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-8 text-center",
          "data-ocid": "banquets.inquiry.success_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "🎉" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-primary mb-2", children: "Inquiry Received!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Our events team will contact you within 4 hours to discuss your requirements." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          className: "bg-card border border-border rounded-2xl p-6 space-y-4 shadow-hotel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Select Venue *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  value: selectedHallId,
                  onChange: (e) => setSelectedHallId(e.target.value),
                  className: "w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring",
                  "data-ocid": "banquets.inquiry.hall_select",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "— Select a banquet hall —" }),
                    displayHalls.map((h) => {
                      var _a, _b;
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "option",
                        {
                          value: ((_a = h.id) == null ? void 0 : _a.toString()) ?? "",
                          children: [
                            h.name,
                            " (Up to ",
                            Number(h.capacity),
                            " guests)"
                          ]
                        },
                        (_b = h.id) == null ? void 0 : _b.toString()
                      );
                    })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Your Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    User,
                    {
                      size: 14,
                      className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: form.guestName,
                      onChange: (e) => setForm({ ...form, guestName: e.target.value }),
                      placeholder: "Priya Mehta",
                      className: "pl-9",
                      "data-ocid": "banquets.inquiry.name_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Email *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Mail,
                    {
                      size: 14,
                      className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "email",
                      value: form.guestEmail,
                      onChange: (e) => setForm({ ...form, guestEmail: e.target.value }),
                      placeholder: "priya@example.com",
                      className: "pl-9",
                      "data-ocid": "banquets.inquiry.email_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Phone" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Phone,
                    {
                      size: 14,
                      className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "tel",
                      value: form.guestPhone,
                      onChange: (e) => setForm({ ...form, guestPhone: e.target.value }),
                      placeholder: "+91 98765 43210",
                      className: "pl-9",
                      "data-ocid": "banquets.inquiry.phone_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Event Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Calendar,
                    {
                      size: 14,
                      className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "date",
                      value: form.eventDate,
                      onChange: (e) => setForm({ ...form, eventDate: e.target.value }),
                      className: "pl-9",
                      "data-ocid": "banquets.inquiry.date_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Event Type" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "select",
                  {
                    value: form.eventType,
                    onChange: (e) => setForm({ ...form, eventType: e.target.value }),
                    className: "w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring",
                    "data-ocid": "banquets.inquiry.event_type_select",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "— Select type —" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Wedding" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Reception" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Corporate Conference" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Birthday" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Product Launch" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Other" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Expected Guest Count" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: 1,
                    value: form.guestCount,
                    onChange: (e) => setForm({ ...form, guestCount: e.target.value }),
                    className: "mt-1",
                    "data-ocid": "banquets.inquiry.count_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Additional Details" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  value: form.message,
                  onChange: (e) => setForm({ ...form, message: e.target.value }),
                  rows: 3,
                  placeholder: "Décor preferences, catering requirements, AV needs…",
                  className: "w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm resize-none focus:outline-none focus:ring-1 focus:ring-ring",
                  "data-ocid": "banquets.inquiry.message_textarea"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "submit",
                disabled: submitInquiry.isPending,
                className: "w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold",
                "data-ocid": "banquets.inquiry.submit_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 16, className: "mr-2" }),
                  submitInquiry.isPending ? "Submitting…" : "Submit Inquiry"
                ]
              }
            )
          ]
        }
      )
    ] }) })
  ] });
}
export {
  Banquets as default
};
