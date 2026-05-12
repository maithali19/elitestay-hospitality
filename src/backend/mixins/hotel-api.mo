import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import HotelTypes "../types/hotel";
import HotelLib "../lib/hotel";
import Storage "mo:caffeineai-object-storage/Storage";

mixin (
  accessControlState : AccessControl.AccessControlState,
  hotels : Map.Map<Common.HotelId, HotelTypes.Hotel>,
  hotelState : { var nextHotelId : Common.HotelId },
) {
  public query func listHotels() : async [HotelTypes.HotelPublic] {
    HotelLib.listHotels(hotels)
  };

  public query func getHotel(id : Common.HotelId) : async ?HotelTypes.HotelPublic {
    HotelLib.getHotel(hotels, id)
  };

  public shared ({ caller }) func createHotel(input : HotelTypes.HotelInput) : async Common.HotelId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create hotels");
    };
    HotelLib.createHotel(hotels, hotelState, input)
  };

  public shared ({ caller }) func updateHotel(id : Common.HotelId, input : HotelTypes.HotelInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update hotels");
    };
    HotelLib.updateHotel(hotels, id, input)
  };

  public shared ({ caller }) func deleteHotel(id : Common.HotelId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete hotels");
    };
    HotelLib.deleteHotel(hotels, id)
  };

  // Seeds 3 Nagpur hotels if none exist yet
  public shared ({ caller }) func seedHotels() : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can seed hotels");
    };
    if (hotels.size() > 0) { return };
    let emptyPhotos : [Storage.ExternalBlob] = [];
    ignore HotelLib.createHotel(hotels, hotelState, {
      name = "EliteStay Sitabuldi";
      description = "Premium corporate hotel in the heart of Nagpur's central business district, Sitabuldi. Ideal for business travellers and corporate events.";
      address = "Main Road, Sitabuldi, Nagpur, Maharashtra 440012";
      location = "Sitabuldi, Central Nagpur";
      contactPhone = "+91-712-2700001";
      contactEmail = "sitabuldi@elitestayhospitality.com";
      checkInTime = "12:00 PM";
      checkOutTime = "11:00 AM";
      cancellationPolicy = "Free cancellation up to 48 hours before check-in.";
      amenities = ["Free WiFi", "Restaurant", "Conference Rooms", "Business Centre", "Parking", "Room Service", "Laundry"];
      photos = emptyPhotos;
      status = #Active;
    });
    ignore HotelLib.createHotel(hotels, hotelState, {
      name = "EliteStay Dharampeth";
      description = "Elegant hotel in the upscale Dharampeth neighbourhood of West Nagpur, perfect for leisure and corporate stays with modern amenities.";
      address = "Dharampeth Extension, Nagpur, Maharashtra 440010";
      location = "Dharampeth, West Nagpur";
      contactPhone = "+91-712-2700002";
      contactEmail = "dharampeth@elitestayhospitality.com";
      checkInTime = "12:00 PM";
      checkOutTime = "11:00 AM";
      cancellationPolicy = "Free cancellation up to 48 hours before check-in.";
      amenities = ["Free WiFi", "Swimming Pool", "Spa", "Restaurant", "Banquet Hall", "Parking", "Gym"];
      photos = emptyPhotos;
      status = #Active;
    });
    ignore HotelLib.createHotel(hotels, hotelState, {
      name = "EliteStay Wardha Road";
      description = "Modern hotel on Wardha Road in South Nagpur, strategically located near AIIMS and major corporate hubs with excellent connectivity.";
      address = "Wardha Road, Sewagram Junction, Nagpur, Maharashtra 440015";
      location = "Wardha Road, South Nagpur";
      contactPhone = "+91-712-2700003";
      contactEmail = "wardharoad@elitestayhospitality.com";
      checkInTime = "12:00 PM";
      checkOutTime = "11:00 AM";
      cancellationPolicy = "Free cancellation up to 48 hours before check-in.";
      amenities = ["Free WiFi", "Restaurant", "Conference Rooms", "Airport Shuttle", "Parking", "Room Service"];
      photos = emptyPhotos;
      status = #Active;
    });
  };
};
