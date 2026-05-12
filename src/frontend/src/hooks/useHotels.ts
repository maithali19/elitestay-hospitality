import { createActor } from "@/backend";
import type {
  BanquetHallPublic,
  CorporatePackagePublic,
  HotelId,
  HotelPublic,
  RoomCategoryId,
  RoomCategoryPublic,
  RoomInventoryPublic,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export function useHotels() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<HotelPublic[]>({
    queryKey: ["hotels"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listHotels();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useHotel(id: HotelId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<HotelPublic | null>({
    queryKey: ["hotel", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getHotel(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useRoomCategories(hotelId: HotelId | null = null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<RoomCategoryPublic[]>({
    queryKey: ["roomCategories", hotelId?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listRoomCategories(hotelId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRoomInventory(hotelId: HotelId | null = null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<RoomInventoryPublic[]>({
    queryKey: ["roomInventory", hotelId?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listRoomInventory(hotelId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBanquetHalls(hotelId: HotelId | null = null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BanquetHallPublic[]>({
    queryKey: ["banquetHalls", hotelId?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBanquetHalls(hotelId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCorporatePackages(hotelId: HotelId | null = null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CorporatePackagePublic[]>({
    queryKey: ["corporatePackages", hotelId?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCorporatePackages(hotelId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRoomCategory(id: RoomCategoryId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<RoomCategoryPublic | null>({
    queryKey: ["roomCategory", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getRoomCategory(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}
