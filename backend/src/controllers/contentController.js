import { Content } from '../models/Content.js';

export async function listContents(req, res, next) {
  try {
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    if (req.query.tag) filter.tags = req.query.tag;
    const items = await Content.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
}

export async function createContent(req, res, next) {
  try {
    const created = await Content.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function getContent(req, res, next) {
  try {
    const item = await Content.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Content not found' });
    res.json(item);
  } catch (err) {
    next(err);
  }
}

export async function updateContent(req, res, next) {
  try {
    const updated = await Content.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Content not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function deleteContent(req, res, next) {
  try {
    const deleted = await Content.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Content not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
