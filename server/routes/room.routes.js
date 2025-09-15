import express from "express";
import upload from "../middlewares/uploadMiddleware.js";
import { checkUserAuth } from "../middlewares/authMiddleware.js";
import { createRoom, getOwnerRooms, getRooms, toggleRoomAvailability } from "../controllers/room.controller.js";

const roomRouter = express.Router();

roomRouter.post('/', upload.array("images", 4), checkUserAuth, createRoom);
roomRouter.get('/', getRooms);
roomRouter.get('/owner', checkUserAuth, getOwnerRooms);
roomRouter.post('/toggle-availability', checkUserAuth, toggleRoomAvailability);

export default roomRouter;