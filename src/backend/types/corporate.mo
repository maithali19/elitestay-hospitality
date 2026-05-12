import Common "common";

module {
  public type CorporatePackage = {
    id : Common.CorporatePackageId;
    hotelId : Common.HotelId;
    var name : Text;
    var description : Text;
    var ratePerRoomPerNight : Nat;
    var minStay : Nat;
    var groupDiscountTiers : Text;
    var includedServices : [Text];
  };

  public type CorporatePackageInput = {
    hotelId : Common.HotelId;
    name : Text;
    description : Text;
    ratePerRoomPerNight : Nat;
    minStay : Nat;
    groupDiscountTiers : Text;
    includedServices : [Text];
  };

  public type CorporatePackagePublic = {
    id : Common.CorporatePackageId;
    hotelId : Common.HotelId;
    name : Text;
    description : Text;
    ratePerRoomPerNight : Nat;
    minStay : Nat;
    groupDiscountTiers : Text;
    includedServices : [Text];
  };
};
