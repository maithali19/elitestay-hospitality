import { AdminLayout } from "@/components/AdminLayout";
import { Layout } from "@/components/Layout";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy-loaded pages
const Home = lazy(() => import("@/pages/Home"));
const Hotels = lazy(() => import("@/pages/Hotels"));
const HotelDetail = lazy(() => import("@/pages/HotelDetail"));
const RoomDetail = lazy(() => import("@/pages/RoomDetail"));
const Booking = lazy(() => import("@/pages/Booking"));
const BookingConfirmation = lazy(() => import("@/pages/BookingConfirmation"));
const Corporate = lazy(() => import("@/pages/Corporate"));
const Banquets = lazy(() => import("@/pages/Banquets"));
const Contact = lazy(() => import("@/pages/Contact"));

// Admin pages
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));
const AdminHotels = lazy(() => import("@/pages/admin/AdminHotels"));
const AdminHotelDetail = lazy(() => import("@/pages/admin/AdminHotelDetail"));
const AdminRooms = lazy(() => import("@/pages/admin/AdminRooms"));
const AdminBookings = lazy(() => import("@/pages/admin/AdminBookings"));
const AdminBanquets = lazy(() => import("@/pages/admin/AdminBanquets"));
const AdminCorporate = lazy(() => import("@/pages/admin/AdminCorporate"));

function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[40vh]">
      <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

// Root route
const rootRoute = createRootRoute();

// Public layout route
const publicLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "public-layout",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

// Admin layout route
const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <AdminLayout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </AdminLayout>
  ),
});

// Public routes
const homeRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/",
  component: Home,
});
const hotelsRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/hotels",
  component: Hotels,
});
const hotelDetailRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/hotels/$id",
  component: HotelDetail,
});
const roomDetailRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/hotels/$id/rooms/$roomId",
  component: RoomDetail,
});
const bookingRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/booking",
  validateSearch: (search: Record<string, unknown>) => ({
    hotelId: typeof search.hotelId === "string" ? search.hotelId : "",
    roomId: typeof search.roomId === "string" ? search.roomId : "",
  }),
  component: Booking,
});
const bookingConfirmationRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/booking/confirmation",
  validateSearch: (search: Record<string, unknown>) => ({
    bookingId: typeof search.bookingId === "string" ? search.bookingId : "",
  }),
  component: BookingConfirmation,
});
const corporateRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/corporate",
  component: Corporate,
});
const banquetsRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/banquets",
  component: Banquets,
});
const contactRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/contact",
  component: Contact,
});

// Admin routes
const adminIndexRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/",
  component: AdminDashboard,
});
const adminHotelsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/hotels",
  component: AdminHotels,
});
const adminHotelDetailRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/hotels/$id",
  component: AdminHotelDetail,
});
const adminRoomsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/rooms",
  component: AdminRooms,
});
const adminBookingsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/bookings",
  component: AdminBookings,
});
const adminBanquetsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/banquets",
  component: AdminBanquets,
});
const adminCorporateRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/corporate",
  component: AdminCorporate,
});

const routeTree = rootRoute.addChildren([
  publicLayoutRoute.addChildren([
    homeRoute,
    hotelsRoute,
    hotelDetailRoute,
    roomDetailRoute,
    bookingRoute,
    bookingConfirmationRoute,
    corporateRoute,
    banquetsRoute,
    contactRoute,
  ]),
  adminLayoutRoute.addChildren([
    adminIndexRoute,
    adminHotelsRoute,
    adminHotelDetailRoute,
    adminRoomsRoute,
    adminBookingsRoute,
    adminBanquetsRoute,
    adminCorporateRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
