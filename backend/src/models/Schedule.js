import mongoose from 'mongoose';

const SlotSchema = new mongoose.Schema(
  {
    content: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Content',
      required: true
    },
    startsAt: { type: Date, required: true },
    endsAt: { type: Date, required: true },
    zone: { type: String, default: 'main' },
    order: { type: Number, default: 0 }
  },
  { _id: false }
);

const ScheduleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    targetTags: [{ type: String, trim: true }],
    deviceGroups: [{ type: String, trim: true }],
    dragDropLayout: {
      columns: { type: Number, default: 1 },
      rows: { type: Number, default: 1 }
    },
    slots: [SlotSchema],
    recurrence: {
      type: String,
      enum: ['none', 'daily', 'weekly', 'monthly'],
      default: 'none'
    },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Schedule = mongoose.model('Schedule', ScheduleSchema);
