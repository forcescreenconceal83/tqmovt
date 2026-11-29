// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { FinanceOwnerSwitcher } from './FinanceOwnerSwitcher';

export default function FinancesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <FinanceOwnerSwitcher />
      {children}
    </>
  );
}
