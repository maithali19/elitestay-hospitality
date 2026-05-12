import { RoomCard } from "@/components/RoomCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useHotel, useRoomCategories } from "@/hooks/useHotels";
import { useParams } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import { useState } from "react";

const STATIC_IMAGES = [
  "/assets/img-20260427-wa0013-019e1d62-3a73-7347-bd90-9816bf87eba0.jpg",
  "/assets/img-20260427-wa0015-019e1d62-3ade-738b-a63b-13f315a44e6a.jpg",
  "/assets/img-20260427-wa0017-019e1d62-3acb-71fc-b678-ff016cfd694c.jpg",
  "/assets/img-20260427-wa0019-019e1d62-3de3-7669-b1a6-47905cca5397.jpg",
];

export default function HotelDetail() {
  const { id } = useParams({ from: "/public-layout/hotels/$id" });
  const hotelId = BigInt(id);
  const { data: hotel, isLoading: hotelLoading } = useHotel(hotelId);
  const { data: rooms = [], isLoading: roomsLoading } =
    useRoomCategories(hotelId);
  const [imgIndex, setImgIndex] = useState(0);

  const images =
    hotel && hotel.photos.length > 0
      ? hotel.photos.map((p) => p.getDirectURL())
      : STATIC_IMAGES;

  const prevImg = () =>
    setImgIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const nextImg = () =>
    setImgIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  if (hotelLoading) {
    return (
      <div className="container mx-auto px-4 py-10">
        <Skeleton className="h-96 rounded-2xl mb-6" />
        <Skeleton className="h-8 w-64 mb-3" />
        <Skeleton className="h-4 w-96" />
      </div>
    );
  }

  if (!hotel) {
    return (
      <div
        className="container mx-auto px-4 py-24 text-center"
        data-ocid="hotel_detail.error_state"
      >
        <div className="text-4xl mb-3">🏨</div>
        <h2 className="font-display text-2xl font-bold text-primary mb-2">
          Hotel Not Found
        </h2>
        <Link to="/hotels">
          <Button variant="outline">Browse Hotels</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Photo carousel */}
      <div
        className="relative h-64 md:h-96 bg-primary overflow-hidden"
        data-ocid="hotel_detail.carousel"
      >
        <img
          src={images[imgIndex]}
          alt={hotel.name}
          className="w-full h-full object-cover transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" />
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImg}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-smooth"
              aria-label="Previous image"
              data-ocid="hotel_detail.carousel_prev"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={nextImg}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-smooth"
              aria-label="Next image"
              data-ocid="hotel_detail.carousel_next"
            >
              <ChevronRight size={18} />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setImgIndex(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-smooth ${i === imgIndex ? "bg-white" : "bg-white/40"}`}
                  aria-label={`Go to image ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
        {/* Breadcrumb */}
        <div className="absolute top-4 left-4">
          <Link to="/hotels">
            <Button
              size="sm"
              variant="secondary"
              className="text-xs bg-white/80 hover:bg-white text-primary"
            >
              <ChevronLeft size={14} className="mr-1" /> All Hotels
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main info */}
          <div className="lg:col-span-2">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <h1 className="font-display text-2xl md:text-3xl font-bold text-primary">
                  {hotel.name}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <MapPin size={14} className="text-accent" />
                  <span className="text-sm text-muted-foreground">
                    {hotel.location}, Nagpur
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-accent/10 text-accent px-3 py-1.5 rounded-full shrink-0">
                <Star size={14} fill="currentColor" />
                <span className="text-sm font-bold">4.8</span>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6">
              {hotel.description}
            </p>

            {/* Amenities */}
            {hotel.amenities.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-primary text-sm uppercase tracking-wider mb-3">
                  Amenities
                </h3>
                <div className="flex flex-wrap gap-2">
                  {hotel.amenities.map((a) => (
                    <Badge key={a} variant="secondary" className="text-xs">
                      {a}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Cancellation */}
            {hotel.cancellationPolicy && (
              <div className="mb-6 p-4 bg-muted/40 rounded-xl border border-border">
                <h3 className="font-semibold text-primary text-sm mb-2">
                  Cancellation Policy
                </h3>
                <p className="text-sm text-muted-foreground">
                  {hotel.cancellationPolicy}
                </p>
              </div>
            )}

            {/* Rooms */}
            <div data-ocid="hotel_detail.rooms_section">
              <h2 className="font-display text-xl font-bold text-primary mb-4">
                Available Rooms
              </h2>
              {roomsLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {["a", "b"].map((k) => (
                    <Skeleton key={k} className="h-64 rounded-xl" />
                  ))}
                </div>
              ) : rooms.length === 0 ? (
                <div
                  className="py-12 text-center"
                  data-ocid="hotel_detail.rooms.empty_state"
                >
                  <p className="text-muted-foreground">
                    No rooms listed yet. Check back soon.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {rooms.map((room, i) => (
                    <RoomCard
                      key={room.id.toString()}
                      room={room}
                      hotelId={id}
                      index={i}
                      dataOcid={`hotel_detail.room_card.${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Book CTA */}
            <div
              className="bg-card border border-border rounded-xl p-5 shadow-hotel"
              data-ocid="hotel_detail.book_panel"
            >
              <h3 className="font-display text-lg font-bold text-primary mb-3">
                Book Now
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Reserve directly for the best rates and flexible cancellation.
              </p>
              <Link
                to="/booking"
                search={{ hotelId: id, roomId: "" }}
                data-ocid="hotel_detail.book_button"
              >
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                  Reserve a Room
                </Button>
              </Link>
            </div>

            {/* Contact */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-hotel">
              <h3 className="font-semibold text-sm text-primary uppercase tracking-wider mb-3">
                Contact
              </h3>
              <div className="space-y-2">
                {hotel.contactPhone && (
                  <a
                    href={`tel:${hotel.contactPhone}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth"
                  >
                    <Phone size={14} className="text-accent" />{" "}
                    {hotel.contactPhone}
                  </a>
                )}
                {hotel.contactEmail && (
                  <a
                    href={`mailto:${hotel.contactEmail}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth"
                  >
                    <Mail size={14} className="text-accent" />{" "}
                    {hotel.contactEmail}
                  </a>
                )}
                {hotel.address && (
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin size={14} className="text-accent mt-0.5 shrink-0" />{" "}
                    {hotel.address}
                  </div>
                )}
              </div>
            </div>

            {/* Times */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-hotel">
              <h3 className="font-semibold text-sm text-primary uppercase tracking-wider mb-3">
                Check-in / Check-out
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock size={14} className="text-accent" />
                  <span>
                    Check-in:{" "}
                    <strong className="text-primary">
                      {hotel.checkInTime || "2:00 PM"}
                    </strong>
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock size={14} className="text-accent" />
                  <span>
                    Check-out:{" "}
                    <strong className="text-primary">
                      {hotel.checkOutTime || "11:00 AM"}
                    </strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
