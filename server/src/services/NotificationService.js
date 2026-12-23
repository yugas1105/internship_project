
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { Notification } from "../models/NotificationSchema.js";
import { User } from "../models/UserSchema.js";

import { AppError } from "../utils/AppError.js";

const validateId = (id, fieldName = "ID") => {
  if (!id || !isObjectId(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};

const NOTIFICATION_CHANNELS = [
  "inapp",
  "email",
  "sms",
  "push"
];

// CREATE NOTIFICATION
export const createNotification = async (data) => {
  const {
    to,
    type,
    title,
    body,
    data: notificationData,
    channel
  } = data;

  if (!to || !title || !body) {
    throw new AppError(
      "Recipient, title and body are required",
      400
    );
  }

  validateId(to, "recipient ID");

  const recipient = await User.findOne({
    _id: to,
    softDeleted: { $ne: true }
  });

  if (!recipient) {
    throw new AppError("Notification recipient not found", 404);
  }

  if (channel && !NOTIFICATION_CHANNELS.includes(channel)) {
    throw new AppError("Invalid notification channel", 400);
  }

  const notification = await Notification.create({
    to,
    type,
    title,
    body,
    data: notificationData,
    channel: channel || "inapp"
  });

  return notification;
};

// FETCH NOTIFICATIONS
export const fetchNotification = async (userId) => {
  validateId(userId, "userId");

  return Notification.find({ to: userId })
    .sort({ createdAt: -1 });
};

// UPDATE NOTIFICATION
export const updateNotification = async (notificationId, data, userId) => {
  validateId(notificationId, "notificationId");
  validateId(userId, "userId");

  const updateData = {};

  if (data.read !== undefined) {
    if (typeof data.read !== "boolean") {
      throw new AppError("read must be a boolean", 400);
    }

    updateData.read = data.read;
  }

  if (Object.keys(updateData).length === 0) {
    throw new AppError("No valid notification fields provided", 400);
  }

  const notification = await Notification.findOneAndUpdate(
    {
      _id: notificationId,
      to: userId
    },
    { $set: updateData },
    {
      new: true,
      runValidators: true
    }
  );

  if (!notification) {
    throw new AppError("Notification not found", 404);
  }

  return notification;
};

// DELETE NOTIFICATION
export const deleteNotification = async (notificationId, userId) => {
  validateId(notificationId, "notificationId");
  validateId(userId, "userId");

  const notification = await Notification.findOneAndDelete({
    _id: notificationId,
    to: userId
  });

  if (!notification) {
    throw new AppError("Notification not found", 404);
  }

  return notification;
};

// import mongoose from "mongoose";

// import { Notification } from "../models/NotificationSchema.js";
// import { User } from "../models/UserSchema.js";

// import { AppError } from "../utils/AppError.js";

// const validateId = (id, fieldName = "ID") => {
//   if (!id || !mongoose.Types.ObjectId.isValid(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };

// const NOTIFICATION_CHANNELS = [
//   "inapp",
//   "email",
//   "sms",
//   "push"
// ];

// // CREATE NOTIFICATION
// export const createNotification = async (data) => {
//   const {
//     to,
//     type,
//     title,
//     body,
//     data: notificationData,
//     channel
//   } = data;

//   if (!to || !title || !body) {
//     throw new AppError(
//       "Recipient, title and body are required",
//       400
//     );
//   }

//   validateId(to, "recipient ID");

//   const recipient = await User.findOne({
//     _id: to,
//     softDeleted: { $ne: true }
//   });

//   if (!recipient) {
//     throw new AppError("Notification recipient not found", 404);
//   }

//   if (channel && !NOTIFICATION_CHANNELS.includes(channel)) {
//     throw new AppError("Invalid notification channel", 400);
//   }

//   const notification = await Notification.create({
//     to,
//     type,
//     title,
//     body,
//     data: notificationData,
//     channel: channel || "inapp"
//   });

//   return notification;
// };

// // FETCH NOTIFICATIONS
// export const fetchNotification = async (userId) => {
//   validateId(userId, "userId");

//   return Notification.find({ to: userId })
//     .sort({ createdAt: -1 });
// };

// // UPDATE NOTIFICATION
// export const updateNotification = async (notificationId, data, userId) => {
//   validateId(notificationId, "notificationId");
//   validateId(userId, "userId");

//   const updateData = {};

//   if (data.read !== undefined) {
//     if (typeof data.read !== "boolean") {
//       throw new AppError("read must be a boolean", 400);
//     }

//     updateData.read = data.read;
//   }

//   if (Object.keys(updateData).length === 0) {
//     throw new AppError("No valid notification fields provided", 400);
//   }

//   const notification = await Notification.findOneAndUpdate(
//     {
//       _id: notificationId,
//       to: userId
//     },
//     { $set: updateData },
//     {
//       new: true,
//       runValidators: true
//     }
//   );

//   if (!notification) {
//     throw new AppError("Notification not found", 404);
//   }

//   return notification;
// };

// // DELETE NOTIFICATION
// export const deleteNotification = async (notificationId, userId) => {
//   validateId(notificationId, "notificationId");
//   validateId(userId, "userId");

//   const notification = await Notification.findOneAndDelete({
//     _id: notificationId,
//     to: userId
//   });

//   if (!notification) {
//     throw new AppError("Notification not found", 404);
//   }

//   return notification;
// };
