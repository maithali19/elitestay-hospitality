import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Common "../types/common";
import CorporateTypes "../types/corporate";

module {
  public func listCorporatePackages(
    packages : Map.Map<Common.CorporatePackageId, CorporateTypes.CorporatePackage>,
    hotelId : ?Common.HotelId
  ) : [CorporateTypes.CorporatePackagePublic] {
    let all = packages.entries().map(func((_, p) : (Common.CorporatePackageId, CorporateTypes.CorporatePackage)) : CorporateTypes.CorporatePackagePublic { toPublic(p) });
    switch (hotelId) {
      case (?hid) all.filter(func(p : CorporateTypes.CorporatePackagePublic) : Bool { p.hotelId == hid }).toArray();
      case null all.toArray();
    }
  };

  public func getCorporatePackage(
    packages : Map.Map<Common.CorporatePackageId, CorporateTypes.CorporatePackage>,
    id : Common.CorporatePackageId
  ) : ?CorporateTypes.CorporatePackagePublic {
    switch (packages.get(id)) {
      case (?p) ?toPublic(p);
      case null null;
    }
  };

  public func createCorporatePackage(
    packages : Map.Map<Common.CorporatePackageId, CorporateTypes.CorporatePackage>,
    state : { var nextCorporatePackageId : Common.CorporatePackageId },
    input : CorporateTypes.CorporatePackageInput
  ) : Common.CorporatePackageId {
    let id = state.nextCorporatePackageId;
    let pkg : CorporateTypes.CorporatePackage = {
      id;
      hotelId = input.hotelId;
      var name = input.name;
      var description = input.description;
      var ratePerRoomPerNight = input.ratePerRoomPerNight;
      var minStay = input.minStay;
      var groupDiscountTiers = input.groupDiscountTiers;
      var includedServices = input.includedServices;
    };
    packages.add(id, pkg);
    state.nextCorporatePackageId += 1;
    id
  };

  public func updateCorporatePackage(
    packages : Map.Map<Common.CorporatePackageId, CorporateTypes.CorporatePackage>,
    id : Common.CorporatePackageId,
    input : CorporateTypes.CorporatePackageInput
  ) : Bool {
    switch (packages.get(id)) {
      case (?pkg) {
        pkg.name := input.name;
        pkg.description := input.description;
        pkg.ratePerRoomPerNight := input.ratePerRoomPerNight;
        pkg.minStay := input.minStay;
        pkg.groupDiscountTiers := input.groupDiscountTiers;
        pkg.includedServices := input.includedServices;
        true
      };
      case null false;
    }
  };

  public func deleteCorporatePackage(
    packages : Map.Map<Common.CorporatePackageId, CorporateTypes.CorporatePackage>,
    id : Common.CorporatePackageId
  ) : Bool {
    if (packages.containsKey(id)) {
      packages.remove(id);
      true
    } else {
      false
    }
  };

  public func toPublic(pkg : CorporateTypes.CorporatePackage) : CorporateTypes.CorporatePackagePublic {
    {
      id = pkg.id;
      hotelId = pkg.hotelId;
      name = pkg.name;
      description = pkg.description;
      ratePerRoomPerNight = pkg.ratePerRoomPerNight;
      minStay = pkg.minStay;
      groupDiscountTiers = pkg.groupDiscountTiers;
      includedServices = pkg.includedServices;
    }
  };
};
