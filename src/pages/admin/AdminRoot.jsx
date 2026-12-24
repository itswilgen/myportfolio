import { Outlet } from "react-router-dom";
import { AuthProvider } from "../../contexts/AuthContext";

// Loads Supabase for admin pages only, so visitors never download or contact it.
export default function AdminRoot() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}
