import { Router } from "express";

import {
  createBooking,
  getBookings,
  getBookingById,
  updateBookingStatus
} from "../controllers/booking.controller.js";

const router = Router();

router.post("/", createBooking);

router.get("/", getBookings);

router.get("/:id", getBookingById);

router.patch("/:id/status", updateBookingStatus);

export default router;