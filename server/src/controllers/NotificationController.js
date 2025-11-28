import { Notification } from "../models/NotificationSchema.js";

const createNotification = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Notification.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Notification Added Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchNotification = async (req, res) => {
  try {
    let result = await Notification.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateNotification = async (req, res) => {
  try {
    const { notificationId, ...notificationData } = req.body;

    const result = await Notification.findByIdAndUpdate(
      notificationId,
      { $set: notificationData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      data: result,
      message: "Notification updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Updating Notification",
      error: error.message,
    });
  }
};

let deleteNotification = async (req, res) => {
  try {
    let { notificationId } = req.body;
    let result = await Notification.findByIdAndDelete({
      _id: notificationId,
    });
    res.status(200).json({
      message: "Notifications Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

export {createNotification, fetchNotification, updateNotification,deleteNotification}