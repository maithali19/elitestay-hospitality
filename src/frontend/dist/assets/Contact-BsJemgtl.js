import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, M as MapPin, P as Phone, d as Mail, B as Button } from "./index-CVZ7Aavn.js";
import { I as Input } from "./input-BID3t7R4.js";
import { L as Label } from "./label-zIzRH6-p.js";
import { u as ue } from "./index-DH9fHCZA.js";
import { C as Clock } from "./clock-zio_kSSO.js";
import { U as User } from "./user-BbU5UWIf.js";
import { M as MessageSquare } from "./message-square-BXbpj-zG.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
const HOTELS = [
  {
    name: "EliteStay Sitabuldi",
    address: "12, Central Avenue, Sitabuldi, Nagpur – 440012",
    phone: "+91 712 222 1100",
    email: "sitabuldi@elitestayhospitality.com",
    hours: "Reception: 24 hours | Check-in: 2 PM | Check-out: 11 AM",
    mapSrc: "https://maps.google.com/maps?q=Sitabuldi+Nagpur&output=embed",
    img: "/assets/img-20260427-wa0013-019e1d62-3a73-7347-bd90-9816bf87eba0.jpg"
  },
  {
    name: "EliteStay Dharampeth",
    address: "45, Wardha Road, Dharampeth, Nagpur – 440010",
    phone: "+91 712 233 2200",
    email: "dharampeth@elitestayhospitality.com",
    hours: "Reception: 24 hours | Check-in: 2 PM | Check-out: 11 AM",
    mapSrc: "https://maps.google.com/maps?q=Dharampeth+Nagpur&output=embed",
    img: "/assets/img-20260427-wa0017-019e1d62-3acb-71fc-b678-ff016cfd694c.jpg"
  },
  {
    name: "EliteStay Manish Nagar",
    address: "8, South Ambazari Road, Manish Nagar, Nagpur – 440015",
    phone: "+91 712 244 3300",
    email: "manishnagar@elitestayhospitality.com",
    hours: "Reception: 24 hours | Check-in: 2 PM | Check-out: 11 AM",
    mapSrc: "https://maps.google.com/maps?q=Manish+Nagar+Nagpur&output=embed",
    img: "/assets/img-20260427-wa0015-019e1d62-3ade-738b-a63b-13f315a44e6a.jpg"
  }
];
function Contact() {
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      ue.error("Please fill in all required fields.");
      return;
    }
    setSubmitted(true);
    ue.success("Message sent! We'll get back to you within 24 hours.");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold tracking-widest uppercase text-accent", children: "Get in Touch" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl md:text-4xl font-bold text-primary mt-2 mb-2", children: "Contact Us" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-lg", children: "Our team is available around the clock to assist with reservations, inquiries, and any special requirements." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary mb-6", children: "Our Properties" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-3 gap-6",
          "data-ocid": "contact.hotels_section",
          children: HOTELS.map((hotel, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-2xl border border-border shadow-hotel overflow-hidden",
              "data-ocid": `contact.hotel_card.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: hotel.img,
                    alt: hotel.name,
                    className: "w-full h-full object-cover"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold text-primary mb-3", children: hotel.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14, className: "text-accent mt-0.5 shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: hotel.address })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: `tel:${hotel.phone}`,
                        className: "flex items-center gap-2 text-muted-foreground hover:text-accent transition-smooth",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 14, className: "text-accent" }),
                          " ",
                          hotel.phone
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: `mailto:${hotel.email}`,
                        className: "flex items-center gap-2 text-muted-foreground hover:text-accent transition-smooth",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 14, className: "text-accent" }),
                          " ",
                          hotel.email
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14, className: "text-accent mt-0.5 shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: hotel.hours })
                    ] })
                  ] })
                ] })
              ]
            },
            hotel.name
          ))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/30 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-primary mb-4", children: "Find Us" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: HOTELS.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl overflow-hidden border border-border shadow-hotel",
            "data-ocid": "contact.map_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card px-4 py-2 text-sm font-medium text-primary border-b border-border", children: h.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "iframe",
                {
                  title: h.name,
                  src: h.mapSrc,
                  width: "100%",
                  height: "160",
                  loading: "lazy",
                  className: "block",
                  referrerPolicy: "no-referrer-when-downgrade"
                }
              )
            ]
          },
          h.name
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "contact.form_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-primary mb-4", children: "Send a Message" }),
        submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-2xl p-8 text-center",
            "data-ocid": "contact.form.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "📨" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-primary mb-2", children: "Message Sent!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "We'll respond within 24 hours." })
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
                        value: form.name,
                        onChange: (e) => setForm({ ...form, name: e.target.value }),
                        placeholder: "Amit Patel",
                        className: "pl-9",
                        "data-ocid": "contact.form.name_input"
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
                        value: form.email,
                        onChange: (e) => setForm({ ...form, email: e.target.value }),
                        placeholder: "amit@example.com",
                        className: "pl-9",
                        "data-ocid": "contact.form.email_input"
                      }
                    )
                  ] })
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
                      value: form.phone,
                      onChange: (e) => setForm({ ...form, phone: e.target.value }),
                      placeholder: "+91 98765 43210",
                      className: "pl-9",
                      "data-ocid": "contact.form.phone_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Subject" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: form.subject,
                    onChange: (e) => setForm({ ...form, subject: e.target.value }),
                    placeholder: "Booking enquiry, feedback, etc.",
                    className: "mt-1",
                    "data-ocid": "contact.form.subject_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Message *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    MessageSquare,
                    {
                      size: 14,
                      className: "absolute left-3 top-3 text-muted-foreground"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "textarea",
                    {
                      value: form.message,
                      onChange: (e) => setForm({ ...form, message: e.target.value }),
                      rows: 4,
                      placeholder: "How can we help you?",
                      className: "w-full pl-9 pr-3 py-2 border border-input rounded-md bg-background text-sm resize-none focus:outline-none focus:ring-1 focus:ring-ring",
                      "data-ocid": "contact.form.message_textarea"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "submit",
                  className: "w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold",
                  "data-ocid": "contact.form.submit_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16, className: "mr-2" }),
                    " Send Message"
                  ]
                }
              )
            ]
          }
        )
      ] })
    ] }) }) })
  ] });
}
export {
  Contact as default
};
