import express from "express";
import { checkUserAuth } from "../middlewares/authMiddleware.js";
import { getUserData, storeRecentSearchedCities } from "../controllers/user.controller.js";

const userRouter = express.Router();

userRouter.get('/', checkUserAuth, getUserData);
userRouter.post('/store-recent-search', checkUserAuth, storeRecentSearchedCities );

export default userRouter;