import { F as useActor, K as useQuery, N as createActor, j as jsxRuntimeExports, f as cn } from "./index-CVZ7Aavn.js";
function useHotels() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["hotels"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listHotels();
    },
    enabled: !!actor && !isFetching
  });
}
function useHotel(id) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["hotel", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getHotel(id);
    },
    enabled: !!actor && !isFetching && id !== null
  });
}
function useRoomCategories(hotelId = null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["roomCategories", (hotelId == null ? void 0 : hotelId.toString()) ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listRoomCategories(hotelId);
    },
    enabled: !!actor && !isFetching
  });
}
function useRoomInventory(hotelId = null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["roomInventory", (hotelId == null ? void 0 : hotelId.toString()) ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listRoomInventory(hotelId);
    },
    enabled: !!actor && !isFetching
  });
}
function useBanquetHalls(hotelId = null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["banquetHalls", (hotelId == null ? void 0 : hotelId.toString()) ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBanquetHalls(hotelId);
    },
    enabled: !!actor && !isFetching
  });
}
function useCorporatePackages(hotelId = null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["corporatePackages", (hotelId == null ? void 0 : hotelId.toString()) ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCorporatePackages(hotelId);
    },
    enabled: !!actor && !isFetching
  });
}
function useRoomCategory(id) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["roomCategory", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getRoomCategory(id);
    },
    enabled: !!actor && !isFetching && id !== null
  });
}
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
export {
  Skeleton as S,
  useHotel as a,
  useRoomCategories as b,
  useRoomCategory as c,
  useCorporatePackages as d,
  useBanquetHalls as e,
  useRoomInventory as f,
  useHotels as u
};
