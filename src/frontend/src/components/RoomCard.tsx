import type { RoomCategoryPublic } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { BedDouble, Users } from "lucide-react";

const STATIC_IMAGES = [
  "/assets/img-20260427-wa0018-019e1d62-3ad3-7532-a974-3fe9e5756029.jpg",
  "/assets/img-20260427-wa0021-019e1d62-3c30-746f-ab30-e74fadea386d.jpg",
  "/assets/img-20260427-wa0022-019e1d62-3c39-732c-bfc9-6c1b194e409f.jpg",
  "/assets/img-20260427-wa0024-019e1d62-3c6f-731f-8084-08d037ced055.jpg",
];

interface RoomCardProps {
  room: RoomCategoryPublic;
  hotelId?: string;
  index?: number;
  dataOcid?: string;
}

export function RoomCard({
  room,
  hotelId,
  index = 0,
  dataOcid,
}: RoomCardProps) {
  const pricePerNight = Number(room.basePricePerNight);
  const coverImage =
    room.photos.length > 0
      ? room.photos[0].getDirectURL()
      : STATIC_IMAGES[index % STATIC_IMAGES.length];

  return (
    <div
      className="group bg-card rounded-xl overflow-hidden shadow-hotel hover:shadow-elevated transition-smooth border border-border"
      data-ocid={dataOcid}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={coverImage}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-semibold text-base text-primary leading-tight">
            {room.name}
          </h3>
          <div className="text-right shrink-0">
            <div className="font-display text-lg font-bold text-accent">
              &#8377;{pricePerNight.toLocaleString()}
            </div>
            <div className="text-[10px] text-muted-foreground">per night</div>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <BedDouble size={12} />
            {room.bedConfiguration}
          </span>
          <span className="flex items-center gap-1">
            <Users size={12} />
            Up to {Number(room.maxOccupancy)} guests
          </span>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
          {room.description}
        </p>

        {room.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {room.amenities.slice(0, 3).map((amenity) => (
              <Badge
                key={amenity}
                variant="secondary"
                className="text-[10px] font-normal"
              >
                {amenity}
              </Badge>
            ))}
            {room.amenities.length > 3 && (
              <span className="text-[10px] text-muted-foreground self-center">
                +{room.amenities.length - 3}
              </span>
            )}
          </div>
        )}

        <Link
          to="/hotels/$id/rooms/$roomId"
          params={{
            id: hotelId ?? room.hotelId.toString(),
            roomId: room.id.toString(),
          }}
          data-ocid={`${dataOcid}.book_button`}
        >
          <Button
            size="sm"
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold transition-smooth"
          >
            Book This Room
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default RoomCard;
