
import {
  createNotification as createNotificationService,
  fetchNotification as fetchNotificationService,
  updateNotification as updateNotificationService,
  deleteNotification as deleteNotificationService
} from "../services/NotificationService.js";

// CREATE
export const createNotification = async (req, res) => {
  const result = await createNotificationService(req.body);

  return res.status(201).json({
    data: result,
    message: "Notification Added Successfully"
  });
};

// FETCH
export const fetchNotification = async (req, res) => {
  const result = await fetchNotificationService(req.body.userId ?? req.query.userId);

  return res.status(200).json(result);
};

// UPDATE
export const updateNotification = async (req, res) => {
  const { notificationId, ...notificationData } = req.body;

  const result = await updateNotificationService(
    notificationId,
    notificationData,
    req.body.userId
  );

  return res.status(200).json({
    data: result,
    message: "Notification updated successfully"
  });
};

// DELETE
export const deleteNotification = async (req, res) => {
  const result = await deleteNotificationService(
    req.body.notificationId,
    req.body.userId
  );

  return res.status(200).json({
    data: result,
    message: "Notification Deleted"
  });
};

// import {
//   createNotification as createNotificationService,
//   fetchNotification as fetchNotificationService,
//   updateNotification as updateNotificationService,
//   deleteNotification as deleteNotificationService
// } from "../services/NotificationService.js";

// // CREATE
// export const createNotification = async (req, res) => {
//   const result = await createNotificationService(req.body);

//   return res.status(201).json({
//     data: result,
//     message: "Notification Added Successfully"
//   });
// };

// // FETCH
// export const fetchNotification = async (req, res) => {
//   const result = await fetchNotificationService(req.body.userId);

//   return res.status(200).json(result);
// };

// // UPDATE
// export const updateNotification = async (req, res) => {
//   const { notificationId, ...notificationData } = req.body;

//   const result = await updateNotificationService(
//     notificationId,
//     notificationData,
//     req.body.userId
//   );

//   return res.status(200).json({
//     data: result,
//     message: "Notification updated successfully"
//   });
// };

// // DELETE
// export const deleteNotification = async (req, res) => {
//   const result = await deleteNotificationService(
//     req.body.notificationId,
//     req.body.userId
//   );

//   return res.status(200).json({
//     data: result,
//     message: "Notification Deleted"
//   });
// };
