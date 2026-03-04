import mongoose from 'mongoose';

const DeviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    serialNumber: { type: String, required: true, unique: true },
    location: { type: String, default: '' },
    tags: [{ type: String, trim: true }],
    groups: [{ type: String, trim: true }],
    status: {
      type: String,
      enum: ['online', 'offline', 'warning', 'maintenance'],
      default: 'offline'
    },
    playerVersion: { type: String, default: '1.0.0' },
    lastHeartbeatAt: { type: Date },
    sync: {
      videoWallGroupId: { type: String },
      tileIndex: { type: Number },
      totalTiles: { type: Number, default: 1 }
    },
    remoteState: {
      power: { type: String, enum: ['on', 'off'], default: 'on' },
      volume: { type: Number, default: 50, min: 0, max: 100 },
      brightness: { type: Number, default: 50, min: 0, max: 100 }
    }
  },
  { timestamps: true }
);

export const Device = mongoose.model('Device', DeviceSchema);
