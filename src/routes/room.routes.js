import { Router } from "express";

import {
  createRoom,
  getRooms,
  getRoomById,
  updateRoom,
  deleteRoom,
  checkAvailability
} from "../controllers/room.controller.js";

const router = Router();

router.post("/", createRoom);
router.get("/", getRooms);
router.get("/:id", getRoomById);
router.put("/:id", updateRoom);
router.delete("/:id", deleteRoom);

router.get("/:id/availability", checkAvailability);

export default router;