import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true
    },

    capacidad: {
      type: Number,
      required: true
    },

    tipo: {
      type: String,
      enum: ["private", "shared", "meeting_room"],
      required: true
    },

    precioHora: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Room", roomSchema);