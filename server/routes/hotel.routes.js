import express from "express";
import { checkUserAuth } from "../middlewares/authMiddleware.js";
import { registerHotel } from "../controllers/hotel.controller.js";

const hotelRouter =  express.Router();

hotelRouter.post('/', checkUserAuth, registerHotel);

export default hotelRouter;