import express from "express"
import { bookingController } from "./booking.controller";

const router = express.Router()

router.post('/bookings',bookingController.addBookings)

router.get ('/bookings', bookingController.getAllBookings)

export const bookingsRoutes = router;