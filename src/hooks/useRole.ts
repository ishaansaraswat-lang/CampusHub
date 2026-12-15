import { useAuth } from '@/contexts/AuthContext';
import type { AppRole } from '@/types/database';

export function useRole() {
  const { roles, loading } = useAuth();

  const hasRole = (role: AppRole): boolean => roles.includes(role);
  const hasAnyRole = (checkRoles: AppRole[]): boolean =>
    checkRoles.some((role) => roles.includes(role));

  const isPendingStaff = hasRole('pending_staff');
  const isStudent = hasRole('student');
  const isEventAdmin = hasRole('event_admin');
  const isPlacementCell = hasRole('placement_cell');
  const isAdmissionsCell = hasRole('admissions_cell');
  const isSuperAdmin = hasRole('super_admin');

  const getPrimaryRole = (): AppRole | null => {
    if (isSuperAdmin) return 'super_admin';
    if (isPlacementCell) return 'placement_cell';
    if (isAdmissionsCell) return 'admissions_cell';
    if (isEventAdmin) return 'event_admin';
    if (isStudent) return 'student';
    if (isPendingStaff) return 'pending_staff';
    return null;
  };

  return {
    roles,
    loading,
    hasRole,
    hasAnyRole,
    isPendingStaff,
    isStudent,
    isEventAdmin,
    isPlacementCell,
    isAdmissionsCell,
    isSuperAdmin,
    getPrimaryRole,
  };
}
