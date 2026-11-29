// free signals: https://194-242-56-10.sslip.io/m/gh
'use client';

import { WebWalletProvider } from '@/components/web-wallet/WalletContext';

export default function WebWalletLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <WebWalletProvider>{children}</WebWalletProvider>;
}
