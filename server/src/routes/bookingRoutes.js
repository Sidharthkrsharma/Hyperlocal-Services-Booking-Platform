const express = require(
  "express"
);

const protect = require(
  "../middleware/authMiddleware"
);

const authorizeRoles = require(
  "../middleware/roleMiddleware"
);

const {
  createBooking,
  getCustomerBookings,
  getProviderBookings,
  updateBookingStatus,
  cancelBooking,
} = require(
  "../controllers/booking/bookingController"
);

const router =
  express.Router();


// CUSTOMER CREATE BOOKING
router.post(
  "/",

  protect,

  authorizeRoles(
    "customer"
  ),

  createBooking
);


// CUSTOMER BOOKINGS
router.get(
  "/customer",

  protect,

  authorizeRoles(
    "customer"
  ),

  getCustomerBookings
);


// PROVIDER BOOKINGS
router.get(
  "/provider",

  protect,

  authorizeRoles(
    "provider"
  ),

  getProviderBookings
);


// UPDATE STATUS
router.put(
  "/:id/status",

  protect,

  authorizeRoles(
    "provider",
    "admin"
  ),

  updateBookingStatus
);


// CANCEL BOOKING
router.put(
  "/:id/cancel",

  protect,

  cancelBooking
);

module.exports = router;