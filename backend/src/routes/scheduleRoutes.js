import { Router } from 'express';
import {
  createSchedule,
  deleteSchedule,
  listSchedules,
  updateSchedule
} from '../controllers/scheduleController.js';

const router = Router();

router.get('/', listSchedules);
router.post('/', createSchedule);
router.put('/:id', updateSchedule);
router.delete('/:id', deleteSchedule);

export default router;
