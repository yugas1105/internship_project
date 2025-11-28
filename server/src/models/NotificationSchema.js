import mongoose from "mongoose";

const NotificationSchema = new mongoose.Schema({
  to: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true, index: true },
  type: String,
  title: String,
  body: String,
  data: mongoose.Schema.Types.Mixed,
  read: { type: Boolean, default: false },
  channel: { type: String, enum: ['inapp','email','sms','push'], default: 'inapp' }
}, { timestamps: true });

export const Notification = mongoose.model("notification", NotificationSchema);

