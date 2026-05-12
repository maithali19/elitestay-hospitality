import { createActor } from "@/backend";
import type {
  BanquetInquiryInput,
  BanquetInquiryPublic,
  BookingId,
  BookingInput,
  BookingPublic,
  HotelId,
  PaymentVerificationInput,
} from "@/backend";
import { BookingStatus } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useBookings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BookingPublic[]>({
    queryKey: ["bookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBookingsByHotel(hotelId: HotelId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BookingPublic[]>({
    queryKey: ["bookings", "hotel", hotelId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBookingsByHotel(hotelId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBooking(id: BookingId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BookingPublic | null>({
    queryKey: ["booking", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getBooking(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateBooking() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<BookingId, Error, BookingInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createBooking(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

export function useInitiatePayment() {
  const { actor } = useActor(createActor);
  return useMutation<string, Error, BookingId>({
    mutationFn: async (bookingId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.initiateRazorpayPayment(bookingId);
    },
  });
}

export function useVerifyPayment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, PaymentVerificationInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.verifyRazorpayPayment(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

export function useCancelBooking() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, BookingId>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.cancelBooking(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

export function useBanquetInquiries(hotelId: HotelId | null = null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BanquetInquiryPublic[]>({
    queryKey: ["banquetInquiries", hotelId?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBanquetInquiries(hotelId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitBanquetInquiry() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<bigint, Error, BanquetInquiryInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitBanquetInquiry(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banquetInquiries"] });
    },
  });
}

export { BookingStatus };
