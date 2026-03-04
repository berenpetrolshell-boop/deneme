import mongoose from 'mongoose';

const ContentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['image', 'video', 'html'],
      required: true
    },
    sourceUrl: { type: String, required: true },
    durationSec: { type: Number, default: 10, min: 1 },
    htmlBody: { type: String },
    tags: [{ type: String, trim: true }],
    metadata: {
      resolution: { type: String },
      sizeBytes: { type: Number },
      checksum: { type: String }
    },
    status: {
      type: String,
      enum: ['draft', 'ready', 'archived'],
      default: 'ready'
    }
  },
  { timestamps: true }
);

export const Content = mongoose.model('Content', ContentSchema);
