import express from "express"
import { bookingController } from "./booking.controller";
import auth from "../../middleware/auth";

const router = express.Router()

router.post('/bookings', auth("admin", "customer"),bookingController.addBookings)

router.get ('/bookings', bookingController.getBookings)

router.put(
  "/:bookingId",
  auth("admin", "customer"),
  bookingController.updateBookings
);

export const bookingsRoutes = router;