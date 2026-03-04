import { Device } from '../models/Device.js';

export async function listDevices(req, res, next) {
  try {
    const query = {};
    if (req.query.status) query.status = req.query.status;
    if (req.query.tag) query.tags = req.query.tag;
    const docs = await Device.find(query).sort({ updatedAt: -1 });
    res.json(docs);
  } catch (err) {
    next(err);
  }
}

export async function createDevice(req, res, next) {
  try {
    const doc = await Device.create(req.body);
    res.status(201).json(doc);
  } catch (err) {
    next(err);
  }
}

export async function updateDevice(req, res, next) {
  try {
    const doc = await Device.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!doc) return res.status(404).json({ message: 'Device not found' });
    res.json(doc);
  } catch (err) {
    next(err);
  }
}

export async function heartbeat(req, res, next) {
  try {
    const doc = await Device.findByIdAndUpdate(
      req.params.id,
      {
        status: 'online',
        lastHeartbeatAt: new Date()
      },
      { new: true }
    );
    if (!doc) return res.status(404).json({ message: 'Device not found' });
    res.json({ ok: true, device: doc });
  } catch (err) {
    next(err);
  }
}

export async function controlDevice(req, res, next) {
  try {
    const { power, volume, brightness } = req.body;
    const payload = {};
    if (power) payload['remoteState.power'] = power;
    if (volume !== undefined) payload['remoteState.volume'] = volume;
    if (brightness !== undefined) payload['remoteState.brightness'] = brightness;

    const doc = await Device.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true
    });

    if (!doc) return res.status(404).json({ message: 'Device not found' });

    res.json({
      message: 'Control command queued',
      device: doc
    });
  } catch (err) {
    next(err);
  }
}
