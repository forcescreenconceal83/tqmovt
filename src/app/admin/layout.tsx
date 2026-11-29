// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from 'react';
import AdminNav from './AdminNav';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AdminNav />
      {children}
    </>
  );
}
