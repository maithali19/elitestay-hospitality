import type { HotelInput, HotelPublic } from "@/backend";
import { HotelStatus } from "@/backend";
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
import { Badge } from "@/components/ui/badge";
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
import {
  useCreateHotel,
  useDeleteHotel,
  useUpdateHotel,
} from "@/hooks/useAdmin";
import { useHotels } from "@/hooks/useHotels";
import { Hotel, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const EMPTY_FORM: Omit<HotelInput, "photos" | "amenities"> = {
  name: "",
  description: "",
  address: "",
  location: "",
  contactPhone: "",
  contactEmail: "",
  checkInTime: "14:00",
  checkOutTime: "11:00",
  cancellationPolicy: "",
  status: HotelStatus.Active,
};

interface HotelFormProps {
  initial?: HotelPublic;
  onClose: () => void;
  onSaved: () => void;
}

function HotelForm({ initial, onClose, onSaved }: HotelFormProps) {
  const [form, setForm] = useState<Omit<HotelInput, "photos" | "amenities">>(
    initial
      ? {
          name: initial.name,
          description: initial.description,
          address: initial.address,
          location: initial.location,
          contactPhone: initial.contactPhone,
          contactEmail: initial.contactEmail,
          checkInTime: initial.checkInTime,
          checkOutTime: initial.checkOutTime,
          cancellationPolicy: initial.cancellationPolicy,
          status: initial.status,
        }
      : EMPTY_FORM,
  );
  const [amenitiesStr, setAmenitiesStr] = useState(
    initial?.amenities.join(", ") ?? "",
  );

  const createHotel = useCreateHotel();
  const updateHotel = useUpdateHotel();
  const isSaving = createHotel.isPending || updateHotel.isPending;

  const set = (k: keyof typeof form, v: string) =>
    setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const input: HotelInput = {
      ...form,
      amenities: amenitiesStr
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      photos: initial?.photos ?? [],
    };
    try {
      if (initial) {
        await updateHotel.mutateAsync({ id: initial.id, input });
        toast.success("Hotel updated");
      } else {
        await createHotel.mutateAsync(input);
        toast.success("Hotel created");
      }
      onSaved();
    } catch {
      toast.error("Failed to save hotel");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(
          [
            ["name", "Hotel Name"],
            ["location", "Location / Area"],
            ["address", "Full Address"],
            ["contactPhone", "Phone"],
            ["contactEmail", "Email"],
            ["checkInTime", "Check-In Time"],
            ["checkOutTime", "Check-Out Time"],
          ] as [keyof typeof form, string][]
        ).map(([field, label]) => (
          <div key={field}>
            <Label className="text-xs mb-1 block">{label}</Label>
            <Input
              value={form[field] as string}
              onChange={(e) => set(field, e.target.value)}
              required={field !== "checkInTime" && field !== "checkOutTime"}
              placeholder={label}
              data-ocid={`hotels.form.${field}_input`}
            />
          </div>
        ))}
        <div>
          <Label className="text-xs mb-1 block">Status</Label>
          <select
            value={form.status as string}
            onChange={(e) => set("status", e.target.value as HotelStatus)}
            className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background"
            data-ocid="hotels.form.status_select"
          >
            <option value={HotelStatus.Active}>Active</option>
            <option value={HotelStatus.Inactive}>Inactive</option>
          </select>
        </div>
      </div>
      <div>
        <Label className="text-xs mb-1 block">Description</Label>
        <textarea
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          rows={3}
          className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background resize-none"
          placeholder="Hotel description..."
          data-ocid="hotels.form.description_textarea"
        />
      </div>
      <div>
        <Label className="text-xs mb-1 block">Cancellation Policy</Label>
        <textarea
          value={form.cancellationPolicy}
          onChange={(e) => set("cancellationPolicy", e.target.value)}
          rows={2}
          className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background resize-none"
          placeholder="Cancellation policy text..."
          data-ocid="hotels.form.cancellation_textarea"
        />
      </div>
      <div>
        <Label className="text-xs mb-1 block">
          Amenities (comma-separated)
        </Label>
        <Input
          value={amenitiesStr}
          onChange={(e) => setAmenitiesStr(e.target.value)}
          placeholder="WiFi, Pool, Spa, Gym..."
          data-ocid="hotels.form.amenities_input"
        />
      </div>
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          data-ocid="hotels.form.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSaving}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
          data-ocid="hotels.form.submit_button"
        >
          {isSaving ? "Saving..." : initial ? "Update Hotel" : "Create Hotel"}
        </Button>
      </DialogFooter>
    </form>
  );
}

export default function AdminHotels() {
  const { data: hotels = [], isLoading } = useHotels();
  const deleteHotel = useDeleteHotel();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<HotelPublic | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<HotelPublic | null>(null);

  const openCreate = () => {
    setEditing(undefined);
    setDialogOpen(true);
  };
  const openEdit = (h: HotelPublic) => {
    setEditing(h);
    setDialogOpen(true);
  };
  const closeDialog = () => setDialogOpen(false);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteHotel.mutateAsync(deleteTarget.id);
      toast.success("Hotel deleted");
    } catch {
      toast.error("Failed to delete hotel");
    }
    setDeleteTarget(null);
  };

  return (
    <>
      <div className="space-y-5" data-ocid="hotels.page">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">
              Hotels
            </h2>
            <p className="text-muted-foreground text-sm mt-0.5">
              Manage all EliteStay properties
            </p>
          </div>
          <Button
            onClick={openCreate}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
            data-ocid="hotels.add_button"
          >
            <Plus size={16} className="mr-1" /> Add Hotel
          </Button>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20 w-full rounded-lg" />
            ))}
          </div>
        ) : hotels.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="hotels.empty_state"
          >
            <Hotel
              size={40}
              className="mx-auto mb-3 text-muted-foreground/40"
            />
            <p className="font-medium">No hotels yet</p>
            <p className="text-sm mt-1">Click "Add Hotel" to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  {["Name", "Location", "Phone", "Status", "Actions"].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-xs font-semibold tracking-wide"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {hotels.map((hotel, idx) => (
                  <tr
                    key={hotel.id.toString()}
                    className="hover:bg-muted/20"
                    data-ocid={`hotels.item.${idx + 1}`}
                  >
                    <td className="px-4 py-3 font-semibold text-primary">
                      {hotel.name}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {hotel.location}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {hotel.contactPhone}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          hotel.status.toString() === "Active"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {hotel.status.toString()}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openEdit(hotel)}
                          data-ocid={`hotels.edit_button.${idx + 1}`}
                        >
                          <Pencil size={13} className="mr-1" /> Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => setDeleteTarget(hotel)}
                          data-ocid={`hotels.delete_button.${idx + 1}`}
                        >
                          <Trash2 size={13} className="mr-1" /> Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          data-ocid="hotels.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-primary">
              {editing ? `Edit: ${editing.name}` : "Add New Hotel"}
            </DialogTitle>
          </DialogHeader>
          <HotelForm
            initial={editing}
            onClose={closeDialog}
            onSaved={closeDialog}
          />
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
      >
        <AlertDialogContent data-ocid="hotels.delete_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Hotel</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <strong>{deleteTarget?.name}</strong>? This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="hotels.delete_dialog.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground"
              data-ocid="hotels.delete_dialog.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
