import express from "express";
import { createNotification, deleteNotification, fetchNotification, updateNotification } from "../controllers/NotificationController.js";

const notificationRouter = express.Router();

notificationRouter.post("/createnotification", createNotification);
notificationRouter.get("/fetchnotification", fetchNotification);
notificationRouter.delete("/deletenotification", deleteNotification);
notificationRouter.put("/updatenotification", updateNotification);

export { notificationRouter };
