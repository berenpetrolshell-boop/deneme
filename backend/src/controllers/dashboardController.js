import { getDashboardMetrics } from '../services/dashboardService.js';

export async function dashboardSummary(req, res, next) {
  try {
    const metrics = await getDashboardMetrics();
    res.json(metrics);
  } catch (err) {
    next(err);
  }
}
