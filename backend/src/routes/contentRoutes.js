import { Router } from 'express';
import {
  createContent,
  deleteContent,
  getContent,
  listContents,
  updateContent
} from '../controllers/contentController.js';

const router = Router();

router.get('/', listContents);
router.post('/', createContent);
router.get('/:id', getContent);
router.put('/:id', updateContent);
router.delete('/:id', deleteContent);

export default router;
