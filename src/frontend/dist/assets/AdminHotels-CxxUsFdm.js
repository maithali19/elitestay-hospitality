import { h as useDeleteHotel, r as reactExports, j as jsxRuntimeExports, B as Button, H as Hotel, i as HotelStatus, k as useCreateHotel, l as useUpdateHotel } from "./index-CVZ7Aavn.js";
import { P as Plus, a as Pencil, T as Trash2, D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle, A as AlertDialog, e as AlertDialogContent, f as AlertDialogHeader, g as AlertDialogTitle, h as AlertDialogDescription, i as AlertDialogFooter, j as AlertDialogCancel, k as AlertDialogAction, l as DialogFooter } from "./dialog-DM1CmUc0.js";
import { B as Badge } from "./badge-Dpxquc63.js";
import { I as Input } from "./input-BID3t7R4.js";
import { L as Label } from "./label-zIzRH6-p.js";
import { u as useHotels, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { u as ue } from "./index-DH9fHCZA.js";
import "./index-DqsR2ubQ.js";
const EMPTY_FORM = {
  name: "",
  description: "",
  address: "",
  location: "",
  contactPhone: "",
  contactEmail: "",
  checkInTime: "14:00",
  checkOutTime: "11:00",
  cancellationPolicy: "",
  status: HotelStatus.Active
};
function HotelForm({ initial, onClose, onSaved }) {
  const [form, setForm] = reactExports.useState(
    initial ? {
      name: initial.name,
      description: initial.description,
      address: initial.address,
      location: initial.location,
      contactPhone: initial.contactPhone,
      contactEmail: initial.contactEmail,
      checkInTime: initial.checkInTime,
      checkOutTime: initial.checkOutTime,
      cancellationPolicy: initial.cancellationPolicy,
      status: initial.status
    } : EMPTY_FORM
  );
  const [amenitiesStr, setAmenitiesStr] = reactExports.useState(
    (initial == null ? void 0 : initial.amenities.join(", ")) ?? ""
  );
  const createHotel = useCreateHotel();
  const updateHotel = useUpdateHotel();
  const isSaving = createHotel.isPending || updateHotel.isPending;
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    const input = {
      ...form,
      amenities: amenitiesStr.split(",").map((s) => s.trim()).filter(Boolean),
      photos: (initial == null ? void 0 : initial.photos) ?? []
    };
    try {
      if (initial) {
        await updateHotel.mutateAsync({ id: initial.id, input });
        ue.success("Hotel updated");
      } else {
        await createHotel.mutateAsync(input);
        ue.success("Hotel created");
      }
      onSaved();
    } catch {
      ue.error("Failed to save hotel");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
      [
        ["name", "Hotel Name"],
        ["location", "Location / Area"],
        ["address", "Full Address"],
        ["contactPhone", "Phone"],
        ["contactEmail", "Email"],
        ["checkInTime", "Check-In Time"],
        ["checkOutTime", "Check-Out Time"]
      ].map(([field, label]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: form[field],
            onChange: (e) => set(field, e.target.value),
            required: field !== "checkInTime" && field !== "checkOutTime",
            placeholder: label,
            "data-ocid": `hotels.form.${field}_input`
          }
        )
      ] }, field)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: form.status,
            onChange: (e) => set("status", e.target.value),
            className: "w-full border border-input rounded-md px-3 py-2 text-sm bg-background",
            "data-ocid": "hotels.form.status_select",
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
          value: form.description,
          onChange: (e) => set("description", e.target.value),
          rows: 3,
          className: "w-full border border-input rounded-md px-3 py-2 text-sm bg-background resize-none",
          placeholder: "Hotel description...",
          "data-ocid": "hotels.form.description_textarea"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Cancellation Policy" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          value: form.cancellationPolicy,
          onChange: (e) => set("cancellationPolicy", e.target.value),
          rows: 2,
          className: "w-full border border-input rounded-md px-3 py-2 text-sm bg-background resize-none",
          placeholder: "Cancellation policy text...",
          "data-ocid": "hotels.form.cancellation_textarea"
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
          placeholder: "WiFi, Pool, Spa, Gym...",
          "data-ocid": "hotels.form.amenities_input"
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
          "data-ocid": "hotels.form.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: isSaving,
          className: "bg-accent hover:bg-accent/90 text-accent-foreground",
          "data-ocid": "hotels.form.submit_button",
          children: isSaving ? "Saving..." : initial ? "Update Hotel" : "Create Hotel"
        }
      )
    ] })
  ] });
}
function AdminHotels() {
  const { data: hotels = [], isLoading } = useHotels();
  const deleteHotel = useDeleteHotel();
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState();
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const openCreate = () => {
    setEditing(void 0);
    setDialogOpen(true);
  };
  const openEdit = (h) => {
    setEditing(h);
    setDialogOpen(true);
  };
  const closeDialog = () => setDialogOpen(false);
  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteHotel.mutateAsync(deleteTarget.id);
      ue.success("Hotel deleted");
    } catch {
      ue.error("Failed to delete hotel");
    }
    setDeleteTarget(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "hotels.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary", children: "Hotels" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Manage all EliteStay properties" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: openCreate,
            className: "bg-accent hover:bg-accent/90 text-accent-foreground",
            "data-ocid": "hotels.add_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16, className: "mr-1" }),
              " Add Hotel"
            ]
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-lg" }, i)) }) : hotels.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-16 text-muted-foreground",
          "data-ocid": "hotels.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Hotel,
              {
                size: 40,
                className: "mx-auto mb-3 text-muted-foreground/40"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No hotels yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: 'Click "Add Hotel" to get started.' })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-xl border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: ["Name", "Location", "Phone", "Status", "Actions"].map(
          (h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "th",
            {
              className: "text-left px-4 py-3 text-xs font-semibold tracking-wide",
              children: h
            },
            h
          )
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: hotels.map((hotel, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "hover:bg-muted/20",
            "data-ocid": `hotels.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-primary", children: hotel.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: hotel.location }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: hotel.contactPhone }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: hotel.status.toString() === "Active" ? "default" : "secondary",
                  children: hotel.status.toString()
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    onClick: () => openEdit(hotel),
                    "data-ocid": `hotels.edit_button.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 13, className: "mr-1" }),
                      " Edit"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "destructive",
                    onClick: () => setDeleteTarget(hotel),
                    "data-ocid": `hotels.delete_button.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13, className: "mr-1" }),
                      " Delete"
                    ]
                  }
                )
              ] }) })
            ]
          },
          hotel.id.toString()
        )) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: dialogOpen, onOpenChange: setDialogOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "max-w-2xl max-h-[90vh] overflow-y-auto",
        "data-ocid": "hotels.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-primary", children: editing ? `Edit: ${editing.name}` : "Add New Hotel" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            HotelForm,
            {
              initial: editing,
              onClose: closeDialog,
              onSaved: closeDialog
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deleteTarget,
        onOpenChange: (o) => !o && setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "hotels.delete_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Hotel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
              "Are you sure you want to delete",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deleteTarget == null ? void 0 : deleteTarget.name }),
              "? This cannot be undone."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "hotels.delete_dialog.cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground",
                "data-ocid": "hotels.delete_dialog.confirm_button",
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
  AdminHotels as default
};
