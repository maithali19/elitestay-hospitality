import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Common "../types/common";
import BanquetTypes "../types/banquet";

module {
  public func listBanquetHalls(
    halls : Map.Map<Common.BanquetHallId, BanquetTypes.BanquetHall>,
    hotelId : ?Common.HotelId
  ) : [BanquetTypes.BanquetHallPublic] {
    let all = halls.entries().map(func((_, h) : (Common.BanquetHallId, BanquetTypes.BanquetHall)) : BanquetTypes.BanquetHallPublic { hallToPublic(h) });
    switch (hotelId) {
      case (?hid) all.filter(func(h : BanquetTypes.BanquetHallPublic) : Bool { h.hotelId == hid }).toArray();
      case null all.toArray();
    }
  };

  public func getBanquetHall(
    halls : Map.Map<Common.BanquetHallId, BanquetTypes.BanquetHall>,
    id : Common.BanquetHallId
  ) : ?BanquetTypes.BanquetHallPublic {
    switch (halls.get(id)) {
      case (?h) ?hallToPublic(h);
      case null null;
    }
  };

  public func createBanquetHall(
    halls : Map.Map<Common.BanquetHallId, BanquetTypes.BanquetHall>,
    state : { var nextBanquetHallId : Common.BanquetHallId },
    input : BanquetTypes.BanquetHallInput
  ) : Common.BanquetHallId {
    let id = state.nextBanquetHallId;
    let hall : BanquetTypes.BanquetHall = {
      id;
      hotelId = input.hotelId;
      var name = input.name;
      var capacity = input.capacity;
      var description = input.description;
      var basePricing = input.basePricing;
      var amenities = input.amenities;
      var photos = input.photos;
      var status = input.status;
    };
    halls.add(id, hall);
    state.nextBanquetHallId += 1;
    id
  };

  public func updateBanquetHall(
    halls : Map.Map<Common.BanquetHallId, BanquetTypes.BanquetHall>,
    id : Common.BanquetHallId,
    input : BanquetTypes.BanquetHallInput
  ) : Bool {
    switch (halls.get(id)) {
      case (?hall) {
        hall.name := input.name;
        hall.capacity := input.capacity;
        hall.description := input.description;
        hall.basePricing := input.basePricing;
        hall.amenities := input.amenities;
        hall.photos := input.photos;
        hall.status := input.status;
        true
      };
      case null false;
    }
  };

  public func deleteBanquetHall(
    halls : Map.Map<Common.BanquetHallId, BanquetTypes.BanquetHall>,
    id : Common.BanquetHallId
  ) : Bool {
    if (halls.containsKey(id)) {
      halls.remove(id);
      true
    } else {
      false
    }
  };

  public func listBanquetInquiries(
    inquiries : Map.Map<Common.BanquetInquiryId, BanquetTypes.BanquetInquiry>,
    hotelId : ?Common.HotelId
  ) : [BanquetTypes.BanquetInquiryPublic] {
    let all = inquiries.entries().map(func((_, i) : (Common.BanquetInquiryId, BanquetTypes.BanquetInquiry)) : BanquetTypes.BanquetInquiryPublic { inquiryToPublic(i) });
    switch (hotelId) {
      case (?hid) all.filter(func(i : BanquetTypes.BanquetInquiryPublic) : Bool { i.hotelId == hid }).toArray();
      case null all.toArray();
    }
  };

  public func getBanquetInquiry(
    inquiries : Map.Map<Common.BanquetInquiryId, BanquetTypes.BanquetInquiry>,
    id : Common.BanquetInquiryId
  ) : ?BanquetTypes.BanquetInquiryPublic {
    switch (inquiries.get(id)) {
      case (?i) ?inquiryToPublic(i);
      case null null;
    }
  };

  public func submitBanquetInquiry(
    inquiries : Map.Map<Common.BanquetInquiryId, BanquetTypes.BanquetInquiry>,
    state : { var nextBanquetInquiryId : Common.BanquetInquiryId },
    input : BanquetTypes.BanquetInquiryInput
  ) : Common.BanquetInquiryId {
    let id = state.nextBanquetInquiryId;
    let inq : BanquetTypes.BanquetInquiry = {
      id;
      banquetHallId = input.banquetHallId;
      hotelId = input.hotelId;
      guestName = input.guestName;
      guestEmail = input.guestEmail;
      guestPhone = input.guestPhone;
      eventDate = input.eventDate;
      guestCount = input.guestCount;
      eventType = input.eventType;
      message = input.message;
      var status = #New;
      var adminNotes = "";
      createdAt = Time.now();
    };
    inquiries.add(id, inq);
    state.nextBanquetInquiryId += 1;
    id
  };

  public func updateInquiryStatus(
    inquiries : Map.Map<Common.BanquetInquiryId, BanquetTypes.BanquetInquiry>,
    id : Common.BanquetInquiryId,
    status : Common.InquiryStatus,
    adminNotes : Text
  ) : Bool {
    switch (inquiries.get(id)) {
      case (?inq) {
        inq.status := status;
        inq.adminNotes := adminNotes;
        true
      };
      case null false;
    }
  };

  public func hallToPublic(hall : BanquetTypes.BanquetHall) : BanquetTypes.BanquetHallPublic {
    {
      id = hall.id;
      hotelId = hall.hotelId;
      name = hall.name;
      capacity = hall.capacity;
      description = hall.description;
      basePricing = hall.basePricing;
      amenities = hall.amenities;
      photos = hall.photos;
      status = hall.status;
    }
  };

  public func inquiryToPublic(inq : BanquetTypes.BanquetInquiry) : BanquetTypes.BanquetInquiryPublic {
    {
      id = inq.id;
      banquetHallId = inq.banquetHallId;
      hotelId = inq.hotelId;
      guestName = inq.guestName;
      guestEmail = inq.guestEmail;
      guestPhone = inq.guestPhone;
      eventDate = inq.eventDate;
      guestCount = inq.guestCount;
      eventType = inq.eventType;
      message = inq.message;
      status = inq.status;
      adminNotes = inq.adminNotes;
      createdAt = inq.createdAt;
    }
  };
};
