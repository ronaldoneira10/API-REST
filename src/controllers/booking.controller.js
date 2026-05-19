import Booking from "../models/Booking.js";

export const createBooking = async (req, res) => {
  try {
    const {
      fechaInicio,
      fechaFin,
      room
    } = req.body;

    const conflict = await Booking.findOne({
      room,
      estado: "confirmed",
      $or: [
        {
          fechaInicio: { $lt: fechaFin },
          fechaFin: { $gt: fechaInicio }
        }
      ]
    });

    if (conflict) {
      return res.status(400).json({
        message: "La sala ya está reservada en ese horario"
      });
    }

    const booking = await Booking.create(req.body);

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBookings = async (req, res) => {
  try {
    const filters = {};

    if (req.query.status) {
      filters.estado = req.query.status;
    }

    if (req.query.roomId) {
      filters.room = req.query.roomId;
    }

    const bookings = await Booking.find(filters)
      .populate("member")
      .populate("room");

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("member")
      .populate("room");

    if (!booking) {
      return res.status(404).json({
        message: "Booking no encontrado"
      });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        estado: req.body.estado
      },
      { new: true }
    );

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};