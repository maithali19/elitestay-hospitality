import type { CorporatePackageInput, CorporatePackagePublic } from "@/backend";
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
import {
  useCreateCorporatePackage,
  useDeleteCorporatePackage,
  useUpdateCorporatePackage,
} from "@/hooks/useAdmin";
import { useCorporatePackages } from "@/hooks/useHotels";
import { useHotels } from "@/hooks/useHotels";
import { Briefcase, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Package Form ───
interface PkgFormProps {
  hotels: { id: bigint; name: string }[];
  initial?: CorporatePackagePublic;
  onClose: () => void;
  onSaved: () => void;
}
function PackageForm({ hotels, initial, onClose, onSaved }: PkgFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [rate, setRate] = useState(
    initial?.ratePerRoomPerNight?.toString() ?? "",
  );
  const [minStay, setMinStay] = useState(initial?.minStay?.toString() ?? "1");
  const [servicesStr, setServicesStr] = useState(
    initial?.includedServices.join(", ") ?? "",
  );
  const [discountTiers, setDiscountTiers] = useState(
    initial?.groupDiscountTiers ?? "",
  );
  const [hotelId, setHotelId] = useState(
    initial?.hotelId?.toString() ?? hotels[0]?.id?.toString() ?? "",
  );

  const create = useCreateCorporatePackage();
  const update = useUpdateCorporatePackage();
  const isSaving = create.isPending || update.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const input: CorporatePackageInput = {
      name,
      description,
      hotelId: BigInt(hotelId),
      ratePerRoomPerNight: BigInt(rate || "0"),
      minStay: BigInt(minStay || "1"),
      includedServices: servicesStr
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      groupDiscountTiers: discountTiers,
    };
    try {
      if (initial) {
        await update.mutateAsync({ id: initial.id, input });
        toast.success("Package updated");
      } else {
        await create.mutateAsync(input);
        toast.success("Package created");
      }
      onSaved();
    } catch {
      toast.error("Failed to save package");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label className="text-xs mb-1 block">Package Name</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Executive Stay"
            data-ocid="corporate.form.name_input"
          />
        </div>
        <div>
          <Label className="text-xs mb-1 block">Hotel</Label>
          <select
            value={hotelId}
            onChange={(e) => setHotelId(e.target.value)}
            className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background"
            data-ocid="corporate.form.hotel_select"
          >
            {hotels.map((h) => (
              <option key={h.id.toString()} value={h.id.toString()}>
                {h.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label className="text-xs mb-1 block">Rate/Room/Night (₹)</Label>
          <Input
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            required
            placeholder="5000"
            data-ocid="corporate.form.rate_input"
          />
        </div>
        <div>
          <Label className="text-xs mb-1 block">Min Stay (nights)</Label>
          <Input
            value={minStay}
            onChange={(e) => setMinStay(e.target.value)}
            placeholder="1"
            data-ocid="corporate.form.min_stay_input"
          />
        </div>
      </div>
      <div>
        <Label className="text-xs mb-1 block">Description</Label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background resize-none"
          placeholder="Package description..."
          data-ocid="corporate.form.description_textarea"
        />
      </div>
      <div>
        <Label className="text-xs mb-1 block">
          Included Services (comma-separated)
        </Label>
        <Input
          value={servicesStr}
          onChange={(e) => setServicesStr(e.target.value)}
          placeholder="Breakfast, Airport Transfer, Meeting Room..."
          data-ocid="corporate.form.services_input"
        />
      </div>
      <div>
        <Label className="text-xs mb-1 block">Group Discount Tiers</Label>
        <Input
          value={discountTiers}
          onChange={(e) => setDiscountTiers(e.target.value)}
          placeholder="e.g. 10 rooms: 5%, 20 rooms: 10%"
          data-ocid="corporate.form.discounts_input"
        />
      </div>
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          data-ocid="corporate.form.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSaving}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
          data-ocid="corporate.form.submit_button"
        >
          {isSaving
            ? "Saving..."
            : initial
              ? "Update Package"
              : "Create Package"}
        </Button>
      </DialogFooter>
    </form>
  );
}

// ─── Main Page ───
export default function AdminCorporate() {
  const { data: hotels = [] } = useHotels();
  const { data: packages = [], isLoading } = useCorporatePackages(null);
  const deletePkg = useDeleteCorporatePackage();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<CorporatePackagePublic | undefined>();
  const [deletingPkg, setDeletingPkg] = useState<CorporatePackagePublic | null>(
    null,
  );

  return (
    <>
      <div className="space-y-5" data-ocid="corporate.page">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">
              Corporate Packages
            </h2>
            <p className="text-muted-foreground text-sm mt-0.5">
              Tailored stays for business clients
            </p>
          </div>
          <Button
            onClick={() => {
              setEditing(undefined);
              setDialogOpen(true);
            }}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
            data-ocid="corporate.add_button"
          >
            <Plus size={16} className="mr-1" /> Add Package
          </Button>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20" />
            ))}
          </div>
        ) : packages.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="corporate.empty_state"
          >
            <Briefcase size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-medium">No corporate packages yet</p>
            <p className="text-sm mt-1">
              Add packages to attract business clients.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  {[
                    "Package Name",
                    "Hotel",
                    "Rate/Room/Night",
                    "Min Stay",
                    "Services",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-xs font-semibold tracking-wide"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {packages.map((pkg, idx) => {
                  const hotel = hotels.find((h) => h.id === pkg.hotelId);
                  return (
                    <tr
                      key={pkg.id.toString()}
                      className="hover:bg-muted/20"
                      data-ocid={`corporate.item.${idx + 1}`}
                    >
                      <td className="px-4 py-3 font-semibold text-primary">
                        {pkg.name}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {hotel?.name ?? "—"}
                      </td>
                      <td className="px-4 py-3 font-semibold">
                        ₹
                        {Number(pkg.ratePerRoomPerNight).toLocaleString(
                          "en-IN",
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {pkg.minStay.toString()} night
                        {Number(pkg.minStay) !== 1 ? "s" : ""}
                      </td>
                      <td className="px-4 py-3 max-w-[200px]">
                        <div className="flex flex-wrap gap-1">
                          {pkg.includedServices.slice(0, 3).map((s) => (
                            <span
                              key={s}
                              className="px-1.5 py-0.5 bg-muted rounded text-xs"
                            >
                              {s}
                            </span>
                          ))}
                          {pkg.includedServices.length > 3 && (
                            <span className="text-xs text-muted-foreground">
                              +{pkg.includedServices.length - 3} more
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditing(pkg);
                              setDialogOpen(true);
                            }}
                            data-ocid={`corporate.edit_button.${idx + 1}`}
                          >
                            <Pencil size={12} className="mr-1" /> Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => setDeletingPkg(pkg)}
                            data-ocid={`corporate.delete_button.${idx + 1}`}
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
      </div>

      {/* Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-xl" data-ocid="corporate.dialog">
          <DialogHeader>
            <DialogTitle className="font-display text-primary">
              {editing ? `Edit: ${editing.name}` : "New Corporate Package"}
            </DialogTitle>
          </DialogHeader>
          <PackageForm
            hotels={hotels}
            initial={editing}
            onClose={() => setDialogOpen(false)}
            onSaved={() => setDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <AlertDialog
        open={!!deletingPkg}
        onOpenChange={(o) => !o && setDeletingPkg(null)}
      >
        <AlertDialogContent data-ocid="corporate.delete_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Package</AlertDialogTitle>
            <AlertDialogDescription>
              Delete <strong>{deletingPkg?.name}</strong>? This cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="corporate.delete_dialog.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={async () => {
                if (!deletingPkg) return;
                try {
                  await deletePkg.mutateAsync(deletingPkg.id);
                  toast.success("Deleted");
                } catch {
                  toast.error("Failed");
                }
                setDeletingPkg(null);
              }}
              className="bg-destructive text-destructive-foreground"
              data-ocid="corporate.delete_dialog.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
