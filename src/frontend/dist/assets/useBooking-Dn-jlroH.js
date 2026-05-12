import { F as useActor, G as useQueryClient, J as useMutation, K as useQuery, N as createActor } from "./index-CVZ7Aavn.js";
function useBookings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["bookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBookings();
    },
    enabled: !!actor && !isFetching
  });
}
function useBooking(id) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["booking", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getBooking(id);
    },
    enabled: !!actor && !isFetching && id !== null
  });
}
function useCreateBooking() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createBooking(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    }
  });
}
function useInitiatePayment() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (bookingId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.initiateRazorpayPayment(bookingId);
    }
  });
}
function useVerifyPayment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.verifyRazorpayPayment(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    }
  });
}
function useBanquetInquiries(hotelId = null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["banquetInquiries", (hotelId == null ? void 0 : hotelId.toString()) ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBanquetInquiries(hotelId);
    },
    enabled: !!actor && !isFetching
  });
}
function useSubmitBanquetInquiry() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitBanquetInquiry(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banquetInquiries"] });
    }
  });
}
export {
  useInitiatePayment as a,
  useVerifyPayment as b,
  useBooking as c,
  useSubmitBanquetInquiry as d,
  useBookings as e,
  useBanquetInquiries as f,
  useCreateBooking as u
};
