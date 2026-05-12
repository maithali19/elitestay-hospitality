import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Common "../types/common";
import RoomTypes "../types/room";

module {
  public func listRoomCategories(
    roomCategories : Map.Map<Common.RoomCategoryId, RoomTypes.RoomCategory>,
    hotelId : ?Common.HotelId
  ) : [RoomTypes.RoomCategoryPublic] {
    let all = roomCategories.entries().map(func((_, c) : (Common.RoomCategoryId, RoomTypes.RoomCategory)) : RoomTypes.RoomCategoryPublic { categoryToPublic(c) });
    switch (hotelId) {
      case (?hid) all.filter(func(c : RoomTypes.RoomCategoryPublic) : Bool { c.hotelId == hid }).toArray();
      case null all.toArray();
    }
  };

  public func getRoomCategory(
    roomCategories : Map.Map<Common.RoomCategoryId, RoomTypes.RoomCategory>,
    id : Common.RoomCategoryId
  ) : ?RoomTypes.RoomCategoryPublic {
    switch (roomCategories.get(id)) {
      case (?c) ?categoryToPublic(c);
      case null null;
    }
  };

  public func createRoomCategory(
    roomCategories : Map.Map<Common.RoomCategoryId, RoomTypes.RoomCategory>,
    state : { var nextRoomCategoryId : Common.RoomCategoryId },
    input : RoomTypes.RoomCategoryInput
  ) : Common.RoomCategoryId {
    let id = state.nextRoomCategoryId;
    let cat : RoomTypes.RoomCategory = {
      id;
      hotelId = input.hotelId;
      var name = input.name;
      var description = input.description;
      var bedConfiguration = input.bedConfiguration;
      var amenities = input.amenities;
      var basePricePerNight = input.basePricePerNight;
      var maxOccupancy = input.maxOccupancy;
      var photos = input.photos;
    };
    roomCategories.add(id, cat);
    state.nextRoomCategoryId += 1;
    id
  };

  public func updateRoomCategory(
    roomCategories : Map.Map<Common.RoomCategoryId, RoomTypes.RoomCategory>,
    id : Common.RoomCategoryId,
    input : RoomTypes.RoomCategoryInput
  ) : Bool {
    switch (roomCategories.get(id)) {
      case (?cat) {
        cat.name := input.name;
        cat.description := input.description;
        cat.bedConfiguration := input.bedConfiguration;
        cat.amenities := input.amenities;
        cat.basePricePerNight := input.basePricePerNight;
        cat.maxOccupancy := input.maxOccupancy;
        cat.photos := input.photos;
        true
      };
      case null false;
    }
  };

  public func deleteRoomCategory(
    roomCategories : Map.Map<Common.RoomCategoryId, RoomTypes.RoomCategory>,
    id : Common.RoomCategoryId
  ) : Bool {
    if (roomCategories.containsKey(id)) {
      roomCategories.remove(id);
      true
    } else {
      false
    }
  };

  public func listRoomInventory(
    roomInventory : Map.Map<Common.RoomId, RoomTypes.RoomInventory>,
    hotelId : ?Common.HotelId
  ) : [RoomTypes.RoomInventoryPublic] {
    let all = roomInventory.entries().map(func((_, r) : (Common.RoomId, RoomTypes.RoomInventory)) : RoomTypes.RoomInventoryPublic { inventoryToPublic(r) });
    switch (hotelId) {
      case (?hid) all.filter(func(r : RoomTypes.RoomInventoryPublic) : Bool { r.hotelId == hid }).toArray();
      case null all.toArray();
    }
  };

  public func getRoomInventory(
    roomInventory : Map.Map<Common.RoomId, RoomTypes.RoomInventory>,
    id : Common.RoomId
  ) : ?RoomTypes.RoomInventoryPublic {
    switch (roomInventory.get(id)) {
      case (?r) ?inventoryToPublic(r);
      case null null;
    }
  };

  public func createRoomInventory(
    roomInventory : Map.Map<Common.RoomId, RoomTypes.RoomInventory>,
    state : { var nextRoomId : Common.RoomId },
    input : RoomTypes.RoomInventoryInput
  ) : Common.RoomId {
    let id = state.nextRoomId;
    let inv : RoomTypes.RoomInventory = {
      id;
      hotelId = input.hotelId;
      roomCategoryId = input.roomCategoryId;
      var roomNumber = input.roomNumber;
      var status = input.status;
    };
    roomInventory.add(id, inv);
    state.nextRoomId += 1;
    id
  };

  public func updateRoomInventory(
    roomInventory : Map.Map<Common.RoomId, RoomTypes.RoomInventory>,
    id : Common.RoomId,
    input : RoomTypes.RoomInventoryInput
  ) : Bool {
    switch (roomInventory.get(id)) {
      case (?inv) {
        inv.roomNumber := input.roomNumber;
        inv.status := input.status;
        true
      };
      case null false;
    }
  };

  public func deleteRoomInventory(
    roomInventory : Map.Map<Common.RoomId, RoomTypes.RoomInventory>,
    id : Common.RoomId
  ) : Bool {
    if (roomInventory.containsKey(id)) {
      roomInventory.remove(id);
      true
    } else {
      false
    }
  };

  public func categoryToPublic(cat : RoomTypes.RoomCategory) : RoomTypes.RoomCategoryPublic {
    {
      id = cat.id;
      hotelId = cat.hotelId;
      name = cat.name;
      description = cat.description;
      bedConfiguration = cat.bedConfiguration;
      amenities = cat.amenities;
      basePricePerNight = cat.basePricePerNight;
      maxOccupancy = cat.maxOccupancy;
      photos = cat.photos;
    }
  };

  public func inventoryToPublic(inv : RoomTypes.RoomInventory) : RoomTypes.RoomInventoryPublic {
    {
      id = inv.id;
      hotelId = inv.hotelId;
      roomCategoryId = inv.roomCategoryId;
      roomNumber = inv.roomNumber;
      status = inv.status;
    }
  };
};
