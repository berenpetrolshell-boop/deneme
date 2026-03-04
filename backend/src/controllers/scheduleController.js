import { Schedule } from '../models/Schedule.js';

export async function listSchedules(req, res, next) {
  try {
    const docs = await Schedule.find().populate('slots.content').sort({ updatedAt: -1 });
    res.json(docs);
  } catch (err) {
    next(err);
  }
}

export async function createSchedule(req, res, next) {
  try {
    const doc = await Schedule.create(req.body);
    res.status(201).json(doc);
  } catch (err) {
    next(err);
  }
}

export async function updateSchedule(req, res, next) {
  try {
    const doc = await Schedule.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!doc) return res.status(404).json({ message: 'Schedule not found' });
    res.json(doc);
  } catch (err) {
    next(err);
  }
}

export async function deleteSchedule(req, res, next) {
  try {
    const doc = await Schedule.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Schedule not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
