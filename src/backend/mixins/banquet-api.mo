import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import BanquetTypes "../types/banquet";
import BanquetLib "../lib/banquet";

mixin (
  accessControlState : AccessControl.AccessControlState,
  banquetHalls : Map.Map<Common.BanquetHallId, BanquetTypes.BanquetHall>,
  banquetHallState : { var nextBanquetHallId : Common.BanquetHallId },
  banquetInquiries : Map.Map<Common.BanquetInquiryId, BanquetTypes.BanquetInquiry>,
  banquetInquiryState : { var nextBanquetInquiryId : Common.BanquetInquiryId },
) {
  public query func listBanquetHalls(hotelId : ?Common.HotelId) : async [BanquetTypes.BanquetHallPublic] {
    BanquetLib.listBanquetHalls(banquetHalls, hotelId)
  };

  public query func getBanquetHall(id : Common.BanquetHallId) : async ?BanquetTypes.BanquetHallPublic {
    BanquetLib.getBanquetHall(banquetHalls, id)
  };

  public shared ({ caller }) func createBanquetHall(input : BanquetTypes.BanquetHallInput) : async Common.BanquetHallId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create banquet halls");
    };
    BanquetLib.createBanquetHall(banquetHalls, banquetHallState, input)
  };

  public shared ({ caller }) func updateBanquetHall(id : Common.BanquetHallId, input : BanquetTypes.BanquetHallInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update banquet halls");
    };
    BanquetLib.updateBanquetHall(banquetHalls, id, input)
  };

  public shared ({ caller }) func deleteBanquetHall(id : Common.BanquetHallId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete banquet halls");
    };
    BanquetLib.deleteBanquetHall(banquetHalls, id)
  };

  public query func listBanquetInquiries(hotelId : ?Common.HotelId) : async [BanquetTypes.BanquetInquiryPublic] {
    BanquetLib.listBanquetInquiries(banquetInquiries, hotelId)
  };

  public query func getBanquetInquiry(id : Common.BanquetInquiryId) : async ?BanquetTypes.BanquetInquiryPublic {
    BanquetLib.getBanquetInquiry(banquetInquiries, id)
  };

  // Open to public — no auth guard
  public shared func submitBanquetInquiry(input : BanquetTypes.BanquetInquiryInput) : async Common.BanquetInquiryId {
    BanquetLib.submitBanquetInquiry(banquetInquiries, banquetInquiryState, input)
  };

  public shared ({ caller }) func updateInquiryStatus(id : Common.BanquetInquiryId, status : Common.InquiryStatus, adminNotes : Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update inquiry status");
    };
    BanquetLib.updateInquiryStatus(banquetInquiries, id, status, adminNotes)
  };
};
