// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { requireAdminPage } from '@/lib/auth/admin-guard';
import FundraisersReview from './FundraisersReview';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Fundraiser review · Admin · CoinPay',
  robots: { index: false, follow: false },
};

export default async function AdminFundraisersPage() {
  await requireAdminPage('/admin/fundraisers');
  return <FundraisersReview />;
}
