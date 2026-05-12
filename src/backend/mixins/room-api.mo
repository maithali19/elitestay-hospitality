import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import RoomTypes "../types/room";
import RoomLib "../lib/room";

mixin (
  accessControlState : AccessControl.AccessControlState,
  roomCategories : Map.Map<Common.RoomCategoryId, RoomTypes.RoomCategory>,
  roomCategoryState : { var nextRoomCategoryId : Common.RoomCategoryId },
  roomInventory : Map.Map<Common.RoomId, RoomTypes.RoomInventory>,
  roomInventoryState : { var nextRoomId : Common.RoomId },
) {
  public query func listRoomCategories(hotelId : ?Common.HotelId) : async [RoomTypes.RoomCategoryPublic] {
    RoomLib.listRoomCategories(roomCategories, hotelId)
  };

  public query func getRoomCategory(id : Common.RoomCategoryId) : async ?RoomTypes.RoomCategoryPublic {
    RoomLib.getRoomCategory(roomCategories, id)
  };

  public shared ({ caller }) func createRoomCategory(input : RoomTypes.RoomCategoryInput) : async Common.RoomCategoryId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create room categories");
    };
    RoomLib.createRoomCategory(roomCategories, roomCategoryState, input)
  };

  public shared ({ caller }) func updateRoomCategory(id : Common.RoomCategoryId, input : RoomTypes.RoomCategoryInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update room categories");
    };
    RoomLib.updateRoomCategory(roomCategories, id, input)
  };

  public shared ({ caller }) func deleteRoomCategory(id : Common.RoomCategoryId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete room categories");
    };
    RoomLib.deleteRoomCategory(roomCategories, id)
  };

  public query func listRoomInventory(hotelId : ?Common.HotelId) : async [RoomTypes.RoomInventoryPublic] {
    RoomLib.listRoomInventory(roomInventory, hotelId)
  };

  public query func getRoomInventoryItem(id : Common.RoomId) : async ?RoomTypes.RoomInventoryPublic {
    RoomLib.getRoomInventory(roomInventory, id)
  };

  public shared ({ caller }) func createRoomInventory(input : RoomTypes.RoomInventoryInput) : async Common.RoomId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create room inventory");
    };
    RoomLib.createRoomInventory(roomInventory, roomInventoryState, input)
  };

  public shared ({ caller }) func updateRoomInventory(id : Common.RoomId, input : RoomTypes.RoomInventoryInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update room inventory");
    };
    RoomLib.updateRoomInventory(roomInventory, id, input)
  };

  public shared ({ caller }) func deleteRoomInventory(id : Common.RoomId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete room inventory");
    };
    RoomLib.deleteRoomInventory(roomInventory, id)
  };
};
