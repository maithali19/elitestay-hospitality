import { createActor } from "@/backend";
import type {
  BanquetHallId,
  BanquetHallInput,
  BanquetInquiryId,
  BookingId,
  CorporatePackageId,
  CorporatePackageInput,
  HotelId,
  HotelInput,
  InquiryStatus,
  RateCalendarInput,
  RoomCategoryId,
  RoomCategoryInput,
  RoomId,
  RoomInventoryInput,
} from "@/backend";
import { BookingStatus, UserRole } from "@/backend";
import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useIsAdmin() {
  const { actor, isFetching } = useActor(createActor);
  const { isAuthenticated } = useInternetIdentity();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
  });
}

export function useCallerRole() {
  const { actor, isFetching } = useActor(createActor);
  const { isAuthenticated } = useInternetIdentity();
  return useQuery<UserRole>({
    queryKey: ["callerRole"],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
  });
}

export function useCreateHotel() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<HotelId, Error, HotelInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createHotel(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hotels"] });
    },
  });
}

export function useUpdateHotel() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, { id: HotelId; input: HotelInput }>({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateHotel(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hotels"] });
    },
  });
}

export function useDeleteHotel() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, HotelId>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteHotel(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hotels"] });
    },
  });
}

export function useCreateRoomCategory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<RoomCategoryId, Error, RoomCategoryInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createRoomCategory(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roomCategories"] });
    },
  });
}

export function useUpdateRoomCategory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<
    boolean,
    Error,
    { id: RoomCategoryId; input: RoomCategoryInput }
  >({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateRoomCategory(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roomCategories"] });
    },
  });
}

export function useCreateRoomInventory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<RoomId, Error, RoomInventoryInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createRoomInventory(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roomInventory"] });
    },
  });
}

export function useUpdateRoomInventory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, { id: RoomId; input: RoomInventoryInput }>(
    {
      mutationFn: async ({ id, input }) => {
        if (!actor) throw new Error("Actor not available");
        return actor.updateRoomInventory(id, input);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["roomInventory"] });
      },
    },
  );
}

export function useCreateBanquetHall() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<BanquetHallId, Error, BanquetHallInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createBanquetHall(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banquetHalls"] });
    },
  });
}

export function useCreateCorporatePackage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<CorporatePackageId, Error, CorporatePackageInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createCorporatePackage(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["corporatePackages"] });
    },
  });
}

export function useUpdateBookingStatus() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, { id: BookingId; status: BookingStatus }>({
    mutationFn: async ({ id, status }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateBookingStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

export function useUpdateBanquetHall() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<
    boolean,
    Error,
    { id: BanquetHallId; input: BanquetHallInput }
  >({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateBanquetHall(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banquetHalls"] });
    },
  });
}

export function useDeleteBanquetHall() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, BanquetHallId>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteBanquetHall(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banquetHalls"] });
    },
  });
}

export function useUpdateCorporatePackage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<
    boolean,
    Error,
    { id: CorporatePackageId; input: CorporatePackageInput }
  >({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCorporatePackage(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["corporatePackages"] });
    },
  });
}

export function useDeleteCorporatePackage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, CorporatePackageId>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteCorporatePackage(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["corporatePackages"] });
    },
  });
}

export function useDeleteRoomCategory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, RoomCategoryId>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteRoomCategory(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roomCategories"] });
    },
  });
}

export function useDeleteRoomInventory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, RoomId>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteRoomInventory(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roomInventory"] });
    },
  });
}

export function useUpdateInquiryStatus() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<
    boolean,
    Error,
    { id: BanquetInquiryId; status: InquiryStatus; notes: string }
  >({
    mutationFn: async ({ id, status, notes }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateInquiryStatus(id, status, notes);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banquetInquiries"] });
    },
  });
}

export function useUpsertRateCalendar() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<bigint, Error, RateCalendarInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.upsertRateCalendar(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rateCalendar"] });
    },
  });
}

export { BookingStatus, UserRole };
