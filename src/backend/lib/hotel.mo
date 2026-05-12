import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Common "../types/common";
import HotelTypes "../types/hotel";

module {
  public func listHotels(
    hotels : Map.Map<Common.HotelId, HotelTypes.Hotel>
  ) : [HotelTypes.HotelPublic] {
    hotels.entries().map(func((_, h) : (Common.HotelId, HotelTypes.Hotel)) : HotelTypes.HotelPublic { toPublic(h) }).toArray()
  };

  public func getHotel(
    hotels : Map.Map<Common.HotelId, HotelTypes.Hotel>,
    id : Common.HotelId
  ) : ?HotelTypes.HotelPublic {
    switch (hotels.get(id)) {
      case (?h) ?toPublic(h);
      case null null;
    }
  };

  public func createHotel(
    hotels : Map.Map<Common.HotelId, HotelTypes.Hotel>,
    state : { var nextHotelId : Common.HotelId },
    input : HotelTypes.HotelInput
  ) : Common.HotelId {
    let id = state.nextHotelId;
    let hotel : HotelTypes.Hotel = {
      id;
      var name = input.name;
      var description = input.description;
      var address = input.address;
      var location = input.location;
      var contactPhone = input.contactPhone;
      var contactEmail = input.contactEmail;
      var checkInTime = input.checkInTime;
      var checkOutTime = input.checkOutTime;
      var cancellationPolicy = input.cancellationPolicy;
      var amenities = input.amenities;
      var photos = input.photos;
      var status = input.status;
    };
    hotels.add(id, hotel);
    state.nextHotelId += 1;
    id
  };

  public func updateHotel(
    hotels : Map.Map<Common.HotelId, HotelTypes.Hotel>,
    id : Common.HotelId,
    input : HotelTypes.HotelInput
  ) : Bool {
    switch (hotels.get(id)) {
      case (?hotel) {
        hotel.name := input.name;
        hotel.description := input.description;
        hotel.address := input.address;
        hotel.location := input.location;
        hotel.contactPhone := input.contactPhone;
        hotel.contactEmail := input.contactEmail;
        hotel.checkInTime := input.checkInTime;
        hotel.checkOutTime := input.checkOutTime;
        hotel.cancellationPolicy := input.cancellationPolicy;
        hotel.amenities := input.amenities;
        hotel.photos := input.photos;
        hotel.status := input.status;
        true
      };
      case null false;
    }
  };

  public func deleteHotel(
    hotels : Map.Map<Common.HotelId, HotelTypes.Hotel>,
    id : Common.HotelId
  ) : Bool {
    if (hotels.containsKey(id)) {
      hotels.remove(id);
      true
    } else {
      false
    }
  };

  public func toPublic(hotel : HotelTypes.Hotel) : HotelTypes.HotelPublic {
    {
      id = hotel.id;
      name = hotel.name;
      description = hotel.description;
      address = hotel.address;
      location = hotel.location;
      contactPhone = hotel.contactPhone;
      contactEmail = hotel.contactEmail;
      checkInTime = hotel.checkInTime;
      checkOutTime = hotel.checkOutTime;
      cancellationPolicy = hotel.cancellationPolicy;
      amenities = hotel.amenities;
      photos = hotel.photos;
      status = hotel.status;
    }
  };
};
