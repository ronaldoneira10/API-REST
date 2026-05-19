import mongoose from "mongoose";

const memberSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true
    },

    plan: {
      type: String,
      enum: ["basic", "pro", "enterprise"],
      required: true
    },

    activo: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Member", memberSchema);