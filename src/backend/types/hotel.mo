import Common "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type Hotel = {
    id : Common.HotelId;
    var name : Text;
    var description : Text;
    var address : Text;
    var location : Text;
    var contactPhone : Text;
    var contactEmail : Text;
    var checkInTime : Text;
    var checkOutTime : Text;
    var cancellationPolicy : Text;
    var amenities : [Text];
    var photos : [Storage.ExternalBlob];
    var status : Common.HotelStatus;
  };

  public type HotelInput = {
    name : Text;
    description : Text;
    address : Text;
    location : Text;
    contactPhone : Text;
    contactEmail : Text;
    checkInTime : Text;
    checkOutTime : Text;
    cancellationPolicy : Text;
    amenities : [Text];
    photos : [Storage.ExternalBlob];
    status : Common.HotelStatus;
  };

  public type HotelPublic = {
    id : Common.HotelId;
    name : Text;
    description : Text;
    address : Text;
    location : Text;
    contactPhone : Text;
    contactEmail : Text;
    checkInTime : Text;
    checkOutTime : Text;
    cancellationPolicy : Text;
    amenities : [Text];
    photos : [Storage.ExternalBlob];
    status : Common.HotelStatus;
  };
};
