import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import CorporateTypes "../types/corporate";
import CorporateLib "../lib/corporate";

mixin (
  accessControlState : AccessControl.AccessControlState,
  corporatePackages : Map.Map<Common.CorporatePackageId, CorporateTypes.CorporatePackage>,
  corporateState : { var nextCorporatePackageId : Common.CorporatePackageId },
) {
  public query func listCorporatePackages(hotelId : ?Common.HotelId) : async [CorporateTypes.CorporatePackagePublic] {
    CorporateLib.listCorporatePackages(corporatePackages, hotelId)
  };

  public query func getCorporatePackage(id : Common.CorporatePackageId) : async ?CorporateTypes.CorporatePackagePublic {
    CorporateLib.getCorporatePackage(corporatePackages, id)
  };

  public shared ({ caller }) func createCorporatePackage(input : CorporateTypes.CorporatePackageInput) : async Common.CorporatePackageId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create corporate packages");
    };
    CorporateLib.createCorporatePackage(corporatePackages, corporateState, input)
  };

  public shared ({ caller }) func updateCorporatePackage(id : Common.CorporatePackageId, input : CorporateTypes.CorporatePackageInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update corporate packages");
    };
    CorporateLib.updateCorporatePackage(corporatePackages, id, input)
  };

  public shared ({ caller }) func deleteCorporatePackage(id : Common.CorporatePackageId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete corporate packages");
    };
    CorporateLib.deleteCorporatePackage(corporatePackages, id)
  };
};
