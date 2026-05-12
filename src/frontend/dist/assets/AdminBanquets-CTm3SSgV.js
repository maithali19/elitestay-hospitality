import { v as useDeleteBanquetHall, r as reactExports, j as jsxRuntimeExports, B as Button, I as InquiryStatus, i as HotelStatus, w as useCreateBanquetHall, x as useUpdateBanquetHall, y as useUpdateInquiryStatus } from "./index-CVZ7Aavn.js";
import { P as Plus, a as Pencil, T as Trash2, D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle, A as AlertDialog, e as AlertDialogContent, f as AlertDialogHeader, g as AlertDialogTitle, h as AlertDialogDescription, i as AlertDialogFooter, j as AlertDialogCancel, k as AlertDialogAction, l as DialogFooter } from "./dialog-DM1CmUc0.js";
import { B as Badge } from "./badge-Dpxquc63.js";
import { I as Input } from "./input-BID3t7R4.js";
import { L as Label } from "./label-zIzRH6-p.js";
import { u as useHotels, e as useBanquetHalls, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-C_ZIxMYi.js";
import { f as useBanquetInquiries } from "./useBooking-Dn-jlroH.js";
import { u as ue } from "./index-DH9fHCZA.js";
import "./index-DqsR2ubQ.js";
const INQUIRY_STATUS_COLORS = {
  [InquiryStatus.New]: "bg-blue-100 text-blue-800",
  [InquiryStatus.InReview]: "bg-yellow-100 text-yellow-800",
  [InquiryStatus.Responded]: "bg-green-100 text-green-800",
  [InquiryStatus.Booked]: "bg-primary text-primary-foreground"
};
function HallForm({ hotels, initial, onClose, onSaved }) {
  var _a, _b, _c, _d, _e;
  const [name, setName] = reactExports.useState((initial == null ? void 0 : initial.name) ?? "");
  const [description, setDescription] = reactExports.useState((initial == null ? void 0 : initial.description) ?? "");
  const [capacity, setCapacity] = reactExports.useState(((_a = initial == null ? void 0 : initial.capacity) == null ? void 0 : _a.toString()) ?? "");
  const [pricing, setPricing] = reactExports.useState(
    ((_b = initial == null ? void 0 : initial.basePricing) == null ? void 0 : _b.toString()) ?? ""
  );
  const [amenitiesStr, setAmenitiesStr] = reactExports.useState(
    (initial == null ? void 0 : initial.amenities.join(", ")) ?? ""
  );
  const [hotelId, setHotelId] = reactExports.useState(
    ((_c = initial == null ? void 0 : initial.hotelId) == null ? void 0 : _c.toString()) ?? ((_e = (_d = hotels[0]) == null ? void 0 : _d.id) == null ? void 0 : _e.toString()) ?? ""
  );
  const [status, setStatus] = reactExports.useState(
    (initial == null ? void 0 : initial.status) ?? HotelStatus.Active
  );
  const create = useCreateBanquetHall();
  const update = useUpdateBanquetHall();
  const isSaving = create.isPending || update.isPending;
  const handleSubmit = async (e) => {
    e.preventDefault();
    const input = {
      name,
      description,
      hotelId: BigInt(hotelId),
      capacity: BigInt(capacity || "0"),
      basePricing: BigInt(pricing || "0"),
      amenities: amenitiesStr.split(",").map((s) => s.trim()).filter(Boolean),
      photos: (initial == null ? void 0 : initial.photos) ?? [],
      status
    };
    try {
      if (initial) {
        await update.mutateAsync({ id: initial.id, input });
        ue.success("Hall updated");
      } else {
        await create.mutateAsync(input);
        ue.success("Hall created");
      }
      onSaved();
    } catch {
      ue.error("Failed to save hall");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Hall Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: name,
            onChange: (e) => setName(e.target.value),
            required: true,
            placeholder: "Grand Ballroom",
            "data-ocid": "banquets.hall_form.name_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Hotel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            value: hotelId,
            onChange: (e) => setHotelId(e.target.value),
            className: "w-full border border-input rounded-md px-3 py-2 text-sm bg-background",
            "data-ocid": "banquets.hall_form.hotel_select",
            children: hotels.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: h.id.toString(), children: h.name }, h.id.toString()))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Capacity (persons)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: capacity,
            onChange: (e) => setCapacity(e.target.value),
            required: true,
            placeholder: "200",
            "data-ocid": "banquets.hall_form.capacity_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Base Pricing (₹)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: pricing,
            onChange: (e) => setPricing(e.target.value),
            required: true,
            placeholder: "50000",
            "data-ocid": "banquets.hall_form.pricing_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: status,
            onChange: (e) => setStatus(e.target.value),
            className: "w-full border border-input rounded-md px-3 py-2 text-sm bg-background",
            "data-ocid": "banquets.hall_form.status_select",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: HotelStatus.Active, children: "Active" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: HotelStatus.Inactive, children: "Inactive" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Description" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          value: description,
          onChange: (e) => setDescription(e.target.value),
          rows: 2,
          className: "w-full border border-input rounded-md px-3 py-2 text-sm bg-background resize-none",
          placeholder: "Hall description...",
          "data-ocid": "banquets.hall_form.description_textarea"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Amenities (comma-separated)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: amenitiesStr,
          onChange: (e) => setAmenitiesStr(e.target.value),
          placeholder: "AV System, Stage, Catering...",
          "data-ocid": "banquets.hall_form.amenities_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onClose,
          "data-ocid": "banquets.hall_form.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: isSaving,
          className: "bg-accent hover:bg-accent/90 text-accent-foreground",
          "data-ocid": "banquets.hall_form.submit_button",
          children: isSaving ? "Saving..." : initial ? "Update Hall" : "Create Hall"
        }
      )
    ] })
  ] });
}
function InquiryUpdateModal({ inquiry, onClose }) {
  const [status, setStatus] = reactExports.useState(inquiry.status);
  const [notes, setNotes] = reactExports.useState(inquiry.adminNotes ?? "");
  const updateInquiry = useUpdateInquiryStatus();
  const handleSave = async () => {
    try {
      await updateInquiry.mutateAsync({ id: inquiry.id, status, notes });
      ue.success("Inquiry updated");
      onClose();
    } catch {
      ue.error("Failed to update");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 text-sm", children: [
      ["Guest", inquiry.guestName],
      ["Email", inquiry.guestEmail],
      ["Phone", inquiry.guestPhone],
      ["Event Type", inquiry.eventType],
      ["Event Date", inquiry.eventDate],
      ["Guest Count", inquiry.guestCount.toString()]
    ].map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: k }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: v })
    ] }, k)) }),
    inquiry.message && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Message" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm bg-muted/40 rounded p-2", children: inquiry.message })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Status" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          value: status,
          onChange: (e) => setStatus(e.target.value),
          className: "w-full border border-input rounded-md px-3 py-2 text-sm bg-background",
          "data-ocid": "banquets.inquiry_status_select",
          children: Object.values(InquiryStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Admin Notes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          value: notes,
          onChange: (e) => setNotes(e.target.value),
          rows: 2,
          className: "w-full border border-input rounded-md px-3 py-2 text-sm bg-background resize-none",
          placeholder: "Internal notes...",
          "data-ocid": "banquets.inquiry_notes_textarea"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onClose,
          "data-ocid": "banquets.inquiry_modal.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: handleSave,
          disabled: updateInquiry.isPending,
          className: "bg-accent hover:bg-accent/90 text-accent-foreground",
          "data-ocid": "banquets.inquiry_modal.save_button",
          children: updateInquiry.isPending ? "Saving..." : "Save"
        }
      )
    ] })
  ] });
}
function AdminBanquets() {
  const { data: hotels = [] } = useHotels();
  const { data: halls = [], isLoading: hLoading } = useBanquetHalls(null);
  const { data: inquiries = [], isLoading: iLoading } = useBanquetInquiries(null);
  const deleteHall = useDeleteBanquetHall();
  const [hallDialog, setHallDialog] = reactExports.useState(false);
  const [editingHall, setEditingHall] = reactExports.useState();
  const [deletingHall, setDeletingHall] = reactExports.useState(
    null
  );
  const [selectedInquiry, setSelectedInquiry] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "banquets.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary", children: "Banquets" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Manage halls and guest inquiries" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "halls", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { "data-ocid": "banquets.tabs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "halls", "data-ocid": "banquets.halls_tab", children: [
            "Halls (",
            halls.length,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "inquiries", "data-ocid": "banquets.inquiries_tab", children: [
            "Inquiries (",
            inquiries.length,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "halls", className: "mt-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => {
                setEditingHall(void 0);
                setHallDialog(true);
              },
              className: "bg-accent hover:bg-accent/90 text-accent-foreground",
              size: "sm",
              "data-ocid": "banquets.add_hall_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-1" }),
                " Add Hall"
              ]
            }
          ) }),
          hLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16" }, i)) }) : halls.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-center py-12 text-muted-foreground",
              "data-ocid": "banquets.halls_empty_state",
              children: "No halls added yet."
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-xl border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [
              "Name",
              "Hotel",
              "Capacity",
              "Base Price",
              "Status",
              "Actions"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "text-left px-4 py-3 text-xs font-semibold",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: halls.map((hall, idx) => {
              const hotel = hotels.find((h) => h.id === hall.hotelId);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "hover:bg-muted/20",
                  "data-ocid": `banquets.hall.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: hall.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: (hotel == null ? void 0 : hotel.name) ?? "—" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: hall.capacity.toString() }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-semibold", children: [
                      "₹",
                      Number(hall.basePricing).toLocaleString("en-IN")
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: hall.status.toString() === "Active" ? "default" : "secondary",
                        children: hall.status.toString()
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          variant: "outline",
                          onClick: () => {
                            setEditingHall(hall);
                            setHallDialog(true);
                          },
                          "data-ocid": `banquets.edit_hall_button.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 12, className: "mr-1" }),
                            " Edit"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          variant: "destructive",
                          onClick: () => setDeletingHall(hall),
                          "data-ocid": `banquets.delete_hall_button.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12, className: "mr-1" }),
                            " Delete"
                          ]
                        }
                      )
                    ] }) })
                  ]
                },
                hall.id.toString()
              );
            }) })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "inquiries", className: "mt-4", children: iLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14" }, i)) }) : inquiries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-center py-12 text-muted-foreground",
            "data-ocid": "banquets.inquiries_empty_state",
            children: "No inquiries yet."
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-xl border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [
            "Guest",
            "Event Type",
            "Event Date",
            "Guests",
            "Status",
            "Actions"
          ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "th",
            {
              className: "text-left px-4 py-3 text-xs font-semibold",
              children: h
            },
            h
          )) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: inquiries.map((inq, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "hover:bg-muted/20",
              "data-ocid": `banquets.inquiry.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: inq.guestName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: inq.eventType }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: inq.eventDate }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: inq.guestCount.toString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `px-2 py-0.5 rounded-full text-xs font-semibold ${INQUIRY_STATUS_COLORS[inq.status]}`,
                    children: inq.status
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    onClick: () => setSelectedInquiry(inq),
                    "data-ocid": `banquets.view_inquiry_button.${idx + 1}`,
                    children: "Review"
                  }
                ) })
              ]
            },
            inq.id.toString()
          )) })
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: hallDialog, onOpenChange: setHallDialog, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-xl", "data-ocid": "banquets.hall_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-primary", children: editingHall ? "Edit Hall" : "Add Banquet Hall" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        HallForm,
        {
          hotels,
          initial: editingHall,
          onClose: () => setHallDialog(false),
          onSaved: () => setHallDialog(false)
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!selectedInquiry,
        onOpenChange: (o) => !o && setSelectedInquiry(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "banquets.inquiry_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-primary", children: "Review Inquiry" }) }),
          selectedInquiry && /* @__PURE__ */ jsxRuntimeExports.jsx(
            InquiryUpdateModal,
            {
              inquiry: selectedInquiry,
              onClose: () => setSelectedInquiry(null)
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deletingHall,
        onOpenChange: (o) => !o && setDeletingHall(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "banquets.delete_hall_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Hall" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
              "Delete ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deletingHall == null ? void 0 : deletingHall.name }),
              "? This cannot be undone."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "banquets.delete_hall_dialog.cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: async () => {
                  if (!deletingHall) return;
                  try {
                    await deleteHall.mutateAsync(deletingHall.id);
                    ue.success("Deleted");
                  } catch {
                    ue.error("Failed");
                  }
                  setDeletingHall(null);
                },
                className: "bg-destructive text-destructive-foreground",
                "data-ocid": "banquets.delete_hall_dialog.confirm_button",
                children: "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  AdminBanquets as default
};
