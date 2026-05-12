import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Common "../types/common";
import BookingTypes "../types/booking";
import BookingLib "../lib/booking";
import PaymentLib "../lib/payment";

mixin (
  accessControlState : AccessControl.AccessControlState,
  bookings : Map.Map<Common.BookingId, BookingTypes.Booking>,
  bookingState : { var nextBookingId : Common.BookingId },
  paymentConfig : { var razorpayKeyId : Text; var razorpayKeySecret : Text },
) {
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input)
  };

  public query func listBookings() : async [BookingTypes.BookingPublic] {
    BookingLib.listBookings(bookings)
  };

  public query func getBooking(id : Common.BookingId) : async ?BookingTypes.BookingPublic {
    BookingLib.getBooking(bookings, id)
  };

  public query func listBookingsByHotel(hotelId : Common.HotelId) : async [BookingTypes.BookingPublic] {
    BookingLib.listBookingsByHotel(bookings, hotelId)
  };

  public shared func createBooking(input : BookingTypes.BookingInput) : async Common.BookingId {
    BookingLib.createBooking(bookings, bookingState, input)
  };

  public shared func initiateRazorpayPayment(bookingId : Common.BookingId) : async Text {
    let booking = switch (bookings.get(bookingId)) {
      case (?b) b;
      case null Runtime.trap("Booking not found");
    };
    let receipt = "booking-" # debug_show(bookingId);
    // Amount in paise (multiply rupees by 100)
    let amountInPaise = booking.totalAmount * 100;
    let orderJson = await PaymentLib.createRazorpayOrder(
      paymentConfig.razorpayKeyId,
      paymentConfig.razorpayKeySecret,
      amountInPaise,
      "INR",
      receipt,
      transform
    );
    orderJson
  };

  public shared func verifyRazorpayPayment(input : BookingTypes.PaymentVerificationInput) : async Bool {
    let verified = PaymentLib.verifyPaymentSignature(paymentConfig.razorpayKeySecret, input);
    if (verified) {
      ignore BookingLib.updatePaymentStatus(
        bookings,
        input.bookingId,
        #Paid,
        input.razorpayOrderId,
        input.razorpayPaymentId
      );
    };
    verified
  };

  public shared ({ caller }) func updateBookingStatus(id : Common.BookingId, status : Common.BookingStatus) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update booking status");
    };
    BookingLib.updateBookingStatus(bookings, id, status)
  };

  public shared ({ caller }) func cancelBooking(id : Common.BookingId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can cancel bookings");
    };
    BookingLib.cancelBooking(bookings, id)
  };

  public shared ({ caller }) func setRazorpayKeys(keyId : Text, keySecret : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can set Razorpay keys");
    };
    paymentConfig.razorpayKeyId := keyId;
    paymentConfig.razorpayKeySecret := keySecret;
  };
};
