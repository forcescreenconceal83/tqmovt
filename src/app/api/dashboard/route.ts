// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { GET as getDashboardStats } from './stats/route';

/**
 * GET /api/dashboard
 * Backward-compatible alias for /api/dashboard/stats
 */
export const GET = getDashboardStats;
