import express from "express";
import { checkAvailabilityAPI, createBooking, getHotelBookings, getUserBookings } from "../controllers/booking.controller.js";
import { checkUserAuth } from '../middlewares/authMiddleware.js';


const bookingRouter = express.Router();

bookingRouter.post('/check-availability', checkAvailabilityAPI);

bookingRouter.post('/book', checkUserAuth, createBooking);

bookingRouter.get('/user', checkUserAuth, getUserBookings);

bookingRouter.get('/hotel', checkUserAuth, getHotelBookings);

// bookingRouter.post('/stripe-payment', checkUserAuth, stripePayment);

export default bookingRouter;
