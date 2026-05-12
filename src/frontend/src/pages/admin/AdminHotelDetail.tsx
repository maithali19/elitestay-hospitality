import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useHotel } from "@/hooks/useHotels";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, BedDouble } from "lucide-react";

export default function AdminHotelDetail() {
  const { id } = useParams({ from: "/admin/hotels/$id" });
  const hotelId = BigInt(id);
  const { data: hotel, isLoading } = useHotel(hotelId);

  return (
    <div className="space-y-5" data-ocid="hotel_detail.page">
      <div className="flex items-center gap-3">
        <Link to="/admin/hotels">
          <Button
            variant="outline"
            size="sm"
            data-ocid="hotel_detail.back_button"
          >
            <ArrowLeft size={14} className="mr-1" /> Hotels
          </Button>
        </Link>
        {isLoading ? (
          <Skeleton className="h-7 w-40" />
        ) : (
          <h2 className="font-display text-xl font-bold text-primary">
            {hotel?.name ?? "Hotel Detail"}
          </h2>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : hotel ? (
        <Tabs defaultValue="info">
          <TabsList data-ocid="hotel_detail.tabs">
            <TabsTrigger value="info" data-ocid="hotel_detail.info_tab">
              Info
            </TabsTrigger>
            <TabsTrigger value="rooms" data-ocid="hotel_detail.rooms_tab">
              Rooms
            </TabsTrigger>
          </TabsList>

          <TabsContent value="info" className="mt-4">
            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                {(
                  [
                    ["Name", hotel.name],
                    ["Location", hotel.location],
                    ["Address", hotel.address],
                    ["Phone", hotel.contactPhone],
                    ["Email", hotel.contactEmail],
                    ["Check-In", hotel.checkInTime],
                    ["Check-Out", hotel.checkOutTime],
                    ["Status", hotel.status.toString()],
                  ] as [string, string][]
                ).map(([k, v]) => (
                  <div key={k}>
                    <p className="text-xs text-muted-foreground font-medium">
                      {k}
                    </p>
                    <p className="font-medium text-foreground mt-0.5">{v}</p>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium mb-1">
                  Description
                </p>
                <p className="text-sm text-foreground">{hotel.description}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium mb-1">
                  Cancellation Policy
                </p>
                <p className="text-sm text-foreground">
                  {hotel.cancellationPolicy}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium mb-1">
                  Amenities
                </p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {hotel.amenities.map((a) => (
                    <span
                      key={a}
                      className="px-2 py-0.5 rounded-full bg-muted text-xs font-medium text-muted-foreground"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-2">
                <Link to="/admin/hotels">
                  <Button
                    size="sm"
                    variant="outline"
                    data-ocid="hotel_detail.edit_redirect_button"
                  >
                    Edit via Hotels List
                  </Button>
                </Link>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="rooms" className="mt-4">
            <div className="bg-card border border-border rounded-xl p-6 text-center">
              <BedDouble
                size={36}
                className="mx-auto mb-3 text-muted-foreground/40"
              />
              <p className="font-medium text-foreground">
                Manage rooms for this hotel
              </p>
              <p className="text-sm text-muted-foreground mt-1 mb-4">
                Go to the Rooms section and filter by this hotel.
              </p>
              <Link to="/admin/rooms">
                <Button
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  data-ocid="hotel_detail.rooms_link_button"
                >
                  <BedDouble size={14} className="mr-1" /> Manage Rooms
                </Button>
              </Link>
            </div>
          </TabsContent>
        </Tabs>
      ) : (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="hotel_detail.not_found_state"
        >
          Hotel not found.
        </div>
      )}
    </div>
  );
}
