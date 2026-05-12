import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useRoomCategory } from "@/hooks/useHotels";
import { useNavigate, useParams } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { BedDouble, ChevronLeft, ChevronRight, Users } from "lucide-react";
import { useState } from "react";

const STATIC_IMAGES = [
  "/assets/img-20260427-wa0018-019e1d62-3ad3-7532-a974-3fe9e5756029.jpg",
  "/assets/img-20260427-wa0021-019e1d62-3c30-746f-ab30-e74fadea386d.jpg",
  "/assets/img-20260427-wa0022-019e1d62-3c39-732c-bfc9-6c1b194e409f.jpg",
  "/assets/img-20260427-wa0024-019e1d62-3c6f-731f-8084-08d037ced055.jpg",
];

export default function RoomDetail() {
  const { id, roomId } = useParams({
    from: "/public-layout/hotels/$id/rooms/$roomId",
  });
  const navigate = useNavigate();
  const categoryId = BigInt(roomId);
  const { data: room, isLoading } = useRoomCategory(categoryId);
  const [imgIndex, setImgIndex] = useState(0);

  const images =
    room && room.photos.length > 0
      ? room.photos.map((p) => p.getDirectURL())
      : STATIC_IMAGES;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-10">
        <Skeleton className="h-80 rounded-2xl mb-6" />
        <Skeleton className="h-8 w-48 mb-3" />
      </div>
    );
  }

  if (!room) {
    return (
      <div
        className="container mx-auto px-4 py-24 text-center"
        data-ocid="room_detail.error_state"
      >
        <div className="text-4xl mb-3">🛏️</div>
        <h2 className="font-display text-2xl font-bold text-primary mb-2">
          Room Not Found
        </h2>
        <Link to="/hotels/$id" params={{ id }}>
          <Button variant="outline">Back to Hotel</Button>
        </Link>
      </div>
    );
  }

  const pricePerNight = Number(room.basePricePerNight);

  return (
    <div className="bg-background min-h-screen">
      {/* Carousel */}
      <div
        className="relative h-64 md:h-96 overflow-hidden bg-primary"
        data-ocid="room_detail.carousel"
      >
        <img
          src={images[imgIndex]}
          alt={room.name}
          className="w-full h-full object-cover transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" />
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setImgIndex((i) => (i === 0 ? images.length - 1 : i - 1))
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60"
              aria-label="Previous"
              data-ocid="room_detail.carousel_prev"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() =>
                setImgIndex((i) => (i === images.length - 1 ? 0 : i + 1))
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60"
              aria-label="Next"
              data-ocid="room_detail.carousel_next"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
        <div className="absolute top-4 left-4">
          <Link to="/hotels/$id" params={{ id }}>
            <Button
              size="sm"
              variant="secondary"
              className="text-xs bg-white/80 hover:bg-white text-primary"
            >
              <ChevronLeft size={14} className="mr-1" /> Back to Hotel
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Details */}
          <div className="lg:col-span-2">
            <h1 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
              {room.name}
            </h1>
            <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <BedDouble size={14} className="text-accent" />{" "}
                {room.bedConfiguration}
              </span>
              <span className="flex items-center gap-1">
                <Users size={14} className="text-accent" /> Up to{" "}
                {Number(room.maxOccupancy)} guests
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {room.description}
            </p>

            {room.amenities.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-sm text-primary uppercase tracking-wider mb-3">
                  Room Amenities
                </h3>
                <div className="flex flex-wrap gap-2">
                  {room.amenities.map((a) => (
                    <Badge key={a} variant="secondary">
                      {a}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Thumbnail strip */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setImgIndex(i)}
                    className={`shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-smooth ${i === imgIndex ? "border-accent" : "border-transparent"}`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Booking panel */}
          <div
            className="bg-card border border-border rounded-xl p-5 shadow-hotel h-fit"
            data-ocid="room_detail.book_panel"
          >
            <div className="text-center mb-4">
              <div className="font-display text-3xl font-bold text-accent">
                &#8377;{pricePerNight.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                per night (base rate)
              </div>
            </div>
            <Button
              type="button"
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold mb-3"
              onClick={() =>
                navigate({
                  to: "/booking",
                  search: { hotelId: id, roomId: roomId },
                })
              }
              data-ocid="room_detail.book_button"
            >
              Book This Room
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Free cancellation available. Best rate guaranteed when booking
              direct.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
