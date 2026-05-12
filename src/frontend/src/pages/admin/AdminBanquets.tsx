import type {
  BanquetHallInput,
  BanquetHallPublic,
  BanquetInquiryPublic,
} from "@/backend";
import { HotelStatus, InquiryStatus } from "@/backend";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useCreateBanquetHall,
  useDeleteBanquetHall,
  useUpdateBanquetHall,
  useUpdateInquiryStatus,
} from "@/hooks/useAdmin";
import { useBanquetInquiries } from "@/hooks/useBooking";
import { useBanquetHalls } from "@/hooks/useHotels";
import { useHotels } from "@/hooks/useHotels";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const INQUIRY_STATUS_COLORS: Record<InquiryStatus, string> = {
  [InquiryStatus.New]: "bg-blue-100 text-blue-800",
  [InquiryStatus.InReview]: "bg-yellow-100 text-yellow-800",
  [InquiryStatus.Responded]: "bg-green-100 text-green-800",
  [InquiryStatus.Booked]: "bg-primary text-primary-foreground",
};

// ─── Hall Form ───
interface HallFormProps {
  hotels: { id: bigint; name: string }[];
  initial?: BanquetHallPublic;
  onClose: () => void;
  onSaved: () => void;
}
function HallForm({ hotels, initial, onClose, onSaved }: HallFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [capacity, setCapacity] = useState(initial?.capacity?.toString() ?? "");
  const [pricing, setPricing] = useState(
    initial?.basePricing?.toString() ?? "",
  );
  const [amenitiesStr, setAmenitiesStr] = useState(
    initial?.amenities.join(", ") ?? "",
  );
  const [hotelId, setHotelId] = useState(
    initial?.hotelId?.toString() ?? hotels[0]?.id?.toString() ?? "",
  );
  const [status, setStatus] = useState<HotelStatus>(
    initial?.status ?? HotelStatus.Active,
  );

  const create = useCreateBanquetHall();
  const update = useUpdateBanquetHall();
  const isSaving = create.isPending || update.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const input: BanquetHallInput = {
      name,
      description,
      hotelId: BigInt(hotelId),
      capacity: BigInt(capacity || "0"),
      basePricing: BigInt(pricing || "0"),
      amenities: amenitiesStr
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      photos: initial?.photos ?? [],
      status,
    };
    try {
      if (initial) {
        await update.mutateAsync({ id: initial.id, input });
        toast.success("Hall updated");
      } else {
        await create.mutateAsync(input);
        toast.success("Hall created");
      }
      onSaved();
    } catch {
      toast.error("Failed to save hall");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label className="text-xs mb-1 block">Hall Name</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Grand Ballroom"
            data-ocid="banquets.hall_form.name_input"
          />
        </div>
        <div>
          <Label className="text-xs mb-1 block">Hotel</Label>
          <select
            value={hotelId}
            onChange={(e) => setHotelId(e.target.value)}
            className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background"
            data-ocid="banquets.hall_form.hotel_select"
          >
            {hotels.map((h) => (
              <option key={h.id.toString()} value={h.id.toString()}>
                {h.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label className="text-xs mb-1 block">Capacity (persons)</Label>
          <Input
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            required
            placeholder="200"
            data-ocid="banquets.hall_form.capacity_input"
          />
        </div>
        <div>
          <Label className="text-xs mb-1 block">Base Pricing (₹)</Label>
          <Input
            value={pricing}
            onChange={(e) => setPricing(e.target.value)}
            required
            placeholder="50000"
            data-ocid="banquets.hall_form.pricing_input"
          />
        </div>
        <div>
          <Label className="text-xs mb-1 block">Status</Label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as HotelStatus)}
            className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background"
            data-ocid="banquets.hall_form.status_select"
          >
            <option value={HotelStatus.Active}>Active</option>
            <option value={HotelStatus.Inactive}>Inactive</option>
          </select>
        </div>
      </div>
      <div>
        <Label className="text-xs mb-1 block">Description</Label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background resize-none"
          placeholder="Hall description..."
          data-ocid="banquets.hall_form.description_textarea"
        />
      </div>
      <div>
        <Label className="text-xs mb-1 block">
          Amenities (comma-separated)
        </Label>
        <Input
          value={amenitiesStr}
          onChange={(e) => setAmenitiesStr(e.target.value)}
          placeholder="AV System, Stage, Catering..."
          data-ocid="banquets.hall_form.amenities_input"
        />
      </div>
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          data-ocid="banquets.hall_form.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSaving}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
          data-ocid="banquets.hall_form.submit_button"
        >
          {isSaving ? "Saving..." : initial ? "Update Hall" : "Create Hall"}
        </Button>
      </DialogFooter>
    </form>
  );
}

// ─── Inquiry Update Modal ───
interface InquiryModalProps {
  inquiry: BanquetInquiryPublic;
  onClose: () => void;
}
function InquiryUpdateModal({ inquiry, onClose }: InquiryModalProps) {
  const [status, setStatus] = useState<InquiryStatus>(inquiry.status);
  const [notes, setNotes] = useState(inquiry.adminNotes ?? "");
  const updateInquiry = useUpdateInquiryStatus();

  const handleSave = async () => {
    try {
      await updateInquiry.mutateAsync({ id: inquiry.id, status, notes });
      toast.success("Inquiry updated");
      onClose();
    } catch {
      toast.error("Failed to update");
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 text-sm">
        {(
          [
            ["Guest", inquiry.guestName],
            ["Email", inquiry.guestEmail],
            ["Phone", inquiry.guestPhone],
            ["Event Type", inquiry.eventType],
            ["Event Date", inquiry.eventDate],
            ["Guest Count", inquiry.guestCount.toString()],
          ] as [string, string][]
        ).map(([k, v]) => (
          <div key={k}>
            <p className="text-xs text-muted-foreground">{k}</p>
            <p className="font-medium">{v}</p>
          </div>
        ))}
      </div>
      {inquiry.message && (
        <div>
          <p className="text-xs text-muted-foreground mb-0.5">Message</p>
          <p className="text-sm bg-muted/40 rounded p-2">{inquiry.message}</p>
        </div>
      )}
      <div>
        <Label className="text-xs mb-1 block">Status</Label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as InquiryStatus)}
          className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background"
          data-ocid="banquets.inquiry_status_select"
        >
          {Object.values(InquiryStatus).map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div>
        <Label className="text-xs mb-1 block">Admin Notes</Label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background resize-none"
          placeholder="Internal notes..."
          data-ocid="banquets.inquiry_notes_textarea"
        />
      </div>
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          data-ocid="banquets.inquiry_modal.cancel_button"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          disabled={updateInquiry.isPending}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
          data-ocid="banquets.inquiry_modal.save_button"
        >
          {updateInquiry.isPending ? "Saving..." : "Save"}
        </Button>
      </DialogFooter>
    </div>
  );
}

// ─── Main Page ───
export default function AdminBanquets() {
  const { data: hotels = [] } = useHotels();
  const { data: halls = [], isLoading: hLoading } = useBanquetHalls(null);
  const { data: inquiries = [], isLoading: iLoading } =
    useBanquetInquiries(null);
  const deleteHall = useDeleteBanquetHall();

  const [hallDialog, setHallDialog] = useState(false);
  const [editingHall, setEditingHall] = useState<
    BanquetHallPublic | undefined
  >();
  const [deletingHall, setDeletingHall] = useState<BanquetHallPublic | null>(
    null,
  );
  const [selectedInquiry, setSelectedInquiry] =
    useState<BanquetInquiryPublic | null>(null);

  return (
    <>
      <div className="space-y-5" data-ocid="banquets.page">
        <div>
          <h2 className="font-display text-2xl font-bold text-primary">
            Banquets
          </h2>
          <p className="text-muted-foreground text-sm mt-0.5">
            Manage halls and guest inquiries
          </p>
        </div>

        <Tabs defaultValue="halls">
          <TabsList data-ocid="banquets.tabs">
            <TabsTrigger value="halls" data-ocid="banquets.halls_tab">
              Halls ({halls.length})
            </TabsTrigger>
            <TabsTrigger value="inquiries" data-ocid="banquets.inquiries_tab">
              Inquiries ({inquiries.length})
            </TabsTrigger>
          </TabsList>

          {/* Halls Tab */}
          <TabsContent value="halls" className="mt-4 space-y-3">
            <div className="flex justify-end">
              <Button
                onClick={() => {
                  setEditingHall(undefined);
                  setHallDialog(true);
                }}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                size="sm"
                data-ocid="banquets.add_hall_button"
              >
                <Plus size={14} className="mr-1" /> Add Hall
              </Button>
            </div>
            {hLoading ? (
              <div className="space-y-2">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-16" />
                ))}
              </div>
            ) : halls.length === 0 ? (
              <div
                className="text-center py-12 text-muted-foreground"
                data-ocid="banquets.halls_empty_state"
              >
                No halls added yet.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-border bg-card">
                <table className="w-full text-sm">
                  <thead className="bg-primary text-primary-foreground">
                    <tr>
                      {[
                        "Name",
                        "Hotel",
                        "Capacity",
                        "Base Price",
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
                    {halls.map((hall, idx) => {
                      const hotel = hotels.find((h) => h.id === hall.hotelId);
                      return (
                        <tr
                          key={hall.id.toString()}
                          className="hover:bg-muted/20"
                          data-ocid={`banquets.hall.item.${idx + 1}`}
                        >
                          <td className="px-4 py-3 font-medium">{hall.name}</td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {hotel?.name ?? "—"}
                          </td>
                          <td className="px-4 py-3">
                            {hall.capacity.toString()}
                          </td>
                          <td className="px-4 py-3 font-semibold">
                            ₹{Number(hall.basePricing).toLocaleString("en-IN")}
                          </td>
                          <td className="px-4 py-3">
                            <Badge
                              variant={
                                hall.status.toString() === "Active"
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {hall.status.toString()}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setEditingHall(hall);
                                  setHallDialog(true);
                                }}
                                data-ocid={`banquets.edit_hall_button.${idx + 1}`}
                              >
                                <Pencil size={12} className="mr-1" /> Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => setDeletingHall(hall)}
                                data-ocid={`banquets.delete_hall_button.${idx + 1}`}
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

          {/* Inquiries Tab */}
          <TabsContent value="inquiries" className="mt-4">
            {iLoading ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-14" />
                ))}
              </div>
            ) : inquiries.length === 0 ? (
              <div
                className="text-center py-12 text-muted-foreground"
                data-ocid="banquets.inquiries_empty_state"
              >
                No inquiries yet.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-border bg-card">
                <table className="w-full text-sm">
                  <thead className="bg-primary text-primary-foreground">
                    <tr>
                      {[
                        "Guest",
                        "Event Type",
                        "Event Date",
                        "Guests",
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
                    {inquiries.map((inq, idx) => (
                      <tr
                        key={inq.id.toString()}
                        className="hover:bg-muted/20"
                        data-ocid={`banquets.inquiry.item.${idx + 1}`}
                      >
                        <td className="px-4 py-3 font-medium">
                          {inq.guestName}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {inq.eventType}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {inq.eventDate}
                        </td>
                        <td className="px-4 py-3">
                          {inq.guestCount.toString()}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold ${INQUIRY_STATUS_COLORS[inq.status]}`}
                          >
                            {inq.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedInquiry(inq)}
                            data-ocid={`banquets.view_inquiry_button.${idx + 1}`}
                          >
                            Review
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Hall CRUD Dialog */}
      <Dialog open={hallDialog} onOpenChange={setHallDialog}>
        <DialogContent className="max-w-xl" data-ocid="banquets.hall_dialog">
          <DialogHeader>
            <DialogTitle className="font-display text-primary">
              {editingHall ? "Edit Hall" : "Add Banquet Hall"}
            </DialogTitle>
          </DialogHeader>
          <HallForm
            hotels={hotels}
            initial={editingHall}
            onClose={() => setHallDialog(false)}
            onSaved={() => setHallDialog(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Inquiry Review Dialog */}
      <Dialog
        open={!!selectedInquiry}
        onOpenChange={(o) => !o && setSelectedInquiry(null)}
      >
        <DialogContent className="max-w-lg" data-ocid="banquets.inquiry_dialog">
          <DialogHeader>
            <DialogTitle className="font-display text-primary">
              Review Inquiry
            </DialogTitle>
          </DialogHeader>
          {selectedInquiry && (
            <InquiryUpdateModal
              inquiry={selectedInquiry}
              onClose={() => setSelectedInquiry(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Hall Confirm */}
      <AlertDialog
        open={!!deletingHall}
        onOpenChange={(o) => !o && setDeletingHall(null)}
      >
        <AlertDialogContent data-ocid="banquets.delete_hall_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Hall</AlertDialogTitle>
            <AlertDialogDescription>
              Delete <strong>{deletingHall?.name}</strong>? This cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="banquets.delete_hall_dialog.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={async () => {
                if (!deletingHall) return;
                try {
                  await deleteHall.mutateAsync(deletingHall.id);
                  toast.success("Deleted");
                } catch {
                  toast.error("Failed");
                }
                setDeletingHall(null);
              }}
              className="bg-destructive text-destructive-foreground"
              data-ocid="banquets.delete_hall_dialog.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
