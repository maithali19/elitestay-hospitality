import {
  type backendInterface,
  BookingStatus,
  HotelStatus,
  InquiryStatus,
  PaymentStatus,
  RoomStatus,
  UserRole,
  ExternalBlob,
} from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

const makePhoto = (path: string) => ExternalBlob.fromURL(path);

const hotel1Photos = [
  makePhoto("/assets/img-20260427-wa0013-019e1d62-3a73-7347-bd90-9816bf87eba0.jpg"),
  makePhoto("/assets/img-20260427-wa0014-019e1d62-4022-730e-b4f6-4071c5fee47f.jpg"),
  makePhoto("/assets/img-20260427-wa0015-019e1d62-3ade-738b-a63b-13f315a44e6a.jpg"),
  makePhoto("/assets/img-20260427-wa0016-019e1d62-3ac6-7415-9791-ff035ef810c1.jpg"),
];

const hotel2Photos = [
  makePhoto("/assets/img-20260427-wa0017-019e1d62-3acb-71fc-b678-ff016cfd694c.jpg"),
  makePhoto("/assets/img-20260427-wa0018-019e1d62-3ad3-7532-a974-3fe9e5756029.jpg"),
  makePhoto("/assets/img-20260427-wa0019-019e1d62-3de3-7669-b1a6-47905cca5397.jpg"),
  makePhoto("/assets/img-20260427-wa0020-019e1d62-4133-73ee-bd68-38e447a46f63.jpg"),
];

const hotel3Photos = [
  makePhoto("/assets/img-20260427-wa0021-019e1d62-3c30-746f-ab30-e74fadea386d.jpg"),
  makePhoto("/assets/img-20260427-wa0022-019e1d62-3c39-732c-bfc9-6c1b194e409f.jpg"),
  makePhoto("/assets/img-20260427-wa0023-019e1d62-3e82-74ac-9c1b-3a8bd07a060c.jpg"),
  makePhoto("/assets/img-20260427-wa0024-019e1d62-3c6f-731f-8084-08d037ced055.jpg"),
];

const mockHotels = [
  {
    id: BigInt(1),
    status: HotelStatus.Active,
    name: "EliteStay Grand — Sitabuldi",
    description:
      "Our flagship property in the heart of Nagpur's commercial district. Featuring world-class amenities, elegant interiors, and impeccable service tailored for corporate travellers.",
    address: "Near Sitabuldi Fort, Central Nagpur, Maharashtra 440012",
    location: "Sitabuldi, Central Nagpur",
    contactPhone: "+91 98765 43210",
    contactEmail: "grand@elitestay.in",
    checkInTime: "14:00",
    checkOutTime: "12:00",
    amenities: ["Free Wi-Fi", "Swimming Pool", "Spa & Wellness", "Business Centre", "Restaurant", "Valet Parking"],
    cancellationPolicy: "Free cancellation up to 24 hours before check-in.",
    photos: hotel1Photos,
  },
  {
    id: BigInt(2),
    status: HotelStatus.Active,
    name: "EliteStay Premier — Civil Lines",
    description:
      "A sophisticated retreat in Nagpur's upscale Civil Lines neighbourhood. Perfect for extended corporate stays with spacious suites, co-working spaces, and curated dining experiences.",
    address: "12, Residency Road, Civil Lines, Nagpur, Maharashtra 440001",
    location: "Civil Lines, Nagpur",
    contactPhone: "+91 98765 43211",
    contactEmail: "premier@elitestay.in",
    checkInTime: "14:00",
    checkOutTime: "12:00",
    amenities: ["Free Wi-Fi", "Rooftop Lounge", "Conference Rooms", "Gym", "Restaurant", "Airport Transfer"],
    cancellationPolicy: "Free cancellation up to 48 hours before check-in.",
    photos: hotel2Photos,
  },
  {
    id: BigInt(3),
    status: HotelStatus.Active,
    name: "EliteStay Suites — Wardha Road",
    description:
      "Strategically located near Nagpur's IT hubs and MIHAN SEZ, EliteStay Suites offers modern serviced apartments and conference facilities ideal for long-stay corporate guests.",
    address: "Plot 45, Wardha Road, Near MIHAN, Nagpur, Maharashtra 440025",
    location: "Wardha Road, Nagpur",
    contactPhone: "+91 98765 43212",
    contactEmail: "suites@elitestay.in",
    checkInTime: "14:00",
    checkOutTime: "12:00",
    amenities: ["Free Wi-Fi", "Serviced Apartments", "24-hr Room Service", "Banquet Hall", "Laundry", "Car Rental"],
    cancellationPolicy: "Free cancellation up to 24 hours before check-in.",
    photos: hotel3Photos,
  },
];

const mockRoomCategories = [
  {
    id: BigInt(1),
    hotelId: BigInt(1),
    name: "Deluxe Room",
    description: "Spacious deluxe room with city views, king-size bed, and premium amenities.",
    bedConfiguration: "1 King Bed",
    maxOccupancy: BigInt(2),
    basePricePerNight: BigInt(4500),
    amenities: ["Free Wi-Fi", "Flat-screen TV", "Mini Bar", "Coffee Maker", "Safe", "Bathrobes"],
    photos: [hotel1Photos[0]],
  },
  {
    id: BigInt(2),
    hotelId: BigInt(1),
    name: "Executive Suite",
    description: "Luxurious executive suite with separate living area and panoramic city views.",
    bedConfiguration: "1 King Bed + Sofa Bed",
    maxOccupancy: BigInt(3),
    basePricePerNight: BigInt(8500),
    amenities: ["Free Wi-Fi", "Living Room", "Jacuzzi", "Butler Service", "Lounge Access", "Mini Bar"],
    photos: [hotel1Photos[1]],
  },
  {
    id: BigInt(3),
    hotelId: BigInt(2),
    name: "Premier Room",
    description: "Elegant premier room with contemporary design and garden views.",
    bedConfiguration: "1 Queen Bed",
    maxOccupancy: BigInt(2),
    basePricePerNight: BigInt(3800),
    amenities: ["Free Wi-Fi", "Flat-screen TV", "Work Desk", "Coffee Maker", "Air Conditioning"],
    photos: [hotel2Photos[0]],
  },
];

const mockBanquetHalls = [
  {
    id: BigInt(1),
    hotelId: BigInt(1),
    status: HotelStatus.Active,
    name: "Grand Ballroom",
    description:
      "Our flagship banquet hall accommodating up to 500 guests. Ideal for weddings, galas, and large corporate events with state-of-the-art AV equipment.",
    capacity: BigInt(500),
    basePricing: BigInt(150000),
    amenities: ["Stage", "AV Equipment", "Catering Kitchen", "Valet Parking", "AC", "Bridal Suite"],
    photos: [hotel1Photos[2]],
  },
  {
    id: BigInt(2),
    hotelId: BigInt(2),
    status: HotelStatus.Active,
    name: "Premier Conference Hall",
    description:
      "Modern conference facility for up to 200 delegates. Equipped with latest presentation technology and breakout rooms.",
    capacity: BigInt(200),
    basePricing: BigInt(75000),
    amenities: ["Projector", "Video Conferencing", "Breakout Rooms", "Catering", "Wi-Fi", "Whiteboard"],
    photos: [hotel2Photos[2]],
  },
];

const mockCorporatePackages = [
  {
    id: BigInt(1),
    hotelId: BigInt(1),
    name: "Corporate Flexi",
    description: "Flexible corporate rates with complimentary breakfast and late checkout.",
    ratePerRoomPerNight: BigInt(4000),
    minStay: BigInt(1),
    includedServices: ["Breakfast", "Late Checkout", "Free Wi-Fi", "Business Centre Access"],
    groupDiscountTiers: "5-9 rooms: 5% | 10-19 rooms: 10% | 20+ rooms: 15%",
  },
  {
    id: BigInt(2),
    hotelId: BigInt(1),
    name: "Executive Long Stay",
    description: "Premium package for stays of 7 nights or more with laundry and airport transfers included.",
    ratePerRoomPerNight: BigInt(3500),
    minStay: BigInt(7),
    includedServices: ["Breakfast & Dinner", "Airport Transfer", "Daily Laundry", "Gym Access"],
    groupDiscountTiers: "10+ rooms: 12% | 20+ rooms: 18%",
  },
];

export const mockBackend: backendInterface = {
  _immutableObjectStorageBlobsAreLive: async () => [],
  _immutableObjectStorageBlobsToDelete: async () => [],
  _immutableObjectStorageConfirmBlobDeletion: async () => undefined,
  _immutableObjectStorageCreateCertificate: async () => ({ method: "PUT", blob_hash: "mock-hash" }),
  _immutableObjectStorageRefillCashier: async () => ({ success: true, topped_up_amount: BigInt(0) }),
  _immutableObjectStorageUpdateGatewayPrincipals: async () => undefined,
  _initializeAccessControl: async () => undefined,

  assignCallerUserRole: async (_user: Principal, _role: UserRole) => undefined,
  cancelBooking: async () => true,

  createBanquetHall: async () => BigInt(3),
  createBooking: async () => BigInt(1),
  createCorporatePackage: async () => BigInt(3),
  createHotel: async () => BigInt(4),
  createRoomCategory: async () => BigInt(4),
  createRoomInventory: async () => BigInt(1),

  deleteBanquetHall: async () => true,
  deleteCorporatePackage: async () => true,
  deleteHotel: async () => true,
  deleteRateCalendar: async () => true,
  deleteRoomCategory: async () => true,
  deleteRoomInventory: async () => true,

  getBanquetHall: async (id) => mockBanquetHalls.find((h) => h.id === id) ?? null,
  getBanquetInquiry: async () => null,
  getBooking: async () => null,
  getCallerUserRole: async () => UserRole.guest,
  getCorporatePackage: async (id) => mockCorporatePackages.find((p) => p.id === id) ?? null,
  getHotel: async (id) => mockHotels.find((h) => h.id === id) ?? null,
  getRateCalendarEntry: async () => null,
  getRoomCategory: async (id) => mockRoomCategories.find((r) => r.id === id) ?? null,
  getRoomInventoryItem: async () => null,

  initiateRazorpayPayment: async () => JSON.stringify({ id: "order_mock123", amount: 450000, currency: "INR" }),
  isCallerAdmin: async () => false,

  listBanquetHalls: async () => mockBanquetHalls,
  listBanquetInquiries: async () => [],
  listBookings: async () => [],
  listBookingsByHotel: async () => [],
  listCorporatePackages: async () => mockCorporatePackages,
  listHotels: async () => mockHotels,
  listRateCalendar: async () => [],
  listRoomCategories: async (hotelId) =>
    hotelId === null ? mockRoomCategories : mockRoomCategories.filter((r) => r.hotelId === hotelId),
  listRoomInventory: async () => [],

  seedHotels: async () => undefined,
  setRazorpayKeys: async () => undefined,

  submitBanquetInquiry: async () => BigInt(1),
  transform: async (input) => ({ status: BigInt(200), body: input.response.body, headers: [] }),

  updateBanquetHall: async () => true,
  updateBookingStatus: async () => true,
  updateCorporatePackage: async () => true,
  updateHotel: async () => true,
  updateInquiryStatus: async () => true,
  updateRoomCategory: async () => true,
  updateRoomInventory: async () => true,
  upsertRateCalendar: async () => BigInt(1),
  verifyRazorpayPayment: async () => true,
};
