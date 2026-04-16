const express = require("express");
const bookingController = require("../controllers/bookingController");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// POST /api/bookings — create a booking (authenticated users)
router.post("/", protect, bookingController.createBooking);

// GET /api/bookings/my — current user's bookings
router.get("/my", protect, bookingController.myBookings);

// GET /api/bookings/slots?serviceId=&date= — available slots for a service on a date
router.get("/slots", bookingController.availableSlots);

// PATCH /api/bookings/:id/cancel — cancel own booking
router.patch("/:id/cancel", protect, bookingController.cancelBooking);

// GET /api/bookings — admin: all bookings
router.get("/", protect, adminOnly, bookingController.getAllBookings);

// PATCH /api/bookings/:id/status — admin: update status
router.patch("/:id/status", protect, adminOnly, bookingController.updateStatus);

module.exports = router;
