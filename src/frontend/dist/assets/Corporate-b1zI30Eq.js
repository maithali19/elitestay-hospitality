import { r as reactExports, j as jsxRuntimeExports, d as Mail, P as Phone, B as Button } from "./index-CVZ7Aavn.js";
import { B as Badge } from "./badge-Dpxquc63.js";
import { I as Input } from "./input-BID3t7R4.js";
import { L as Label } from "./label-zIzRH6-p.js";
import { d as useCorporatePackages, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { u as ue } from "./index-DH9fHCZA.js";
import { B as Building2 } from "./building-2-CT39N4dh.js";
import { C as Check } from "./check-WnsaL5ry.js";
import { U as User } from "./user-BbU5UWIf.js";
import { M as MessageSquare } from "./message-square-BXbpj-zG.js";
const FALLBACK_PACKAGES = [
  {
    id: "1",
    name: "Business Starter",
    ratePerRoomPerNight: 3500n,
    minStay: 1n,
    description: "Perfect for solo business travel with all essentials included.",
    includedServices: [
      "Complimentary Breakfast",
      "High-Speed Wi-Fi",
      "Workspace",
      "24-hr Room Service"
    ],
    groupDiscountTiers: "5% off 5+ rooms"
  },
  {
    id: "2",
    name: "Corporate Executive",
    ratePerRoomPerNight: 5500n,
    minStay: 2n,
    description: "Designed for senior executives requiring superior amenities and privacy.",
    includedServices: [
      "Complimentary Breakfast & Dinner",
      "Airport Transfer",
      "Executive Lounge",
      "Laundry",
      "Dedicated Concierge"
    ],
    groupDiscountTiers: "10% off 10+ rooms, 15% off 20+ rooms"
  },
  {
    id: "3",
    name: "Team Retreat",
    ratePerRoomPerNight: 4200n,
    minStay: 2n,
    description: "Curated for corporate off-sites and team-building stays.",
    includedServices: [
      "All Meals Included",
      "Conference Room Access",
      "Team Activities",
      "Transport",
      "Dedicated Coordinator"
    ],
    groupDiscountTiers: "12% off 15+ rooms"
  }
];
const HERO_IMG = "/assets/img-20260427-wa0014-019e1d62-4022-730e-b4f6-4071c5fee47f.jpg";
function Corporate() {
  const { data: packages = [], isLoading } = useCorporatePackages();
  const displayPackages = packages.length > 0 ? packages : FALLBACK_PACKAGES;
  const [inquiryForm, setInquiryForm] = reactExports.useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    rooms: "5",
    message: ""
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inquiryForm.name || !inquiryForm.email) {
      ue.error("Please fill in required fields.");
      return;
    }
    setSubmitted(true);
    ue.success(
      "Inquiry submitted! Our corporate team will contact you within 24 hours."
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-64 md:h-80 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: HERO_IMG,
          alt: "Corporate stays",
          className: "w-full h-full object-cover"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold tracking-widest uppercase text-accent mb-2 block", children: "For Businesses" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3", children: "Corporate Packages" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 max-w-lg", children: "Tailored solutions for business travel, team retreats, and long-term stays — with dedicated account management." })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl md:text-3xl font-bold text-primary mb-3", children: "Corporate Rate Plans" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "All packages include dedicated support, flexible billing, and priority service across all three properties." })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-72 rounded-xl" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-3 gap-6",
          "data-ocid": "corporate.packages_list",
          children: displayPackages.map((pkg, i) => {
            var _a;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `bg-card rounded-2xl border overflow-hidden shadow-hotel hover:shadow-elevated transition-smooth ${i === 1 ? "border-accent shadow-elevated ring-2 ring-accent/30" : "border-border"}`,
                "data-ocid": `corporate.package_card.${i + 1}`,
                children: [
                  i === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-accent text-accent-foreground text-xs font-bold text-center py-1.5 tracking-wider uppercase", children: "Most Popular" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 20, className: "text-accent" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-primary mb-1", children: pkg.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-3xl font-bold text-accent mb-1", children: [
                      "₹",
                      Number(pkg.ratePerRoomPerNight).toLocaleString(),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-normal text-muted-foreground", children: "/room/night" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mb-3", children: [
                      "Min. ",
                      Number(pkg.minStay),
                      " night",
                      Number(pkg.minStay) > 1 ? "s" : ""
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4 leading-relaxed", children: pkg.description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5 mb-4", children: pkg.includedServices.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 13, className: "text-accent shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: s })
                    ] }, s)) }),
                    pkg.groupDiscountTiers && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: pkg.groupDiscountTiers })
                  ] })
                ]
              },
              ((_a = pkg.id) == null ? void 0 : _a.toString()) ?? i
            );
          })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/30 py-16", "data-ocid": "corporate.inquiry_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary mb-2", children: "Request a Corporate Quote" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Share your requirements and our team will prepare a customised proposal within 24 hours." })
      ] }),
      submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-8 text-center",
          "data-ocid": "corporate.inquiry.success_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "✅" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-primary mb-2", children: "Inquiry Received!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Our corporate team will reach out to you within 24 hours." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          className: "bg-card border border-border rounded-2xl p-6 space-y-4 shadow-hotel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Contact Name *" }),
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
                      value: inquiryForm.name,
                      onChange: (e) => setInquiryForm({ ...inquiryForm, name: e.target.value }),
                      placeholder: "Rajesh Kumar",
                      className: "pl-9",
                      "data-ocid": "corporate.inquiry.name_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Company Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Building2,
                    {
                      size: 14,
                      className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: inquiryForm.company,
                      onChange: (e) => setInquiryForm({
                        ...inquiryForm,
                        company: e.target.value
                      }),
                      placeholder: "Acme Corporation",
                      className: "pl-9",
                      "data-ocid": "corporate.inquiry.company_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Email Address *" }),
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
                      value: inquiryForm.email,
                      onChange: (e) => setInquiryForm({
                        ...inquiryForm,
                        email: e.target.value
                      }),
                      placeholder: "rajesh@company.com",
                      className: "pl-9",
                      "data-ocid": "corporate.inquiry.email_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Phone Number" }),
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
                      value: inquiryForm.phone,
                      onChange: (e) => setInquiryForm({
                        ...inquiryForm,
                        phone: e.target.value
                      }),
                      placeholder: "+91 98765 43210",
                      className: "pl-9",
                      "data-ocid": "corporate.inquiry.phone_input"
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Number of Rooms Required" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  min: 1,
                  value: inquiryForm.rooms,
                  onChange: (e) => setInquiryForm({ ...inquiryForm, rooms: e.target.value }),
                  className: "mt-1 max-w-xs",
                  "data-ocid": "corporate.inquiry.rooms_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Additional Requirements" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  value: inquiryForm.message,
                  onChange: (e) => setInquiryForm({ ...inquiryForm, message: e.target.value }),
                  rows: 3,
                  placeholder: "Tell us about your travel requirements, dates, and any special needs…",
                  className: "w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm resize-none focus:outline-none focus:ring-1 focus:ring-ring",
                  "data-ocid": "corporate.inquiry.message_textarea"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "submit",
                className: "w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold",
                "data-ocid": "corporate.inquiry.submit_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 16, className: "mr-2" }),
                  " Submit Inquiry"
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
  Corporate as default
};
