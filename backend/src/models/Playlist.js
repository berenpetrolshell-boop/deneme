import mongoose from 'mongoose';

const PlaylistItemSchema = new mongoose.Schema(
  {
    content: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Content',
      required: true
    },
    order: { type: Number, default: 0 },
    transition: {
      type: String,
      enum: ['cut', 'fade', 'slide'],
      default: 'cut'
    }
  },
  { _id: false }
);

const PlaylistSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    tags: [{ type: String, trim: true }],
    items: [PlaylistItemSchema],
    assignedSchedules: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Schedule' }],
    syncMode: {
      type: String,
      enum: ['none', 'videowall', 'group-sync'],
      default: 'none'
    }
  },
  { timestamps: true }
);

export const Playlist = mongoose.model('Playlist', PlaylistSchema);
