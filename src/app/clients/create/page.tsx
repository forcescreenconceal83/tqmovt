// free signals: https://194-242-56-10.sslip.io/m/gh
import { redirect } from 'next/navigation';

export default function CreateClientRedirect() {
  redirect('/invoices?tab=clients');
}
