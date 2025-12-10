import mongoose from "mongoose";

const ROLES = ['student','faculty','college','industry','govt'];

const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      index: true,
      unique: true,
      match: [/\S+@\S+\.\S+/, "Invalid email format"],
    },
    password: { type: String }, // null for SSO or invited users
    role: { type: String, enum: ROLES, required: true, index: true },
    name: { type: String, required: true },
    phone: { 
      type: String , 
      minlength: [10],
    },
    profileImage: { type: String, default:null },
    verified: { type: Boolean, default: false }, // identity verified by college/govt
    // college: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "college",
    //   index: true,
    // }, // optional
    meta: { type: mongoose.Schema.Types.Mixed }, // store oauth/provider ids, lastLoginIP, preferences
    softDeleted: { type: Boolean, default: false },
    twoFA: {
      enabled: { type: Boolean, default: false },
      method: { type: String }, // 'sms','email','authenticator'
    },
    FCMToken:{type: String, default: ""}
  },
  { timestamps: true }
);

export const User = mongoose.model("user", UserSchema);
