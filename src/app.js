import express from "express";
import cors from "cors";
import morgan from "morgan";

import memberRoutes from "./routes/member.routes.js";
import roomRoutes from "./routes/room.routes.js";
import bookingRoutes from "./routes/booking.routes.js";

import errorHandler from "./middlewares/error.middleware.js";

const app = express();


app.use(cors());

app.use(morgan("dev"));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
  res.json({
    message: "API Coworking funcionando correctamente"
  });
});

app.use("/api/members", memberRoutes);

app.use("/api/rooms", roomRoutes);

app.use("/api/bookings", bookingRoutes);


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Ruta no encontrada"
  });
});


app.use(errorHandler);


export default app;