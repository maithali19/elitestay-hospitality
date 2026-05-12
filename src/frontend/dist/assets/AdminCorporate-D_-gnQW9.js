import { c as createLucideIcon, O as useDeleteCorporatePackage, r as reactExports, j as jsxRuntimeExports, B as Button, Q as useCreateCorporatePackage, T as useUpdateCorporatePackage } from "./index-CVZ7Aavn.js";
import { P as Plus, a as Pencil, T as Trash2, D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle, A as AlertDialog, e as AlertDialogContent, f as AlertDialogHeader, g as AlertDialogTitle, h as AlertDialogDescription, i as AlertDialogFooter, j as AlertDialogCancel, k as AlertDialogAction, l as DialogFooter } from "./dialog-DM1CmUc0.js";
import { I as Input } from "./input-BID3t7R4.js";
import { L as Label } from "./label-zIzRH6-p.js";
import { u as useHotels, d as useCorporatePackages, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { u as ue } from "./index-DH9fHCZA.js";
import "./index-DqsR2ubQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
];
const Briefcase = createLucideIcon("briefcase", __iconNode);
function PackageForm({ hotels, initial, onClose, onSaved }) {
  var _a, _b, _c, _d, _e;
  const [name, setName] = reactExports.useState((initial == null ? void 0 : initial.name) ?? "");
  const [description, setDescription] = reactExports.useState((initial == null ? void 0 : initial.description) ?? "");
  const [rate, setRate] = reactExports.useState(
    ((_a = initial == null ? void 0 : initial.ratePerRoomPerNight) == null ? void 0 : _a.toString()) ?? ""
  );
  const [minStay, setMinStay] = reactExports.useState(((_b = initial == null ? void 0 : initial.minStay) == null ? void 0 : _b.toString()) ?? "1");
  const [servicesStr, setServicesStr] = reactExports.useState(
    (initial == null ? void 0 : initial.includedServices.join(", ")) ?? ""
  );
  const [discountTiers, setDiscountTiers] = reactExports.useState(
    (initial == null ? void 0 : initial.groupDiscountTiers) ?? ""
  );
  const [hotelId, setHotelId] = reactExports.useState(
    ((_c = initial == null ? void 0 : initial.hotelId) == null ? void 0 : _c.toString()) ?? ((_e = (_d = hotels[0]) == null ? void 0 : _d.id) == null ? void 0 : _e.toString()) ?? ""
  );
  const create = useCreateCorporatePackage();
  const update = useUpdateCorporatePackage();
  const isSaving = create.isPending || update.isPending;
  const handleSubmit = async (e) => {
    e.preventDefault();
    const input = {
      name,
      description,
      hotelId: BigInt(hotelId),
      ratePerRoomPerNight: BigInt(rate || "0"),
      minStay: BigInt(minStay || "1"),
      includedServices: servicesStr.split(",").map((s) => s.trim()).filter(Boolean),
      groupDiscountTiers: discountTiers
    };
    try {
      if (initial) {
        await update.mutateAsync({ id: initial.id, input });
        ue.success("Package updated");
      } else {
        await create.mutateAsync(input);
        ue.success("Package created");
      }
      onSaved();
    } catch {
      ue.error("Failed to save package");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Package Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: name,
            onChange: (e) => setName(e.target.value),
            required: true,
            placeholder: "Executive Stay",
            "data-ocid": "corporate.form.name_input"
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
            "data-ocid": "corporate.form.hotel_select",
            children: hotels.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: h.id.toString(), children: h.name }, h.id.toString()))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Rate/Room/Night (₹)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: rate,
            onChange: (e) => setRate(e.target.value),
            required: true,
            placeholder: "5000",
            "data-ocid": "corporate.form.rate_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Min Stay (nights)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: minStay,
            onChange: (e) => setMinStay(e.target.value),
            placeholder: "1",
            "data-ocid": "corporate.form.min_stay_input"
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
          placeholder: "Package description...",
          "data-ocid": "corporate.form.description_textarea"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Included Services (comma-separated)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: servicesStr,
          onChange: (e) => setServicesStr(e.target.value),
          placeholder: "Breakfast, Airport Transfer, Meeting Room...",
          "data-ocid": "corporate.form.services_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Group Discount Tiers" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: discountTiers,
          onChange: (e) => setDiscountTiers(e.target.value),
          placeholder: "e.g. 10 rooms: 5%, 20 rooms: 10%",
          "data-ocid": "corporate.form.discounts_input"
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
          "data-ocid": "corporate.form.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: isSaving,
          className: "bg-accent hover:bg-accent/90 text-accent-foreground",
          "data-ocid": "corporate.form.submit_button",
          children: isSaving ? "Saving..." : initial ? "Update Package" : "Create Package"
        }
      )
    ] })
  ] });
}
function AdminCorporate() {
  const { data: hotels = [] } = useHotels();
  const { data: packages = [], isLoading } = useCorporatePackages(null);
  const deletePkg = useDeleteCorporatePackage();
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState();
  const [deletingPkg, setDeletingPkg] = reactExports.useState(
    null
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "corporate.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary", children: "Corporate Packages" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Tailored stays for business clients" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => {
              setEditing(void 0);
              setDialogOpen(true);
            },
            className: "bg-accent hover:bg-accent/90 text-accent-foreground",
            "data-ocid": "corporate.add_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16, className: "mr-1" }),
              " Add Package"
            ]
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20" }, i)) }) : packages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-16 text-muted-foreground",
          "data-ocid": "corporate.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 40, className: "mx-auto mb-3 opacity-30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No corporate packages yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Add packages to attract business clients." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-xl border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [
          "Package Name",
          "Hotel",
          "Rate/Room/Night",
          "Min Stay",
          "Services",
          "Actions"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "text-left px-4 py-3 text-xs font-semibold tracking-wide",
            children: h
          },
          h
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: packages.map((pkg, idx) => {
          const hotel = hotels.find((h) => h.id === pkg.hotelId);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "hover:bg-muted/20",
              "data-ocid": `corporate.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-primary", children: pkg.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: (hotel == null ? void 0 : hotel.name) ?? "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-semibold", children: [
                  "₹",
                  Number(pkg.ratePerRoomPerNight).toLocaleString(
                    "en-IN"
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                  pkg.minStay.toString(),
                  " night",
                  Number(pkg.minStay) !== 1 ? "s" : ""
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 max-w-[200px]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1", children: [
                  pkg.includedServices.slice(0, 3).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "px-1.5 py-0.5 bg-muted rounded text-xs",
                      children: s
                    },
                    s
                  )),
                  pkg.includedServices.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    "+",
                    pkg.includedServices.length - 3,
                    " more"
                  ] })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "outline",
                      onClick: () => {
                        setEditing(pkg);
                        setDialogOpen(true);
                      },
                      "data-ocid": `corporate.edit_button.${idx + 1}`,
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
                      onClick: () => setDeletingPkg(pkg),
                      "data-ocid": `corporate.delete_button.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12, className: "mr-1" }),
                        " Delete"
                      ]
                    }
                  )
                ] }) })
              ]
            },
            pkg.id.toString()
          );
        }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: dialogOpen, onOpenChange: setDialogOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-xl", "data-ocid": "corporate.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-primary", children: editing ? `Edit: ${editing.name}` : "New Corporate Package" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PackageForm,
        {
          hotels,
          initial: editing,
          onClose: () => setDialogOpen(false),
          onSaved: () => setDialogOpen(false)
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deletingPkg,
        onOpenChange: (o) => !o && setDeletingPkg(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "corporate.delete_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Package" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
              "Delete ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deletingPkg == null ? void 0 : deletingPkg.name }),
              "? This cannot be undone."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "corporate.delete_dialog.cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: async () => {
                  if (!deletingPkg) return;
                  try {
                    await deletePkg.mutateAsync(deletingPkg.id);
                    ue.success("Deleted");
                  } catch {
                    ue.error("Failed");
                  }
                  setDeletingPkg(null);
                },
                className: "bg-destructive text-destructive-foreground",
                "data-ocid": "corporate.delete_dialog.confirm_button",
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
  AdminCorporate as default
};
