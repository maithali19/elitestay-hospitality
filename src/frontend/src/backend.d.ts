import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type BanquetInquiryId = bigint;
export interface BanquetHallPublic {
    id: BanquetHallId;
    status: HotelStatus;
    name: string;
    hotelId: HotelId;
    description: string;
    amenities: Array<string>;
    capacity: bigint;
    basePricing: bigint;
    photos: Array<ExternalBlob>;
}
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type RoomCategoryId = bigint;
export interface CorporatePackagePublic {
    id: CorporatePackageId;
    minStay: bigint;
    name: string;
    hotelId: HotelId;
    description: string;
    groupDiscountTiers: string;
    ratePerRoomPerNight: bigint;
    includedServices: Array<string>;
}
export interface RoomInventoryInput {
    status: RoomStatus;
    roomCategoryId: RoomCategoryId;
    hotelId: HotelId;
    roomNumber: string;
}
export type RoomId = bigint;
export interface RoomInventoryPublic {
    id: RoomId;
    status: RoomStatus;
    roomCategoryId: RoomCategoryId;
    hotelId: HotelId;
    roomNumber: string;
}
export interface PaymentVerificationInput {
    razorpayPaymentId: string;
    bookingId: BookingId;
    razorpaySignature: string;
    razorpayOrderId: string;
}
export interface HotelPublic {
    id: HotelId;
    status: HotelStatus;
    cancellationPolicy: string;
    name: string;
    description: string;
    checkInTime: string;
    amenities: Array<string>;
    address: string;
    contactEmail: string;
    checkOutTime: string;
    location: string;
    photos: Array<ExternalBlob>;
    contactPhone: string;
}
export interface RoomCategoryInput {
    bedConfiguration: string;
    name: string;
    hotelId: HotelId;
    description: string;
    amenities: Array<string>;
    maxOccupancy: bigint;
    basePricePerNight: bigint;
    photos: Array<ExternalBlob>;
}
export interface RoomCategoryPublic {
    id: RoomCategoryId;
    bedConfiguration: string;
    name: string;
    hotelId: HotelId;
    description: string;
    amenities: Array<string>;
    maxOccupancy: bigint;
    basePricePerNight: bigint;
    photos: Array<ExternalBlob>;
}
export interface RateCalendarInput {
    minStay: bigint;
    date: string;
    roomCategoryId: RoomCategoryId;
    priceOverride: bigint;
    available: boolean;
}
export interface CorporatePackageInput {
    minStay: bigint;
    name: string;
    hotelId: HotelId;
    description: string;
    groupDiscountTiers: string;
    ratePerRoomPerNight: bigint;
    includedServices: Array<string>;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface HotelInput {
    status: HotelStatus;
    cancellationPolicy: string;
    name: string;
    description: string;
    checkInTime: string;
    amenities: Array<string>;
    address: string;
    contactEmail: string;
    checkOutTime: string;
    location: string;
    photos: Array<ExternalBlob>;
    contactPhone: string;
}
export interface BanquetHallInput {
    status: HotelStatus;
    name: string;
    hotelId: HotelId;
    description: string;
    amenities: Array<string>;
    capacity: bigint;
    basePricing: bigint;
    photos: Array<ExternalBlob>;
}
export type RateCalendarId = bigint;
export type BookingId = bigint;
export interface BanquetInquiryInput {
    guestCount: bigint;
    hotelId: HotelId;
    guestName: string;
    guestEmail: string;
    banquetHallId: BanquetHallId;
    message: string;
    guestPhone: string;
    eventDate: string;
    eventType: string;
}
export type BanquetHallId = bigint;
export interface BookingInput {
    checkIn: string;
    guestCount: bigint;
    specialRequests: string;
    hotelId: HotelId;
    guestName: string;
    guestEmail: string;
    totalAmount: bigint;
    checkOut: string;
    guestPhone: string;
    roomId: RoomId;
}
export interface BookingPublic {
    id: BookingId;
    razorpayPaymentId: string;
    checkIn: string;
    paymentStatus: PaymentStatus;
    guestCount: bigint;
    specialRequests: string;
    createdAt: Timestamp;
    hotelId: HotelId;
    guestName: string;
    guestEmail: string;
    bookingStatus: BookingStatus;
    razorpayOrderId: string;
    totalAmount: bigint;
    checkOut: string;
    guestPhone: string;
    roomId: RoomId;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface RateCalendarPublic {
    id: RateCalendarId;
    minStay: bigint;
    date: string;
    roomCategoryId: RoomCategoryId;
    priceOverride: bigint;
    available: boolean;
}
export type HotelId = bigint;
export type CorporatePackageId = bigint;
export interface BanquetInquiryPublic {
    id: BanquetInquiryId;
    status: InquiryStatus;
    guestCount: bigint;
    createdAt: Timestamp;
    hotelId: HotelId;
    guestName: string;
    guestEmail: string;
    banquetHallId: BanquetHallId;
    message: string;
    guestPhone: string;
    adminNotes: string;
    eventDate: string;
    eventType: string;
}
export enum BookingStatus {
    PendingPayment = "PendingPayment",
    CheckedIn = "CheckedIn",
    Confirmed = "Confirmed",
    Cancelled = "Cancelled",
    CheckedOut = "CheckedOut"
}
export enum HotelStatus {
    Inactive = "Inactive",
    Active = "Active"
}
export enum InquiryStatus {
    New = "New",
    InReview = "InReview",
    Booked = "Booked",
    Responded = "Responded"
}
export enum PaymentStatus {
    Failed = "Failed",
    Refunded = "Refunded",
    Paid = "Paid",
    Pending = "Pending"
}
export enum RoomStatus {
    Blocked = "Blocked",
    Active = "Active",
    Maintenance = "Maintenance"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    cancelBooking(id: BookingId): Promise<boolean>;
    createBanquetHall(input: BanquetHallInput): Promise<BanquetHallId>;
    createBooking(input: BookingInput): Promise<BookingId>;
    createCorporatePackage(input: CorporatePackageInput): Promise<CorporatePackageId>;
    createHotel(input: HotelInput): Promise<HotelId>;
    createRoomCategory(input: RoomCategoryInput): Promise<RoomCategoryId>;
    createRoomInventory(input: RoomInventoryInput): Promise<RoomId>;
    deleteBanquetHall(id: BanquetHallId): Promise<boolean>;
    deleteCorporatePackage(id: CorporatePackageId): Promise<boolean>;
    deleteHotel(id: HotelId): Promise<boolean>;
    deleteRateCalendar(id: RateCalendarId): Promise<boolean>;
    deleteRoomCategory(id: RoomCategoryId): Promise<boolean>;
    deleteRoomInventory(id: RoomId): Promise<boolean>;
    getBanquetHall(id: BanquetHallId): Promise<BanquetHallPublic | null>;
    getBanquetInquiry(id: BanquetInquiryId): Promise<BanquetInquiryPublic | null>;
    getBooking(id: BookingId): Promise<BookingPublic | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCorporatePackage(id: CorporatePackageId): Promise<CorporatePackagePublic | null>;
    getHotel(id: HotelId): Promise<HotelPublic | null>;
    getRateCalendarEntry(id: RateCalendarId): Promise<RateCalendarPublic | null>;
    getRoomCategory(id: RoomCategoryId): Promise<RoomCategoryPublic | null>;
    getRoomInventoryItem(id: RoomId): Promise<RoomInventoryPublic | null>;
    initiateRazorpayPayment(bookingId: BookingId): Promise<string>;
    isCallerAdmin(): Promise<boolean>;
    listBanquetHalls(hotelId: HotelId | null): Promise<Array<BanquetHallPublic>>;
    listBanquetInquiries(hotelId: HotelId | null): Promise<Array<BanquetInquiryPublic>>;
    listBookings(): Promise<Array<BookingPublic>>;
    listBookingsByHotel(hotelId: HotelId): Promise<Array<BookingPublic>>;
    listCorporatePackages(hotelId: HotelId | null): Promise<Array<CorporatePackagePublic>>;
    listHotels(): Promise<Array<HotelPublic>>;
    listRateCalendar(roomCategoryId: RoomCategoryId): Promise<Array<RateCalendarPublic>>;
    listRoomCategories(hotelId: HotelId | null): Promise<Array<RoomCategoryPublic>>;
    listRoomInventory(hotelId: HotelId | null): Promise<Array<RoomInventoryPublic>>;
    seedHotels(): Promise<void>;
    setRazorpayKeys(keyId: string, keySecret: string): Promise<void>;
    submitBanquetInquiry(input: BanquetInquiryInput): Promise<BanquetInquiryId>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateBanquetHall(id: BanquetHallId, input: BanquetHallInput): Promise<boolean>;
    updateBookingStatus(id: BookingId, status: BookingStatus): Promise<boolean>;
    updateCorporatePackage(id: CorporatePackageId, input: CorporatePackageInput): Promise<boolean>;
    updateHotel(id: HotelId, input: HotelInput): Promise<boolean>;
    updateInquiryStatus(id: BanquetInquiryId, status: InquiryStatus, adminNotes: string): Promise<boolean>;
    updateRoomCategory(id: RoomCategoryId, input: RoomCategoryInput): Promise<boolean>;
    updateRoomInventory(id: RoomId, input: RoomInventoryInput): Promise<boolean>;
    upsertRateCalendar(input: RateCalendarInput): Promise<RateCalendarId>;
    verifyRazorpayPayment(input: PaymentVerificationInput): Promise<boolean>;
}
