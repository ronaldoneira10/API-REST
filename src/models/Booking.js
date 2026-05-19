import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    fechaInicio: {
      type: Date,
      required: true
    },

    fechaFin: {
      type: Date,
      required: true
    },

    estado: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending"
    },

    notas: String,

    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member",
      required: true
    },

    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true
    },

    costoTotal: Number
  },
  {
    timestamps: true
  }
);

bookingSchema.pre("save", async function (next) {
  if (this.fechaFin <= this.fechaInicio) {
    return next(
      new Error("La fecha de fin debe ser mayor a la fecha de inicio")
    );
  }

  const Room = mongoose.model("Room");

  const room = await Room.findById(this.room);

  const horas =
    (new Date(this.fechaFin) - new Date(this.fechaInicio)) /
    (1000 * 60 * 60);

  this.costoTotal = horas * room.precioHora;

  next();
});

export default mongoose.model("Booking", bookingSchema);