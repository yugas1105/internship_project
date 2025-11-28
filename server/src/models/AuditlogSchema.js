import mongoose from "mongoose";

const AuditLogSchema = new mongoose.Schema({
  actor: { type: mongoose.Schema.Types.ObjectId, ref: 'user' },
  actorRole: String,
  action: String,
  resourceType: String,
  resourceId: mongoose.Schema.Types.ObjectId,
  details: mongoose.Schema.Types.Mixed,
  ip: String,
  userAgent: String,
  createdAt: { type: Date, default: Date.now }
});
AuditLogSchema.index({ resourceType: 1, resourceId: 1, createdAt: -1 });

export const Auditlog = mongoose.model("auditlog", AuditLogSchema);
