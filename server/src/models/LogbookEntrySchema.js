import mongoose from "mongoose";

const LogbookEntrySchema = new mongoose.Schema(
  {
    internship: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "internship",
      required: true,
      index: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "student",
      required: true,
    },
    date: { type: Date, required: true, index: true },
    hours: { type: Number, default: 0 },
    tasks: [
      {
        title: String,
        description: String,
        taskTags: [String],
        attachments: [{ fileId: String, filename: String }],
      },
    ],
    supervisorComments: String,
    facultyComments: String,
    approved: { type: Boolean, default: false },
    geoLocation: { lat: Number, lon: Number }, // optional
    submissionMethod: {
      type: String,
      enum: ["mobile", "web", "bulk"],
      default: "mobile",
    },
  },
  { timestamps: true }
);

LogbookEntrySchema.index({ internship: 1, date: 1 });

export const LogbookEntry = mongoose.model("logbookentry", LogbookEntrySchema);
