import Common "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type RoomCategory = {
    id : Common.RoomCategoryId;
    hotelId : Common.HotelId;
    var name : Text;
    var description : Text;
    var bedConfiguration : Text;
    var amenities : [Text];
    var basePricePerNight : Nat;
    var maxOccupancy : Nat;
    var photos : [Storage.ExternalBlob];
  };

  public type RoomCategoryInput = {
    hotelId : Common.HotelId;
    name : Text;
    description : Text;
    bedConfiguration : Text;
    amenities : [Text];
    basePricePerNight : Nat;
    maxOccupancy : Nat;
    photos : [Storage.ExternalBlob];
  };

  public type RoomCategoryPublic = {
    id : Common.RoomCategoryId;
    hotelId : Common.HotelId;
    name : Text;
    description : Text;
    bedConfiguration : Text;
    amenities : [Text];
    basePricePerNight : Nat;
    maxOccupancy : Nat;
    photos : [Storage.ExternalBlob];
  };

  public type RoomInventory = {
    id : Common.RoomId;
    hotelId : Common.HotelId;
    roomCategoryId : Common.RoomCategoryId;
    var roomNumber : Text;
    var status : Common.RoomStatus;
  };

  public type RoomInventoryInput = {
    hotelId : Common.HotelId;
    roomCategoryId : Common.RoomCategoryId;
    roomNumber : Text;
    status : Common.RoomStatus;
  };

  public type RoomInventoryPublic = {
    id : Common.RoomId;
    hotelId : Common.HotelId;
    roomCategoryId : Common.RoomCategoryId;
    roomNumber : Text;
    status : Common.RoomStatus;
  };
};
