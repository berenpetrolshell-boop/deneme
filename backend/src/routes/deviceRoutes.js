import { Router } from 'express';
import {
  controlDevice,
  createDevice,
  heartbeat,
  listDevices,
  updateDevice
} from '../controllers/deviceController.js';

const router = Router();

router.get('/', listDevices);
router.post('/', createDevice);
router.put('/:id', updateDevice);
router.post('/:id/heartbeat', heartbeat);
router.post('/:id/control', controlDevice);

export default router;
