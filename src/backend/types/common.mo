import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type HotelId = Nat;
  public type RoomCategoryId = Nat;
  public type RoomId = Nat;
  public type BookingId = Nat;
  public type CorporatePackageId = Nat;
  public type BanquetHallId = Nat;
  public type BanquetInquiryId = Nat;
  public type RateCalendarId = Nat;
  public type Timestamp = Int;

  public type HotelStatus = { #Active; #Inactive };
  public type RoomStatus = { #Active; #Maintenance; #Blocked };
  public type PaymentStatus = { #Pending; #Paid; #Failed; #Refunded };
  public type BookingStatus = { #Confirmed; #PendingPayment; #CheckedIn; #CheckedOut; #Cancelled };
  public type InquiryStatus = { #New; #InReview; #Responded; #Booked };

  public type Photo = Storage.ExternalBlob;
};
