import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import RateTypes "../types/rate";
import RateLib "../lib/rate";

mixin (
  accessControlState : AccessControl.AccessControlState,
  rateCalendar : Map.Map<Common.RateCalendarId, RateTypes.RateCalendar>,
  rateState : { var nextRateCalendarId : Common.RateCalendarId },
) {
  public query func listRateCalendar(roomCategoryId : Common.RoomCategoryId) : async [RateTypes.RateCalendarPublic] {
    RateLib.listRateCalendar(rateCalendar, roomCategoryId)
  };

  public query func getRateCalendarEntry(id : Common.RateCalendarId) : async ?RateTypes.RateCalendarPublic {
    RateLib.getRateCalendar(rateCalendar, id)
  };

  public shared ({ caller }) func upsertRateCalendar(input : RateTypes.RateCalendarInput) : async Common.RateCalendarId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can upsert rate calendar entries");
    };
    RateLib.upsertRateCalendar(rateCalendar, rateState, input)
  };

  public shared ({ caller }) func deleteRateCalendar(id : Common.RateCalendarId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete rate calendar entries");
    };
    RateLib.deleteRateCalendar(rateCalendar, id)
  };
};
