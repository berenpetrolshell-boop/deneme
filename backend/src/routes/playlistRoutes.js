import { Router } from 'express';
import {
  createPlaylist,
  getPlaylistForPlayer,
  listPlaylists
} from '../controllers/playlistController.js';

const router = Router();

router.get('/', listPlaylists);
router.post('/', createPlaylist);
router.get('/:id/player', getPlaylistForPlayer);

export default router;
