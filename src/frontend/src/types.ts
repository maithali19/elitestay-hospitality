// Mirror of backend types for frontend use
export type {
  HotelPublic,
  RoomCategoryPublic,
  RoomInventoryPublic,
  BookingPublic,
  BanquetHallPublic,
  CorporatePackagePublic,
  BanquetInquiryPublic,
  RateCalendarPublic,
  HotelInput,
  RoomCategoryInput,
  RoomInventoryInput,
  BookingInput,
  BanquetHallInput,
  CorporatePackageInput,
  BanquetInquiryInput,
  RateCalendarInput,
  PaymentVerificationInput,
  HotelId,
  RoomCategoryId,
  RoomId,
  BookingId,
  BanquetHallId,
  CorporatePackageId,
  BanquetInquiryId,
  RateCalendarId,
  Timestamp,
  ExternalBlob,
} from "@/backend";
export {
  BookingStatus,
  HotelStatus,
  InquiryStatus,
  PaymentStatus,
  RoomStatus,
  UserRole,
} from "@/backend";

export interface HotelWithRooms {
  hotel: import("@/backend").HotelPublic;
  rooms: import("@/backend").RoomCategoryPublic[];
}

export interface BookingFormData {
  hotelId: bigint;
  roomCategoryId: bigint;
  roomId: bigint;
  checkIn: string;
  checkOut: string;
  guestCount: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests: string;
}

export interface SearchParams {
  checkIn: string;
  checkOut: string;
  guests: number;
  hotelId: string;
}
