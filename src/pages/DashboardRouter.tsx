import { Navigate } from 'react-router-dom';
import { useRole } from '@/hooks/useRole';
import { useAuth } from '@/contexts/AuthContext';
import Dashboard from '@/pages/Dashboard';
import AdmissionsDashboard from '@/pages/admissions/Dashboard';
import { Button } from '@/components/ui/button';
import { Clock, LogOut, RefreshCw } from 'lucide-react';

function PendingStaffScreen() {
  const { signOut, user, refreshRoles } = useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md rounded-2xl border border-border/70 bg-card p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600">
          <Clock className="h-6 w-6" />
        </div>

        <h1 className="mt-4 text-xl font-semibold">Role Assignment Pending</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your faculty/staff account ({user?.email}) is registered. Once the Super Admin
          assigns your role, your workspace will appear here.
        </p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <Button
            variant="outline"
            onClick={() => refreshRoles()}
            className="gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh Role
          </Button>
          <Button
            variant="ghost"
            onClick={() => signOut()}
            className="gap-2 text-destructive hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function DashboardRouter() {
  const {
    loading,
    isSuperAdmin,
    isPlacementCell,
    isAdmissionsCell,
    isEventAdmin,
    isStudent,
    isPendingStaff,
  } = useRole();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading dashboard...
      </div>
    );
  }

  if (isSuperAdmin) return <Navigate to="/super-admin/dashboard" replace />;
  if (isPlacementCell) return <Navigate to="/placement-admin/dashboard" replace />;
  if (isAdmissionsCell) return <AdmissionsDashboard />;
  if (isEventAdmin) return <Navigate to="/admin/dashboard" replace />;
  if (isPendingStaff) return <PendingStaffScreen />;
  if (isStudent) return <Dashboard />;

  return <Navigate to="/auth" replace />;
}
