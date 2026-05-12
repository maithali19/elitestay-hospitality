import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useHotels } from "@/hooks/useHotels";
import type { SearchParams } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { Calendar, Hotel, Search, Users } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
  compact?: boolean;
  initialValues?: Partial<SearchParams>;
  onSearch?: (params: SearchParams) => void;
}

export function SearchBar({
  compact = false,
  initialValues,
  onSearch,
}: SearchBarProps) {
  const navigate = useNavigate();
  const { data: hotels = [] } = useHotels();

  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const [params, setParams] = useState<SearchParams>({
    checkIn: initialValues?.checkIn ?? today,
    checkOut: initialValues?.checkOut ?? tomorrow,
    guests: initialValues?.guests ?? 1,
    hotelId: initialValues?.hotelId ?? "",
  });

  const handleSearch = () => {
    if (onSearch) {
      onSearch(params);
    } else {
      navigate({
        to: "/booking",
        search: { hotelId: params.hotelId, roomId: "" },
      });
    }
  };

  if (compact) {
    return (
      <div className="flex items-center gap-2 bg-card rounded-full border border-border shadow-hotel px-4 py-2">
        <Search size={16} className="text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          {params.checkIn} &middot; {params.checkOut} &middot; {params.guests}{" "}
          guest{params.guests > 1 ? "s" : ""}
        </span>
        <Button
          type="button"
          size="sm"
          onClick={handleSearch}
          className="ml-2 bg-accent hover:bg-accent/90 text-accent-foreground text-xs rounded-full"
          data-ocid="searchbar.search_button"
        >
          Search
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card/95 backdrop-blur rounded-2xl shadow-elevated border border-border p-4 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4">
        {/* Check-in */}
        <div className="space-y-1">
          <label
            htmlFor="searchbar-checkin"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wider"
          >
            <Calendar size={12} />
            Check-in
          </label>
          <Input
            id="searchbar-checkin"
            type="date"
            value={params.checkIn}
            min={today}
            onChange={(e) => setParams({ ...params, checkIn: e.target.value })}
            className="border-input bg-background text-sm"
            data-ocid="searchbar.checkin_input"
          />
        </div>

        {/* Check-out */}
        <div className="space-y-1">
          <label
            htmlFor="searchbar-checkout"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wider"
          >
            <Calendar size={12} />
            Check-out
          </label>
          <Input
            id="searchbar-checkout"
            type="date"
            value={params.checkOut}
            min={params.checkIn}
            onChange={(e) => setParams({ ...params, checkOut: e.target.value })}
            className="border-input bg-background text-sm"
            data-ocid="searchbar.checkout_input"
          />
        </div>

        {/* Guests */}
        <div className="space-y-1">
          <label
            htmlFor="searchbar-guests"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wider"
          >
            <Users size={12} />
            Guests
          </label>
          <div className="relative">
            <Users
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <select
              id="searchbar-guests"
              value={params.guests}
              onChange={(e) =>
                setParams({ ...params, guests: Number(e.target.value) })
              }
              className="w-full pl-9 pr-3 py-2 text-sm border border-input rounded-md bg-background appearance-none focus:outline-none focus:ring-1 focus:ring-ring"
              data-ocid="searchbar.guests_select"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} guest{n > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Hotel */}
        <div className="space-y-1">
          <label
            htmlFor="searchbar-hotel"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wider"
          >
            <Hotel size={12} />
            Hotel
          </label>
          <div className="relative">
            <Hotel
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <select
              id="searchbar-hotel"
              value={params.hotelId}
              onChange={(e) =>
                setParams({ ...params, hotelId: e.target.value })
              }
              className="w-full pl-9 pr-3 py-2 text-sm border border-input rounded-md bg-background appearance-none focus:outline-none focus:ring-1 focus:ring-ring"
              data-ocid="searchbar.hotel_select"
            >
              <option value="">Any Hotel</option>
              {hotels.map((hotel) => (
                <option key={hotel.id.toString()} value={hotel.id.toString()}>
                  {hotel.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <Button
          type="button"
          onClick={handleSearch}
          className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-2.5 rounded-lg transition-smooth"
          data-ocid="searchbar.availability_button"
        >
          <Search size={16} className="mr-2" />
          Search Availability
        </Button>
      </div>
    </div>
  );
}

export default SearchBar;
