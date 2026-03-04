import { Content } from '../models/Content.js';
import { Device } from '../models/Device.js';
import { Schedule } from '../models/Schedule.js';

export async function getDashboardMetrics() {
  const [totalContents, totalSchedules, onlineDevices, offlineDevices, warningDevices] =
    await Promise.all([
      Content.countDocuments(),
      Schedule.countDocuments({ isActive: true }),
      Device.countDocuments({ status: 'online' }),
      Device.countDocuments({ status: 'offline' }),
      Device.countDocuments({ status: 'warning' })
    ]);

  return {
    totalContents,
    totalSchedules,
    devices: {
      online: onlineDevices,
      offline: offlineDevices,
      warning: warningDevices
    }
  };
}
