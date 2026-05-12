import Common "common";

module {
  public type Booking = {
    id : Common.BookingId;
    hotelId : Common.HotelId;
    roomId : Common.RoomId;
    guestName : Text;
    guestEmail : Text;
    guestPhone : Text;
    checkIn : Text;
    checkOut : Text;
    guestCount : Nat;
    specialRequests : Text;
    totalAmount : Nat;
    var paymentStatus : Common.PaymentStatus;
    var bookingStatus : Common.BookingStatus;
    var razorpayOrderId : Text;
    var razorpayPaymentId : Text;
    createdAt : Common.Timestamp;
  };

  public type BookingInput = {
    hotelId : Common.HotelId;
    roomId : Common.RoomId;
    guestName : Text;
    guestEmail : Text;
    guestPhone : Text;
    checkIn : Text;
    checkOut : Text;
    guestCount : Nat;
    specialRequests : Text;
    totalAmount : Nat;
  };

  public type BookingPublic = {
    id : Common.BookingId;
    hotelId : Common.HotelId;
    roomId : Common.RoomId;
    guestName : Text;
    guestEmail : Text;
    guestPhone : Text;
    checkIn : Text;
    checkOut : Text;
    guestCount : Nat;
    specialRequests : Text;
    totalAmount : Nat;
    paymentStatus : Common.PaymentStatus;
    bookingStatus : Common.BookingStatus;
    razorpayOrderId : Text;
    razorpayPaymentId : Text;
    createdAt : Common.Timestamp;
  };

  public type RazorpayOrderResult = {
    orderId : Text;
    amount : Nat;
    currency : Text;
    receipt : Text;
  };

  public type PaymentVerificationInput = {
    bookingId : Common.BookingId;
    razorpayOrderId : Text;
    razorpayPaymentId : Text;
    razorpaySignature : Text;
  };
};
