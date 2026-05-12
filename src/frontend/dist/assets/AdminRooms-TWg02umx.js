import { r as reactExports, m as useDeleteRoomCategory, n as useDeleteRoomInventory, j as jsxRuntimeExports, B as Button, a as BedDouble, R as RoomStatus, o as useCreateRoomCategory, p as useUpdateRoomCategory, q as useCreateRoomInventory, s as useUpdateRoomInventory } from "./index-CVZ7Aavn.js";
import { P as Plus, a as Pencil, T as Trash2, D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle, A as AlertDialog, e as AlertDialogContent, f as AlertDialogHeader, g as AlertDialogTitle, h as AlertDialogDescription, i as AlertDialogFooter, j as AlertDialogCancel, k as AlertDialogAction, l as DialogFooter } from "./dialog-DM1CmUc0.js";
import { I as Input } from "./input-BID3t7R4.js";
import { L as Label } from "./label-zIzRH6-p.js";
import { u as useHotels, b as useRoomCategories, f as useRoomInventory, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-C_ZIxMYi.js";
import { u as ue } from "./index-DH9fHCZA.js";
import "./index-DqsR2ubQ.js";
function CategoryForm({ hotelId, initial, onClose, onSaved }) {
  var _a, _b;
  const [name, setName] = reactExports.useState((initial == null ? void 0 : initial.name) ?? "");
  const [description, setDescription] = reactExports.useState((initial == null ? void 0 : initial.description) ?? "");
  const [bedConfig, setBedConfig] = reactExports.useState((initial == null ? void 0 : initial.bedConfiguration) ?? "");
  const [maxOcc, setMaxOcc] = reactExports.useState(
    ((_a = initial == null ? void 0 : initial.maxOccupancy) == null ? void 0 : _a.toString()) ?? "2"
  );
  const [price, setPrice] = reactExports.useState(
    ((_b = initial == null ? void 0 : initial.basePricePerNight) == null ? void 0 : _b.toString()) ?? ""
  );
  const [amenitiesStr, setAmenitiesStr] = reactExports.useState(
    (initial == null ? void 0 : initial.amenities.join(", ")) ?? ""
  );
  const create = useCreateRoomCategory();
  const update = useUpdateRoomCategory();
  const isSaving = create.isPending || update.isPending;
  const handleSubmit = async (e) => {
    e.preventDefault();
    const input = {
      hotelId,
      name,
      description,
      bedConfiguration: bedConfig,
      maxOccupancy: BigInt(maxOcc || "2"),
      basePricePerNight: BigInt(price || "0"),
      amenities: amenitiesStr.split(",").map((s) => s.trim()).filter(Boolean),
      photos: (initial == null ? void 0 : initial.photos) ?? []
    };
    try {
      if (initial) {
        await update.mutateAsync({ id: initial.id, input });
        ue.success("Category updated");
      } else {
        await create.mutateAsync(input);
        ue.success("Category created");
      }
      onSaved();
    } catch {
      ue.error("Failed to save category");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
      ["name", "Category Name", name, setName],
      ["bedConfig", "Bed Configuration", bedConfig, setBedConfig],
      ["maxOcc", "Max Occupancy", maxOcc, setMaxOcc],
      ["price", "Base Price/Night (₹)", price, setPrice]
    ].map(([id, label, val, setter]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: val,
          onChange: (e) => setter(e.target.value),
          placeholder: label,
          "data-ocid": `rooms.cat_form.${id}_input`
        }
      )
    ] }, id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Description" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          value: description,
          onChange: (e) => setDescription(e.target.value),
          rows: 2,
          className: "w-full border border-input rounded-md px-3 py-2 text-sm bg-background resize-none",
          placeholder: "Room category description...",
          "data-ocid": "rooms.cat_form.description_textarea"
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
          placeholder: "AC, TV, WiFi...",
          "data-ocid": "rooms.cat_form.amenities_input"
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
          "data-ocid": "rooms.cat_form.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: isSaving,
          className: "bg-accent hover:bg-accent/90 text-accent-foreground",
          "data-ocid": "rooms.cat_form.submit_button",
          children: isSaving ? "Saving..." : initial ? "Update" : "Create"
        }
      )
    ] })
  ] });
}
function InventoryForm({
  hotelId,
  categories,
  initial,
  onClose,
  onSaved
}) {
  var _a, _b, _c;
  const [roomNumber, setRoomNumber] = reactExports.useState((initial == null ? void 0 : initial.roomNumber) ?? "");
  const [catId, setCatId] = reactExports.useState(
    ((_a = initial == null ? void 0 : initial.roomCategoryId) == null ? void 0 : _a.toString()) ?? ((_c = (_b = categories[0]) == null ? void 0 : _b.id) == null ? void 0 : _c.toString()) ?? ""
  );
  const [status, setStatus] = reactExports.useState(
    (initial == null ? void 0 : initial.status) ?? RoomStatus.Active
  );
  const create = useCreateRoomInventory();
  const update = useUpdateRoomInventory();
  const isSaving = create.isPending || update.isPending;
  const handleSubmit = async (e) => {
    e.preventDefault();
    const input = {
      hotelId,
      roomNumber,
      roomCategoryId: BigInt(catId),
      status
    };
    try {
      if (initial) {
        await update.mutateAsync({ id: initial.id, input });
        ue.success("Room updated");
      } else {
        await create.mutateAsync(input);
        ue.success("Room created");
      }
      onSaved();
    } catch {
      ue.error("Failed to save room");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Room Number" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: roomNumber,
            onChange: (e) => setRoomNumber(e.target.value),
            placeholder: "101",
            required: true,
            "data-ocid": "rooms.inv_form.room_number_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Room Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            value: catId,
            onChange: (e) => setCatId(e.target.value),
            className: "w-full border border-input rounded-md px-3 py-2 text-sm bg-background",
            "data-ocid": "rooms.inv_form.category_select",
            children: categories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id.toString(), children: c.name }, c.id.toString()))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1 block", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            value: status,
            onChange: (e) => setStatus(e.target.value),
            className: "w-full border border-input rounded-md px-3 py-2 text-sm bg-background",
            "data-ocid": "rooms.inv_form.status_select",
            children: Object.values(RoomStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onClose,
          "data-ocid": "rooms.inv_form.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: isSaving,
          className: "bg-accent hover:bg-accent/90 text-accent-foreground",
          "data-ocid": "rooms.inv_form.submit_button",
          children: isSaving ? "Saving..." : initial ? "Update" : "Create"
        }
      )
    ] })
  ] });
}
function AdminRooms() {
  var _a;
  const { data: hotels = [] } = useHotels();
  const [selectedHotelId, setSelectedHotelId] = reactExports.useState(null);
  const effectiveHotelId = selectedHotelId;
  const { data: categories = [], isLoading: cLoading } = useRoomCategories(effectiveHotelId);
  const { data: inventory = [], isLoading: iLoading } = useRoomInventory(effectiveHotelId);
  const deleteCat = useDeleteRoomCategory();
  const deleteInv = useDeleteRoomInventory();
  const [catDialog, setCatDialog] = reactExports.useState(false);
  const [editingCat, setEditingCat] = reactExports.useState();
  const [deletingCat, setDeletingCat] = reactExports.useState(
    null
  );
  const [invDialog, setInvDialog] = reactExports.useState(false);
  const [editingInv, setEditingInv] = reactExports.useState();
  const [deletingInv, setDeletingInv] = reactExports.useState(
    null
  );
  const hotelForForm = selectedHotelId ?? ((_a = hotels[0]) == null ? void 0 : _a.id) ?? BigInt(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "rooms.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary", children: "Room Management" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Categories and inventory per hotel" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs whitespace-nowrap", children: "Filter Hotel:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              value: (selectedHotelId == null ? void 0 : selectedHotelId.toString()) ?? "",
              onChange: (e) => setSelectedHotelId(
                e.target.value ? BigInt(e.target.value) : null
              ),
              className: "border border-input rounded-md px-3 py-1.5 text-sm bg-background",
              "data-ocid": "rooms.hotel_filter_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Hotels" }),
                hotels.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: h.id.toString(), children: h.name }, h.id.toString()))
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "categories", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { "data-ocid": "rooms.tabs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "categories", "data-ocid": "rooms.categories_tab", children: [
            "Room Categories (",
            categories.length,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "inventory", "data-ocid": "rooms.inventory_tab", children: [
            "Room Inventory (",
            inventory.length,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "categories", className: "mt-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => {
                setEditingCat(void 0);
                setCatDialog(true);
              },
              className: "bg-accent hover:bg-accent/90 text-accent-foreground",
              size: "sm",
              "data-ocid": "rooms.add_category_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-1" }),
                " Add Category"
              ]
            }
          ) }),
          cLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16" }, i)) }) : categories.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-12 text-muted-foreground",
              "data-ocid": "rooms.categories_empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BedDouble, { size: 32, className: "mx-auto mb-2 opacity-30" }),
                "No room categories found."
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-xl border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [
              "Name",
              "Bed Config",
              "Max Occ.",
              "Price/Night",
              "Actions"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "text-left px-4 py-3 text-xs font-semibold",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: categories.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "hover:bg-muted/20",
                "data-ocid": `rooms.category.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: c.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: c.bedConfiguration }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: c.maxOccupancy.toString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-semibold", children: [
                    "₹",
                    Number(c.basePricePerNight).toLocaleString("en-IN")
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "sm",
                        variant: "outline",
                        onClick: () => {
                          setEditingCat(c);
                          setCatDialog(true);
                        },
                        "data-ocid": `rooms.edit_category_button.${idx + 1}`,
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
                        onClick: () => setDeletingCat(c),
                        "data-ocid": `rooms.delete_category_button.${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12, className: "mr-1" }),
                          " Delete"
                        ]
                      }
                    )
                  ] }) })
                ]
              },
              c.id.toString()
            )) })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "inventory", className: "mt-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => {
                setEditingInv(void 0);
                setInvDialog(true);
              },
              className: "bg-accent hover:bg-accent/90 text-accent-foreground",
              size: "sm",
              "data-ocid": "rooms.add_inventory_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-1" }),
                " Add Room"
              ]
            }
          ) }),
          iLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14" }, i)) }) : inventory.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-center py-12 text-muted-foreground",
              "data-ocid": "rooms.inventory_empty_state",
              children: "No rooms found."
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-xl border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [
              "Room No.",
              "Category",
              "Hotel",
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: inventory.map((r, idx) => {
              const cat = categories.find(
                (c) => c.id === r.roomCategoryId
              );
              const hotel = hotels.find((h) => h.id === r.hotelId);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "hover:bg-muted/20",
                  "data-ocid": `rooms.inventory.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: r.roomNumber }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: (cat == null ? void 0 : cat.name) ?? "—" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: (hotel == null ? void 0 : hotel.name) ?? "—" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `px-2 py-0.5 rounded-full text-xs font-semibold ${r.status === RoomStatus.Active ? "bg-green-100 text-green-800" : r.status === RoomStatus.Maintenance ? "bg-yellow-100 text-yellow-800" : "bg-muted text-muted-foreground"}`,
                        children: r.status
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          variant: "outline",
                          onClick: () => {
                            setEditingInv(r);
                            setInvDialog(true);
                          },
                          "data-ocid": `rooms.edit_inventory_button.${idx + 1}`,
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
                          onClick: () => setDeletingInv(r),
                          "data-ocid": `rooms.delete_inventory_button.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12, className: "mr-1" }),
                            " Delete"
                          ]
                        }
                      )
                    ] }) })
                  ]
                },
                r.id.toString()
              );
            }) })
          ] }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: catDialog, onOpenChange: setCatDialog, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-xl", "data-ocid": "rooms.cat_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-primary", children: editingCat ? "Edit Category" : "New Room Category" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CategoryForm,
        {
          hotelId: hotelForForm,
          initial: editingCat,
          onClose: () => setCatDialog(false),
          onSaved: () => setCatDialog(false)
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: invDialog, onOpenChange: setInvDialog, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "rooms.inv_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-primary", children: editingInv ? "Edit Room" : "Add Room" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        InventoryForm,
        {
          hotelId: hotelForForm,
          categories,
          initial: editingInv,
          onClose: () => setInvDialog(false),
          onSaved: () => setInvDialog(false)
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deletingCat,
        onOpenChange: (o) => !o && setDeletingCat(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "rooms.delete_cat_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
              "Delete ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deletingCat == null ? void 0 : deletingCat.name }),
              "? This cannot be undone."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "rooms.delete_cat_dialog.cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: async () => {
                  if (!deletingCat) return;
                  try {
                    await deleteCat.mutateAsync(deletingCat.id);
                    ue.success("Deleted");
                  } catch {
                    ue.error("Failed");
                  }
                  setDeletingCat(null);
                },
                className: "bg-destructive text-destructive-foreground",
                "data-ocid": "rooms.delete_cat_dialog.confirm_button",
                children: "Delete"
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deletingInv,
        onOpenChange: (o) => !o && setDeletingInv(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "rooms.delete_inv_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Room" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
              "Delete room ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deletingInv == null ? void 0 : deletingInv.roomNumber }),
              "? This cannot be undone."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "rooms.delete_inv_dialog.cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: async () => {
                  if (!deletingInv) return;
                  try {
                    await deleteInv.mutateAsync(deletingInv.id);
                    ue.success("Deleted");
                  } catch {
                    ue.error("Failed");
                  }
                  setDeletingInv(null);
                },
                className: "bg-destructive text-destructive-foreground",
                "data-ocid": "rooms.delete_inv_dialog.confirm_button",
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
  AdminRooms as default
};
