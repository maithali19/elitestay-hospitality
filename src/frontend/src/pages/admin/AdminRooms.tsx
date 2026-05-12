import type {
  HotelId,
  RoomCategoryInput,
  RoomCategoryPublic,
  RoomInventoryInput,
  RoomInventoryPublic,
} from "@/backend";
import { RoomStatus } from "@/backend";
import { AdminLayout } from "@/components/AdminLayout";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useCreateRoomCategory,
  useCreateRoomInventory,
  useDeleteRoomCategory,
  useDeleteRoomInventory,
  useUpdateRoomCategory,
  useUpdateRoomInventory,
} from "@/hooks/useAdmin";
import {
  useHotels,
  useRoomCategories,
  useRoomInventory,
} from "@/hooks/useHotels";
import { BedDouble, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ───────────────── Room Category Form ─────────────────
interface CatFormProps {
  hotelId: HotelId;
  initial?: RoomCategoryPublic;
  onClose: () => void;
  onSaved: () => void;
}
function CategoryForm({ hotelId, initial, onClose, onSaved }: CatFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [bedConfig, setBedConfig] = useState(initial?.bedConfiguration ?? "");
  const [maxOcc, setMaxOcc] = useState(
    initial?.maxOccupancy?.toString() ?? "2",
  );
  const [price, setPrice] = useState(
    initial?.basePricePerNight?.toString() ?? "",
  );
  const [amenitiesStr, setAmenitiesStr] = useState(
    initial?.amenities.join(", ") ?? "",
  );

  const create = useCreateRoomCategory();
  const update = useUpdateRoomCategory();
  const isSaving = create.isPending || update.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const input: RoomCategoryInput = {
      hotelId,
      name,
      description,
      bedConfiguration: bedConfig,
      maxOccupancy: BigInt(maxOcc || "2"),
      basePricePerNight: BigInt(price || "0"),
      amenities: amenitiesStr
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      photos: initial?.photos ?? [],
    };
    try {
      if (initial) {
        await update.mutateAsync({ id: initial.id, input });
        toast.success("Category updated");
      } else {
        await create.mutateAsync(input);
        toast.success("Category created");
      }
      onSaved();
    } catch {
      toast.error("Failed to save category");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(
          [
            ["name", "Category Name", name, setName],
            ["bedConfig", "Bed Configuration", bedConfig, setBedConfig],
            ["maxOcc", "Max Occupancy", maxOcc, setMaxOcc],
            ["price", "Base Price/Night (₹)", price, setPrice],
          ] as [string, string, string, (v: string) => void][]
        ).map(([id, label, val, setter]) => (
          <div key={id}>
            <Label className="text-xs mb-1 block">{label}</Label>
            <Input
              value={val}
              onChange={(e) => setter(e.target.value)}
              placeholder={label}
              data-ocid={`rooms.cat_form.${id}_input`}
            />
          </div>
        ))}
      </div>
      <div>
        <Label className="text-xs mb-1 block">Description</Label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background resize-none"
          placeholder="Room category description..."
          data-ocid="rooms.cat_form.description_textarea"
        />
      </div>
      <div>
        <Label className="text-xs mb-1 block">
          Amenities (comma-separated)
        </Label>
        <Input
          value={amenitiesStr}
          onChange={(e) => setAmenitiesStr(e.target.value)}
          placeholder="AC, TV, WiFi..."
          data-ocid="rooms.cat_form.amenities_input"
        />
      </div>
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          data-ocid="rooms.cat_form.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSaving}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
          data-ocid="rooms.cat_form.submit_button"
        >
          {isSaving ? "Saving..." : initial ? "Update" : "Create"}
        </Button>
      </DialogFooter>
    </form>
  );
}

// ───────────────── Room Inventory Form ─────────────────
interface InvFormProps {
  hotelId: HotelId;
  categories: RoomCategoryPublic[];
  initial?: RoomInventoryPublic;
  onClose: () => void;
  onSaved: () => void;
}
function InventoryForm({
  hotelId,
  categories,
  initial,
  onClose,
  onSaved,
}: InvFormProps) {
  const [roomNumber, setRoomNumber] = useState(initial?.roomNumber ?? "");
  const [catId, setCatId] = useState(
    initial?.roomCategoryId?.toString() ?? categories[0]?.id?.toString() ?? "",
  );
  const [status, setStatus] = useState<RoomStatus>(
    initial?.status ?? RoomStatus.Active,
  );

  const create = useCreateRoomInventory();
  const update = useUpdateRoomInventory();
  const isSaving = create.isPending || update.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const input: RoomInventoryInput = {
      hotelId,
      roomNumber,
      roomCategoryId: BigInt(catId),
      status,
    };
    try {
      if (initial) {
        await update.mutateAsync({ id: initial.id, input });
        toast.success("Room updated");
      } else {
        await create.mutateAsync(input);
        toast.success("Room created");
      }
      onSaved();
    } catch {
      toast.error("Failed to save room");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label className="text-xs mb-1 block">Room Number</Label>
          <Input
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
            placeholder="101"
            required
            data-ocid="rooms.inv_form.room_number_input"
          />
        </div>
        <div>
          <Label className="text-xs mb-1 block">Room Category</Label>
          <select
            value={catId}
            onChange={(e) => setCatId(e.target.value)}
            className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background"
            data-ocid="rooms.inv_form.category_select"
          >
            {categories.map((c) => (
              <option key={c.id.toString()} value={c.id.toString()}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label className="text-xs mb-1 block">Status</Label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as RoomStatus)}
            className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background"
            data-ocid="rooms.inv_form.status_select"
          >
            {Object.values(RoomStatus).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          data-ocid="rooms.inv_form.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSaving}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
          data-ocid="rooms.inv_form.submit_button"
        >
          {isSaving ? "Saving..." : initial ? "Update" : "Create"}
        </Button>
      </DialogFooter>
    </form>
  );
}

// ───────────────── Main Page ─────────────────
export default function AdminRooms() {
  const { data: hotels = [] } = useHotels();
  const [selectedHotelId, setSelectedHotelId] = useState<HotelId | null>(null);
  const effectiveHotelId = selectedHotelId;

  const { data: categories = [], isLoading: cLoading } =
    useRoomCategories(effectiveHotelId);
  const { data: inventory = [], isLoading: iLoading } =
    useRoomInventory(effectiveHotelId);

  const deleteCat = useDeleteRoomCategory();
  const deleteInv = useDeleteRoomInventory();

  const [catDialog, setCatDialog] = useState(false);
  const [editingCat, setEditingCat] = useState<
    RoomCategoryPublic | undefined
  >();
  const [deletingCat, setDeletingCat] = useState<RoomCategoryPublic | null>(
    null,
  );

  const [invDialog, setInvDialog] = useState(false);
  const [editingInv, setEditingInv] = useState<
    RoomInventoryPublic | undefined
  >();
  const [deletingInv, setDeletingInv] = useState<RoomInventoryPublic | null>(
    null,
  );

  const hotelForForm = selectedHotelId ?? hotels[0]?.id ?? BigInt(0);

  return (
    <>
      <div className="space-y-5" data-ocid="rooms.page">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">
              Room Management
            </h2>
            <p className="text-muted-foreground text-sm mt-0.5">
              Categories and inventory per hotel
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-xs whitespace-nowrap">Filter Hotel:</Label>
            <select
              value={selectedHotelId?.toString() ?? ""}
              onChange={(e) =>
                setSelectedHotelId(
                  e.target.value ? BigInt(e.target.value) : null,
                )
              }
              className="border border-input rounded-md px-3 py-1.5 text-sm bg-background"
              data-ocid="rooms.hotel_filter_select"
            >
              <option value="">All Hotels</option>
              {hotels.map((h) => (
                <option key={h.id.toString()} value={h.id.toString()}>
                  {h.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Tabs defaultValue="categories">
          <TabsList data-ocid="rooms.tabs">
            <TabsTrigger value="categories" data-ocid="rooms.categories_tab">
              Room Categories ({categories.length})
            </TabsTrigger>
            <TabsTrigger value="inventory" data-ocid="rooms.inventory_tab">
              Room Inventory ({inventory.length})
            </TabsTrigger>
          </TabsList>

          {/* Categories Tab */}
          <TabsContent value="categories" className="mt-4 space-y-3">
            <div className="flex justify-end">
              <Button
                onClick={() => {
                  setEditingCat(undefined);
                  setCatDialog(true);
                }}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                size="sm"
                data-ocid="rooms.add_category_button"
              >
                <Plus size={14} className="mr-1" /> Add Category
              </Button>
            </div>
            {cLoading ? (
              <div className="space-y-2">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-16" />
                ))}
              </div>
            ) : categories.length === 0 ? (
              <div
                className="text-center py-12 text-muted-foreground"
                data-ocid="rooms.categories_empty_state"
              >
                <BedDouble size={32} className="mx-auto mb-2 opacity-30" />
                No room categories found.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-border bg-card">
                <table className="w-full text-sm">
                  <thead className="bg-primary text-primary-foreground">
                    <tr>
                      {[
                        "Name",
                        "Bed Config",
                        "Max Occ.",
                        "Price/Night",
                        "Actions",
                      ].map((h) => (
                        <th
                          key={h}
                          className="text-left px-4 py-3 text-xs font-semibold"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {categories.map((c, idx) => (
                      <tr
                        key={c.id.toString()}
                        className="hover:bg-muted/20"
                        data-ocid={`rooms.category.item.${idx + 1}`}
                      >
                        <td className="px-4 py-3 font-medium">{c.name}</td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {c.bedConfiguration}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {c.maxOccupancy.toString()}
                        </td>
                        <td className="px-4 py-3 font-semibold">
                          ₹{Number(c.basePricePerNight).toLocaleString("en-IN")}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setEditingCat(c);
                                setCatDialog(true);
                              }}
                              data-ocid={`rooms.edit_category_button.${idx + 1}`}
                            >
                              <Pencil size={12} className="mr-1" /> Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => setDeletingCat(c)}
                              data-ocid={`rooms.delete_category_button.${idx + 1}`}
                            >
                              <Trash2 size={12} className="mr-1" /> Delete
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>

          {/* Inventory Tab */}
          <TabsContent value="inventory" className="mt-4 space-y-3">
            <div className="flex justify-end">
              <Button
                onClick={() => {
                  setEditingInv(undefined);
                  setInvDialog(true);
                }}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                size="sm"
                data-ocid="rooms.add_inventory_button"
              >
                <Plus size={14} className="mr-1" /> Add Room
              </Button>
            </div>
            {iLoading ? (
              <div className="space-y-2">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-14" />
                ))}
              </div>
            ) : inventory.length === 0 ? (
              <div
                className="text-center py-12 text-muted-foreground"
                data-ocid="rooms.inventory_empty_state"
              >
                No rooms found.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-border bg-card">
                <table className="w-full text-sm">
                  <thead className="bg-primary text-primary-foreground">
                    <tr>
                      {[
                        "Room No.",
                        "Category",
                        "Hotel",
                        "Status",
                        "Actions",
                      ].map((h) => (
                        <th
                          key={h}
                          className="text-left px-4 py-3 text-xs font-semibold"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {inventory.map((r, idx) => {
                      const cat = categories.find(
                        (c) => c.id === r.roomCategoryId,
                      );
                      const hotel = hotels.find((h) => h.id === r.hotelId);
                      return (
                        <tr
                          key={r.id.toString()}
                          className="hover:bg-muted/20"
                          data-ocid={`rooms.inventory.item.${idx + 1}`}
                        >
                          <td className="px-4 py-3 font-medium">
                            {r.roomNumber}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {cat?.name ?? "—"}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {hotel?.name ?? "—"}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                                r.status === RoomStatus.Active
                                  ? "bg-green-100 text-green-800"
                                  : r.status === RoomStatus.Maintenance
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {r.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setEditingInv(r);
                                  setInvDialog(true);
                                }}
                                data-ocid={`rooms.edit_inventory_button.${idx + 1}`}
                              >
                                <Pencil size={12} className="mr-1" /> Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => setDeletingInv(r)}
                                data-ocid={`rooms.delete_inventory_button.${idx + 1}`}
                              >
                                <Trash2 size={12} className="mr-1" /> Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Category Dialog */}
      <Dialog open={catDialog} onOpenChange={setCatDialog}>
        <DialogContent className="max-w-xl" data-ocid="rooms.cat_dialog">
          <DialogHeader>
            <DialogTitle className="font-display text-primary">
              {editingCat ? "Edit Category" : "New Room Category"}
            </DialogTitle>
          </DialogHeader>
          <CategoryForm
            hotelId={hotelForForm}
            initial={editingCat}
            onClose={() => setCatDialog(false)}
            onSaved={() => setCatDialog(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Inventory Dialog */}
      <Dialog open={invDialog} onOpenChange={setInvDialog}>
        <DialogContent className="max-w-lg" data-ocid="rooms.inv_dialog">
          <DialogHeader>
            <DialogTitle className="font-display text-primary">
              {editingInv ? "Edit Room" : "Add Room"}
            </DialogTitle>
          </DialogHeader>
          <InventoryForm
            hotelId={hotelForForm}
            categories={categories}
            initial={editingInv}
            onClose={() => setInvDialog(false)}
            onSaved={() => setInvDialog(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Category Confirm */}
      <AlertDialog
        open={!!deletingCat}
        onOpenChange={(o) => !o && setDeletingCat(null)}
      >
        <AlertDialogContent data-ocid="rooms.delete_cat_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Category</AlertDialogTitle>
            <AlertDialogDescription>
              Delete <strong>{deletingCat?.name}</strong>? This cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="rooms.delete_cat_dialog.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={async () => {
                if (!deletingCat) return;
                try {
                  await deleteCat.mutateAsync(deletingCat.id);
                  toast.success("Deleted");
                } catch {
                  toast.error("Failed");
                }
                setDeletingCat(null);
              }}
              className="bg-destructive text-destructive-foreground"
              data-ocid="rooms.delete_cat_dialog.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Inventory Confirm */}
      <AlertDialog
        open={!!deletingInv}
        onOpenChange={(o) => !o && setDeletingInv(null)}
      >
        <AlertDialogContent data-ocid="rooms.delete_inv_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Room</AlertDialogTitle>
            <AlertDialogDescription>
              Delete room <strong>{deletingInv?.roomNumber}</strong>? This
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="rooms.delete_inv_dialog.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={async () => {
                if (!deletingInv) return;
                try {
                  await deleteInv.mutateAsync(deletingInv.id);
                  toast.success("Deleted");
                } catch {
                  toast.error("Failed");
                }
                setDeletingInv(null);
              }}
              className="bg-destructive text-destructive-foreground"
              data-ocid="rooms.delete_inv_dialog.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
