import Common "common";

module {
  public type RateCalendar = {
    id : Common.RateCalendarId;
    roomCategoryId : Common.RoomCategoryId;
    var date : Text;
    var priceOverride : Nat;
    var minStay : Nat;
    var available : Bool;
  };

  public type RateCalendarInput = {
    roomCategoryId : Common.RoomCategoryId;
    date : Text;
    priceOverride : Nat;
    minStay : Nat;
    available : Bool;
  };

  public type RateCalendarPublic = {
    id : Common.RateCalendarId;
    roomCategoryId : Common.RoomCategoryId;
    date : Text;
    priceOverride : Nat;
    minStay : Nat;
    available : Bool;
  };
};
