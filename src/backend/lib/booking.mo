import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Common "../types/common";
import BookingTypes "../types/booking";

module {
  public func listBookings(
    bookings : Map.Map<Common.BookingId, BookingTypes.Booking>
  ) : [BookingTypes.BookingPublic] {
    bookings.entries().map(func((_, b) : (Common.BookingId, BookingTypes.Booking)) : BookingTypes.BookingPublic { toPublic(b) }).toArray()
  };

  public func getBooking(
    bookings : Map.Map<Common.BookingId, BookingTypes.Booking>,
    id : Common.BookingId
  ) : ?BookingTypes.BookingPublic {
    switch (bookings.get(id)) {
      case (?b) ?toPublic(b);
      case null null;
    }
  };

  public func listBookingsByHotel(
    bookings : Map.Map<Common.BookingId, BookingTypes.Booking>,
    hotelId : Common.HotelId
  ) : [BookingTypes.BookingPublic] {
    let all = bookings.entries().map(func((_, b) : (Common.BookingId, BookingTypes.Booking)) : BookingTypes.BookingPublic { toPublic(b) });
    all.filter(func(b : BookingTypes.BookingPublic) : Bool { b.hotelId == hotelId }).toArray()
  };

  public func createBooking(
    bookings : Map.Map<Common.BookingId, BookingTypes.Booking>,
    state : { var nextBookingId : Common.BookingId },
    input : BookingTypes.BookingInput
  ) : Common.BookingId {
    let id = state.nextBookingId;
    let booking : BookingTypes.Booking = {
      id;
      hotelId = input.hotelId;
      roomId = input.roomId;
      guestName = input.guestName;
      guestEmail = input.guestEmail;
      guestPhone = input.guestPhone;
      checkIn = input.checkIn;
      checkOut = input.checkOut;
      guestCount = input.guestCount;
      specialRequests = input.specialRequests;
      totalAmount = input.totalAmount;
      var paymentStatus = #Pending;
      var bookingStatus = #PendingPayment;
      var razorpayOrderId = "";
      var razorpayPaymentId = "";
      createdAt = Time.now();
    };
    bookings.add(id, booking);
    state.nextBookingId += 1;
    id
  };

  public func updateBookingStatus(
    bookings : Map.Map<Common.BookingId, BookingTypes.Booking>,
    id : Common.BookingId,
    bookingStatus : Common.BookingStatus
  ) : Bool {
    switch (bookings.get(id)) {
      case (?booking) {
        booking.bookingStatus := bookingStatus;
        true
      };
      case null false;
    }
  };

  public func updatePaymentStatus(
    bookings : Map.Map<Common.BookingId, BookingTypes.Booking>,
    id : Common.BookingId,
    paymentStatus : Common.PaymentStatus,
    razorpayOrderId : Text,
    razorpayPaymentId : Text
  ) : Bool {
    switch (bookings.get(id)) {
      case (?booking) {
        booking.paymentStatus := paymentStatus;
        booking.razorpayOrderId := razorpayOrderId;
        booking.razorpayPaymentId := razorpayPaymentId;
        if (paymentStatus == #Paid) {
          booking.bookingStatus := #Confirmed;
        };
        true
      };
      case null false;
    }
  };

  public func cancelBooking(
    bookings : Map.Map<Common.BookingId, BookingTypes.Booking>,
    id : Common.BookingId
  ) : Bool {
    switch (bookings.get(id)) {
      case (?booking) {
        booking.bookingStatus := #Cancelled;
        true
      };
      case null false;
    }
  };

  public func toPublic(booking : BookingTypes.Booking) : BookingTypes.BookingPublic {
    {
      id = booking.id;
      hotelId = booking.hotelId;
      roomId = booking.roomId;
      guestName = booking.guestName;
      guestEmail = booking.guestEmail;
      guestPhone = booking.guestPhone;
      checkIn = booking.checkIn;
      checkOut = booking.checkOut;
      guestCount = booking.guestCount;
      specialRequests = booking.specialRequests;
      totalAmount = booking.totalAmount;
      paymentStatus = booking.paymentStatus;
      bookingStatus = booking.bookingStatus;
      razorpayOrderId = booking.razorpayOrderId;
      razorpayPaymentId = booking.razorpayPaymentId;
      createdAt = booking.createdAt;
    }
  };
};
