import type { HotelPublic } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Car, Coffee, MapPin, Star, Wifi } from "lucide-react";

const AMENITY_ICONS: Record<string, React.ReactNode> = {
  WiFi: <Wifi size={12} />,
  Breakfast: <Coffee size={12} />,
  Parking: <Car size={12} />,
};

const STATIC_IMAGES = [
  "/assets/img-20260427-wa0013-019e1d62-3a73-7347-bd90-9816bf87eba0.jpg",
  "/assets/img-20260427-wa0017-019e1d62-3acb-71fc-b678-ff016cfd694c.jpg",
  "/assets/img-20260427-wa0015-019e1d62-3ade-738b-a63b-13f315a44e6a.jpg",
];

interface HotelCardProps {
  hotel: HotelPublic;
  index?: number;
  dataOcid?: string;
}

export function HotelCard({ hotel, index = 0, dataOcid }: HotelCardProps) {
  const coverImage =
    hotel.photos.length > 0
      ? hotel.photos[0].getDirectURL()
      : STATIC_IMAGES[index % STATIC_IMAGES.length];

  return (
    <div
      className="group bg-card rounded-xl overflow-hidden shadow-hotel hover:shadow-elevated transition-smooth border border-border"
      data-ocid={dataOcid}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={coverImage}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute top-3 left-3">
          <Badge className="bg-accent text-accent-foreground text-[10px] font-semibold tracking-wider uppercase">
            {hotel.status}
          </Badge>
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/50 text-white rounded-full px-2 py-0.5">
          <Star size={10} fill="currentColor" className="text-yellow-400" />
          <span className="text-[11px] font-semibold">4.8</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-semibold text-lg text-primary leading-tight mb-1 truncate">
          {hotel.name}
        </h3>
        <div className="flex items-start gap-1.5 mb-3">
          <MapPin size={13} className="text-accent mt-0.5 shrink-0" />
          <span className="text-xs text-muted-foreground line-clamp-1">
            {hotel.location}, Nagpur
          </span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
          {hotel.description}
        </p>

        {/* Amenities */}
        {hotel.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {hotel.amenities.slice(0, 4).map((amenity) => (
              <span
                key={amenity}
                className="inline-flex items-center gap-1 text-[11px] bg-secondary/60 text-secondary-foreground px-2 py-0.5 rounded-full"
              >
                {AMENITY_ICONS[amenity] ?? null}
                {amenity}
              </span>
            ))}
            {hotel.amenities.length > 4 && (
              <span className="text-[11px] text-muted-foreground">
                +{hotel.amenities.length - 4} more
              </span>
            )}
          </div>
        )}

        <div className="flex items-center gap-2">
          <Link
            to="/hotels/$id"
            params={{ id: hotel.id.toString() }}
            className="flex-1"
            data-ocid={`${dataOcid}.view_button`}
          >
            <Button
              variant="outline"
              size="sm"
              className="w-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
            >
              View Details
            </Button>
          </Link>
          <Link
            to="/booking"
            search={{ hotelId: hotel.id.toString(), roomId: "" }}
            data-ocid={`${dataOcid}.book_button`}
          >
            <Button
              size="sm"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold transition-smooth"
            >
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;
