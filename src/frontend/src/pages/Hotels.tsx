import { HotelCard } from "@/components/HotelCard";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useHotels } from "@/hooks/useHotels";
import { Search } from "lucide-react";
import { useState } from "react";

export default function Hotels() {
  const { data: hotels = [], isLoading } = useHotels();
  const [query, setQuery] = useState("");

  const filtered = hotels.filter(
    (h) =>
      h.name.toLowerCase().includes(query.toLowerCase()) ||
      h.location.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="bg-background min-h-screen">
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-accent">
            Our Properties
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mt-2 mb-2">
            Explore Our Hotels
          </h1>
          <p className="text-muted-foreground max-w-lg">
            Three premium hotels across Nagpur — each in a strategic location,
            each delivering the EliteStay promise.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {/* Search */}
        <div
          className="relative max-w-sm mb-8"
          data-ocid="hotels.search_section"
        >
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <Input
            placeholder="Search by name or location…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
            data-ocid="hotels.search_input"
          />
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {["a", "b", "c"].map((k) => (
              <Skeleton key={k} className="h-80 rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24" data-ocid="hotels.empty_state">
            <div className="text-4xl mb-3">🏨</div>
            <h3 className="font-display text-xl font-semibold text-primary mb-2">
              No hotels found
            </h3>
            <p className="text-muted-foreground text-sm">
              Try a different search term.
            </p>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="hotels.list"
          >
            {filtered.map((hotel, i) => (
              <HotelCard
                key={hotel.id.toString()}
                hotel={hotel}
                index={i}
                dataOcid={`hotels.hotel_card.${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
