import Common "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type BanquetHall = {
    id : Common.BanquetHallId;
    hotelId : Common.HotelId;
    var name : Text;
    var capacity : Nat;
    var description : Text;
    var basePricing : Nat;
    var amenities : [Text];
    var photos : [Storage.ExternalBlob];
    var status : Common.HotelStatus;
  };

  public type BanquetHallInput = {
    hotelId : Common.HotelId;
    name : Text;
    capacity : Nat;
    description : Text;
    basePricing : Nat;
    amenities : [Text];
    photos : [Storage.ExternalBlob];
    status : Common.HotelStatus;
  };

  public type BanquetHallPublic = {
    id : Common.BanquetHallId;
    hotelId : Common.HotelId;
    name : Text;
    capacity : Nat;
    description : Text;
    basePricing : Nat;
    amenities : [Text];
    photos : [Storage.ExternalBlob];
    status : Common.HotelStatus;
  };

  public type BanquetInquiry = {
    id : Common.BanquetInquiryId;
    banquetHallId : Common.BanquetHallId;
    hotelId : Common.HotelId;
    guestName : Text;
    guestEmail : Text;
    guestPhone : Text;
    eventDate : Text;
    guestCount : Nat;
    eventType : Text;
    message : Text;
    var status : Common.InquiryStatus;
    var adminNotes : Text;
    createdAt : Common.Timestamp;
  };

  public type BanquetInquiryInput = {
    banquetHallId : Common.BanquetHallId;
    hotelId : Common.HotelId;
    guestName : Text;
    guestEmail : Text;
    guestPhone : Text;
    eventDate : Text;
    guestCount : Nat;
    eventType : Text;
    message : Text;
  };

  public type BanquetInquiryPublic = {
    id : Common.BanquetInquiryId;
    banquetHallId : Common.BanquetHallId;
    hotelId : Common.HotelId;
    guestName : Text;
    guestEmail : Text;
    guestPhone : Text;
    eventDate : Text;
    guestCount : Nat;
    eventType : Text;
    message : Text;
    status : Common.InquiryStatus;
    adminNotes : Text;
    createdAt : Common.Timestamp;
  };
};
