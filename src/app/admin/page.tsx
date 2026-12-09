import { cookies } from 'next/headers';
import AdminDashboard from '@/components/admin/AdminDashboard';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const configured = process.env.ADMIN_PASSWORD;
  let initialAuthenticated = true;

  if (configured) {
    const cookieStore = await cookies();
    const token = cookieStore.get('designium_admin_auth')?.value;
    initialAuthenticated = token === configured;
  }

  return <AdminDashboard initialAuthenticated={initialAuthenticated} />;
}
