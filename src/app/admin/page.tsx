import { AdminPanel } from "@/components/admin/AdminPanel";

export const metadata = {
  title: "Admin — The Gallery",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPanel />;
}
