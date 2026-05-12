import { c as createLucideIcon, e as useSearch, u as useNavigate, r as reactExports, j as jsxRuntimeExports, H as Hotel, B as Button } from "./index-CVZ7Aavn.js";
import { I as Input } from "./input-BID3t7R4.js";
import { L as Label } from "./label-zIzRH6-p.js";
import { u as useHotels, b as useRoomCategories, S as Skeleton } from "./skeleton-D7NChjGL.js";
import { u as useCreateBooking, a as useInitiatePayment, b as useVerifyPayment } from "./useBooking-Dn-jlroH.js";
import { u as ue } from "./index-DH9fHCZA.js";
import { U as User } from "./user-BbU5UWIf.js";
import { C as Check } from "./check-WnsaL5ry.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode);
const STEPS = [
  { id: 1, label: "Select Room", icon: Hotel },
  { id: 2, label: "Guest Details", icon: User },
  { id: 3, label: "Payment", icon: CreditCard }
];
function Booking() {
  var _a, _b;
  const search = useSearch({ from: "/public-layout/booking" });
  const navigate = useNavigate();
  const { data: hotels = [], isLoading: hotelsLoading } = useHotels();
  const [step, setStep] = reactExports.useState(1);
  const [form, setForm] = reactExports.useState({
    hotelId: search.hotelId ?? "",
    roomId: search.roomId ?? "",
    checkIn: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    checkOut: new Date(Date.now() + 864e5).toISOString().split("T")[0],
    guests: 1,
    guestName: "",
    guestEmail: "",
    guestPhone: "",
    specialRequests: ""
  });
  const selectedHotelId = form.hotelId ? BigInt(form.hotelId) : null;
  const { data: rooms = [], isLoading: roomsLoading } = useRoomCategories(selectedHotelId);
  const selectedRoom = rooms.find((r) => r.id.toString() === form.roomId);
  const nights = Math.max(
    1,
    Math.ceil(
      (new Date(form.checkOut).getTime() - new Date(form.checkIn).getTime()) / 864e5
    )
  );
  const totalAmount = selectedRoom ? Number(selectedRoom.basePricePerNight) * nights : 0;
  const createBooking = useCreateBooking();
  const initiatePayment = useInitiatePayment();
  const verifyPayment = useVerifyPayment();
  const handlePayment = async () => {
    var _a2;
    if (!form.hotelId || !form.roomId) {
      ue.error("Please select a hotel and room.");
      return;
    }
    try {
      const bookingInput = {
        hotelId: BigInt(form.hotelId),
        roomId: BigInt(form.roomId),
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        guestCount: BigInt(form.guests),
        guestName: form.guestName,
        guestEmail: form.guestEmail,
        guestPhone: form.guestPhone,
        specialRequests: form.specialRequests,
        totalAmount: BigInt(Math.round(totalAmount * 100))
      };
      const bookingId = await createBooking.mutateAsync(bookingInput);
      const orderJson = await initiatePayment.mutateAsync(bookingId);
      const order = JSON.parse(orderJson);
      const rzp = new window.Razorpay({
        key: order.key,
        order_id: order.id,
        amount: order.amount,
        currency: order.currency,
        name: "EliteStay Hospitality",
        description: `Booking at ${((_a2 = hotels.find((h) => h.id.toString() === form.hotelId)) == null ? void 0 : _a2.name) ?? "EliteStay"}`,
        prefill: {
          name: form.guestName,
          email: form.guestEmail,
          contact: form.guestPhone
        },
        theme: { color: "#b8941f" },
        handler: async (response) => {
          try {
            await verifyPayment.mutateAsync({
              bookingId,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              razorpaySignature: response.razorpay_signature
            });
            navigate({
              to: "/booking/confirmation",
              search: { bookingId: bookingId.toString() }
            });
          } catch {
            ue.error("Payment verification failed. Please contact support.");
          }
        }
      });
      rzp.open();
    } catch (_err) {
      ue.error("Booking failed. Please try again.");
    }
  };
  const step1Valid = !!form.hotelId && !!form.roomId && !!form.checkIn && !!form.checkOut && new Date(form.checkOut) > new Date(form.checkIn);
  const step2Valid = !!form.guestName && !!form.guestEmail && !!form.guestPhone;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl md:text-3xl font-bold text-primary mb-6", children: "Complete Your Booking" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0", "data-ocid": "booking.steps", children: STEPS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-smooth ${step === s.id ? "bg-accent text-accent-foreground" : step > s.id ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`,
            "data-ocid": `booking.step.${s.id}`,
            children: [
              step > s.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { size: 14 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: s.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: s.id })
            ]
          }
        ),
        i < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-px w-6 md:w-12 mx-1 ${step > s.id ? "bg-primary/30" : "bg-border"}`
          }
        )
      ] }, s.id)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 max-w-3xl", children: [
      step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "booking.step1_panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-primary", children: "Select Hotel & Room" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Hotel" }),
          hotelsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              value: form.hotelId,
              onChange: (e) => setForm({ ...form, hotelId: e.target.value, roomId: "" }),
              className: "w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "booking.hotel_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "— Select a hotel —" }),
                hotels.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: h.id.toString(), children: h.name }, h.id.toString()))
              ]
            }
          )
        ] }),
        form.hotelId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Room Type" }),
          roomsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              value: form.roomId,
              onChange: (e) => setForm({ ...form, roomId: e.target.value }),
              className: "w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "booking.room_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "— Select a room —" }),
                rooms.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: r.id.toString(), children: [
                  r.name,
                  " — ₹",
                  Number(r.basePricePerNight).toLocaleString(),
                  "/night"
                ] }, r.id.toString()))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Check-in" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "date",
                value: form.checkIn,
                min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
                onChange: (e) => setForm({ ...form, checkIn: e.target.value }),
                className: "mt-1",
                "data-ocid": "booking.checkin_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Check-out" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "date",
                value: form.checkOut,
                min: form.checkIn,
                onChange: (e) => setForm({ ...form, checkOut: e.target.value }),
                className: "mt-1",
                "data-ocid": "booking.checkout_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Guests" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: form.guests,
              onChange: (e) => setForm({ ...form, guests: Number(e.target.value) }),
              className: "w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "booking.guests_select",
              children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: n, children: [
                n,
                " guest",
                n > 1 ? "s" : ""
              ] }, n))
            }
          )
        ] }),
        selectedRoom && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-accent/10 border border-accent/30 rounded-xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm font-medium text-primary mb-1", children: [
            selectedRoom.name,
            " • ",
            nights,
            " night",
            nights > 1 ? "s" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-2xl font-bold text-accent", children: [
            "₹",
            totalAmount.toLocaleString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: "Total estimated amount" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            disabled: !step1Valid,
            onClick: () => setStep(2),
            className: "bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8",
            "data-ocid": "booking.next_step1_button",
            children: "Continue to Guest Details"
          }
        )
      ] }),
      step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "booking.step2_panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-primary", children: "Guest Details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Full Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.guestName,
              onChange: (e) => setForm({ ...form, guestName: e.target.value }),
              placeholder: "Rahul Sharma",
              className: "mt-1",
              "data-ocid": "booking.guest_name_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Email Address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "email",
              value: form.guestEmail,
              onChange: (e) => setForm({ ...form, guestEmail: e.target.value }),
              placeholder: "rahul@company.com",
              className: "mt-1",
              "data-ocid": "booking.guest_email_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Phone Number" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "tel",
              value: form.guestPhone,
              onChange: (e) => setForm({ ...form, guestPhone: e.target.value }),
              placeholder: "+91 98765 43210",
              className: "mt-1",
              "data-ocid": "booking.guest_phone_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
            "Special Requests",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "(optional)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              value: form.specialRequests,
              onChange: (e) => setForm({ ...form, specialRequests: e.target.value }),
              placeholder: "e.g. High floor room, extra towels, early check-in…",
              rows: 3,
              className: "w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-sm resize-none focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "booking.special_requests_textarea"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-4 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium text-primary mb-2", children: "Booking Summary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-1 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Hotel:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: (_a = hotels.find((h) => h.id.toString() === form.hotelId)) == null ? void 0 : _a.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Room:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: selectedRoom == null ? void 0 : selectedRoom.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Check-in:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: form.checkIn }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Check-out:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: form.checkOut }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Nights:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: nights }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary", children: "Total:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-accent", children: [
              "₹",
              totalAmount.toLocaleString()
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: () => setStep(1),
              className: "px-6",
              "data-ocid": "booking.back_step2_button",
              children: "Back"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              disabled: !step2Valid,
              onClick: () => setStep(3),
              className: "bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8",
              "data-ocid": "booking.next_step2_button",
              children: "Proceed to Payment"
            }
          )
        ] })
      ] }),
      step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "booking.step3_panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-primary", children: "Confirm & Pay" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Guest:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: form.guestName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Email:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: form.guestEmail }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Phone:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: form.guestPhone }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Hotel:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: (_b = hotels.find((h) => h.id.toString() === form.hotelId)) == null ? void 0 : _b.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Room:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: selectedRoom == null ? void 0 : selectedRoom.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Dates:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
              form.checkIn,
              " → ",
              form.checkOut
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Guests:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: form.guests })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-3 flex justify-between font-display", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary", children: "Total Amount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-bold text-accent", children: [
              "₹",
              totalAmount.toLocaleString()
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-accent/10 border border-accent/30 rounded-lg p-3 flex items-center gap-2 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 14, className: "text-accent shrink-0" }),
          "Secure payment powered by Razorpay. Cards, UPI, Net Banking and Wallets accepted."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: () => setStep(2),
              className: "px-6",
              "data-ocid": "booking.back_step3_button",
              children: "Back"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              onClick: handlePayment,
              disabled: createBooking.isPending || initiatePayment.isPending,
              className: "bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8",
              "data-ocid": "booking.pay_now_button",
              children: createBooking.isPending || initiatePayment.isPending ? "Processing…" : `Pay ₹${totalAmount.toLocaleString()}`
            }
          )
        ] })
      ] })
    ] })
  ] });
}
export {
  Booking as default
};
