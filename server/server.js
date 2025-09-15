import "dotenv/config"
import cors from 'cors';
import express from 'express';
import connectDB from './configs/db.js';
import userRouter from "./routes/user.routes.js";
import roomRouter from "./routes/room.routes.js";
import { clerkMiddleware } from '@clerk/express';
import hotelRouter from "./routes/hotel.routes.js";
import bookingRouter from "./routes/booking.routes.js";
import connectCloudinary from "./configs/cloudinary.js";
import clerkWebhooks from "./controllers/clerkWebhooks.js";
// import { stripeWebhooks } from "./controllers/stripeWebhooks.js";


connectDB();
connectCloudinary();

const PORT = process.env.PORT || 3000;

const app = express();

// Enable Cross Origin Resource Sharing
app.use(cors()); 

// API to listen to Stripe Webhooks
// app.post('/api/stripe', express.raw({type: 'application/json'}), stripeWebhooks);

app.use(express.json());
app.use(clerkMiddleware());
app.use("/api/clerk", clerkWebhooks); // API to listen Clerk Webhooks
app.use(express.urlencoded({extended : true}));


app.get("/", (req, res) => {
    res.send("API is working");
})
app.use("/api/user", userRouter);
app.use("/api/hotels", hotelRouter);
app.use("/api/rooms", roomRouter);
app.use("/api/bookings", bookingRouter)

app.listen(PORT, () => {
    console.log(`App is running on PORT: ${PORT}`);
});