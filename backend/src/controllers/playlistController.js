import { Playlist } from '../models/Playlist.js';

export async function listPlaylists(req, res, next) {
  try {
    const docs = await Playlist.find()
      .populate('items.content')
      .populate('assignedSchedules')
      .sort({ updatedAt: -1 });
    res.json(docs);
  } catch (err) {
    next(err);
  }
}

export async function createPlaylist(req, res, next) {
  try {
    const doc = await Playlist.create(req.body);
    res.status(201).json(doc);
  } catch (err) {
    next(err);
  }
}

export async function getPlaylistForPlayer(req, res, next) {
  try {
    const doc = await Playlist.findById(req.params.id).populate('items.content');
    if (!doc) return res.status(404).json({ message: 'Playlist not found' });

    const payload = {
      id: doc.id,
      name: doc.name,
      syncMode: doc.syncMode,
      generatedAt: new Date().toISOString(),
      items: doc.items
        .sort((a, b) => a.order - b.order)
        .map((item) => ({
          id: item.content.id,
          type: item.content.type,
          sourceUrl: item.content.sourceUrl,
          durationSec: item.content.durationSec,
          htmlBody: item.content.htmlBody,
          transition: item.transition
        }))
    };

    res.json(payload);
  } catch (err) {
    next(err);
  }
}
