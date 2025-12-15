import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
  forCounterName: {
    type: String,
    required: true,
    unique: true
  },
  seq: {
    type: Number,
    default: 0   // Start from 0 so first becomes STU-00001
  }
});

export const Counter = mongoose.model("counter", counterSchema);
