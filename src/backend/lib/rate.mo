import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Common "../types/common";
import RateTypes "../types/rate";

module {
  public func listRateCalendar(
    rates : Map.Map<Common.RateCalendarId, RateTypes.RateCalendar>,
    roomCategoryId : Common.RoomCategoryId
  ) : [RateTypes.RateCalendarPublic] {
    let all = rates.entries().map(func((_, r) : (Common.RateCalendarId, RateTypes.RateCalendar)) : RateTypes.RateCalendarPublic { toPublic(r) });
    all.filter(func(r : RateTypes.RateCalendarPublic) : Bool { r.roomCategoryId == roomCategoryId }).toArray()
  };

  public func getRateCalendar(
    rates : Map.Map<Common.RateCalendarId, RateTypes.RateCalendar>,
    id : Common.RateCalendarId
  ) : ?RateTypes.RateCalendarPublic {
    switch (rates.get(id)) {
      case (?r) ?toPublic(r);
      case null null;
    }
  };

  public func upsertRateCalendar(
    rates : Map.Map<Common.RateCalendarId, RateTypes.RateCalendar>,
    state : { var nextRateCalendarId : Common.RateCalendarId },
    input : RateTypes.RateCalendarInput
  ) : Common.RateCalendarId {
    // Try to find existing entry for same roomCategoryId + date
    let existing = rates.entries().find(
      func((_, r) : (Common.RateCalendarId, RateTypes.RateCalendar)) : Bool {
        r.roomCategoryId == input.roomCategoryId and r.date == input.date
      }
    );
    switch (existing) {
      case (?(existingId, existingRate)) {
        existingRate.priceOverride := input.priceOverride;
        existingRate.minStay := input.minStay;
        existingRate.available := input.available;
        existingId
      };
      case null {
        let id = state.nextRateCalendarId;
        let rate : RateTypes.RateCalendar = {
          id;
          roomCategoryId = input.roomCategoryId;
          var date = input.date;
          var priceOverride = input.priceOverride;
          var minStay = input.minStay;
          var available = input.available;
        };
        rates.add(id, rate);
        state.nextRateCalendarId += 1;
        id
      };
    }
  };

  public func deleteRateCalendar(
    rates : Map.Map<Common.RateCalendarId, RateTypes.RateCalendar>,
    id : Common.RateCalendarId
  ) : Bool {
    if (rates.containsKey(id)) {
      rates.remove(id);
      true
    } else {
      false
    }
  };

  public func toPublic(rate : RateTypes.RateCalendar) : RateTypes.RateCalendarPublic {
    {
      id = rate.id;
      roomCategoryId = rate.roomCategoryId;
      date = rate.date;
      priceOverride = rate.priceOverride;
      minStay = rate.minStay;
      available = rate.available;
    }
  };
};
