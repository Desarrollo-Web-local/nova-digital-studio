import type { Metadata } from "next";
import AdminApp from "@/components/admin/AdminApp";

export const metadata: Metadata = {
  title: "Panel de administración | Nova Digital Studio",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminApp />;
}
