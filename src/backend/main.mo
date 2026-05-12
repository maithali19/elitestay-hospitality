import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Common "types/common";
import HotelTypes "types/hotel";
import RoomTypes "types/room";
import BookingTypes "types/booking";
import CorporateTypes "types/corporate";
import BanquetTypes "types/banquet";
import RateTypes "types/rate";
import HotelApi "mixins/hotel-api";
import RoomApi "mixins/room-api";
import BookingApi "mixins/booking-api";
import CorporateApi "mixins/corporate-api";
import BanquetApi "mixins/banquet-api";
import RateApi "mixins/rate-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinObjectStorage();

  // Hotel state
  let hotels = Map.empty<Common.HotelId, HotelTypes.Hotel>();
  let hotelState = { var nextHotelId : Common.HotelId = 1 };
  include HotelApi(accessControlState, hotels, hotelState);

  // Room state
  let roomCategories = Map.empty<Common.RoomCategoryId, RoomTypes.RoomCategory>();
  let roomCategoryState = { var nextRoomCategoryId : Common.RoomCategoryId = 1 };
  let roomInventory = Map.empty<Common.RoomId, RoomTypes.RoomInventory>();
  let roomInventoryState = { var nextRoomId : Common.RoomId = 1 };
  include RoomApi(accessControlState, roomCategories, roomCategoryState, roomInventory, roomInventoryState);

  // Payment config state (Razorpay keys)
  let paymentConfig = { var razorpayKeyId : Text = ""; var razorpayKeySecret : Text = "" };

  // Booking state
  let bookings = Map.empty<Common.BookingId, BookingTypes.Booking>();
  let bookingState = { var nextBookingId : Common.BookingId = 1 };
  include BookingApi(accessControlState, bookings, bookingState, paymentConfig);

  // Corporate package state
  let corporatePackages = Map.empty<Common.CorporatePackageId, CorporateTypes.CorporatePackage>();
  let corporateState = { var nextCorporatePackageId : Common.CorporatePackageId = 1 };
  include CorporateApi(accessControlState, corporatePackages, corporateState);

  // Banquet state
  let banquetHalls = Map.empty<Common.BanquetHallId, BanquetTypes.BanquetHall>();
  let banquetHallState = { var nextBanquetHallId : Common.BanquetHallId = 1 };
  let banquetInquiries = Map.empty<Common.BanquetInquiryId, BanquetTypes.BanquetInquiry>();
  let banquetInquiryState = { var nextBanquetInquiryId : Common.BanquetInquiryId = 1 };
  include BanquetApi(accessControlState, banquetHalls, banquetHallState, banquetInquiries, banquetInquiryState);

  // Rate calendar state
  let rateCalendar = Map.empty<Common.RateCalendarId, RateTypes.RateCalendar>();
  let rateState = { var nextRateCalendarId : Common.RateCalendarId = 1 };
  include RateApi(accessControlState, rateCalendar, rateState);
};
