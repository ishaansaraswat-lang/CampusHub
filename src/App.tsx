import AttendanceCheckIn from "./pages/attendance/CheckIn";
import AttendanceAnalytics from "./pages/event-admin/AttendanceAnalytics";
import Student360 from "./pages/super-admin/Student360";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import DashboardRouter from "./pages/DashboardRouter";
import Profile from "./pages/Profile";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import Placements from "./pages/Placements";
import AdmissionsManagement from "./pages/admissions/Management";
import AdmissionsDashboard from "./pages/admissions/Dashboard";
import AdmissionsAnalytics from "./pages/admissions/Analytics";
import PlacementDetail from "./pages/PlacementDetail";
import SuperAdminDashboard from "./pages/super-admin/Dashboard";
import SuperAdminEvents from "./pages/super-admin/EventsManagement";
import SuperAdminEventForm from "./pages/super-admin/EventForm";
import SuperAdminSubEvents from "./pages/super-admin/SubEventsManagement";
import SuperAdminCoordinators from "./pages/super-admin/CoordinatorsManagement";
import SuperAdminUsers from "./pages/super-admin/UsersManagement";
import SuperAdminSettings from "./pages/super-admin/Settings";
import PlacementOverview from "./pages/super-admin/PlacementOverview";
import AdmissionsOverview from "./pages/super-admin/AdmissionsOverview";
import PlacementAdminDashboard from "./pages/placement-admin/Dashboard";
import PlacementAdminCompanies from "./pages/placement-admin/CompaniesManagement";
import PlacementAdminJobs from "./pages/placement-admin/JobPostingsManagement";
import PlacementAdminApplications from "./pages/placement-admin/ApplicationsManagement";
import PlacementAdminResults from "./pages/placement-admin/ResultsManagement";
import PlacementAdminStatistics from "./pages/placement-admin/Statistics";
import EventAdminDashboard from "./pages/event-admin/Dashboard";
import EventAdminEvents from "./pages/event-admin/EventsManagement";
import EventAdminRegistrations from "./pages/event-admin/RegistrationsManagement";
import EventAdminResults from "./pages/event-admin/ResultsManagement";
import EventAdminGallery from "./pages/event-admin/GalleryManagement";
import EventAdminSubEvents from "./pages/event-admin/SubEventsManagement";
import EventAdminAttendance from "./pages/event-admin/Attendance";
import MyEvents from "./pages/MyEvents";
import MyApplications from "./pages/MyApplications";
import NotFound from "./pages/NotFound";


const filterStudentOnlyRecords = <T extends Record<string, any>>(items: T[]): T[] => {
  if (!Array.isArray(items)) return [];

  const nonStudentRoles = new Set([
    'admin',
    'super_admin',
    'superadmin',
    'event_admin',
    'eventadmin',
    'placement_cell',
    'placementcell',
    'staff',
    'faculty',
    'moderator',
    'operator',
  ]);

  const hasRoleInfo = items.some((item) => {
    const r =
      item?.role ??
      item?.user_role ??
      item?.account_type ??
      item?.profile?.role ??
      (Array.isArray(item?.roles) ? item.roles[0] : undefined);
    return typeof r === 'string' && r.trim().length > 0;
  });

  return items.filter((item) => {
    const email = String(item?.email ?? item?.profiles?.email ?? '').toLowerCase();
    if (
      email.startsWith('superadmin@') ||
      email.startsWith('admin@') ||
      email.includes('+admin')
    ) {
      return false;
    }

    const rawRole =
      item?.role ??
      item?.user_role ??
      item?.account_type ??
      item?.profile?.role ??
      (Array.isArray(item?.roles) ? item.roles[0] : '');

    const normalizedRole = String(rawRole ?? '').trim().toLowerCase().replace(/[\s-]+/g, '_');

    if (normalizedRole) {
      if (nonStudentRoles.has(normalizedRole)) return false;
      return normalizedRole === 'student';
    }

    // Agar role field bilkul available nahi hai, toh tabhi allow karein jab role metadata exist na karta ho
    return !hasRoleInfo;
  });
};
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:slug" element={<EventDetail />} />
            <Route path="/placements" element={<Placements />} />
            <Route path="/placements/:id" element={<PlacementDetail />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardRouter />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/my-events"
              element={
                <ProtectedRoute>
                  <MyEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-applications"
              element={
                <ProtectedRoute>
                  <MyApplications />
                </ProtectedRoute>
              }
            />

            {/* Super Admin Routes */}
            <Route
              path="/super-admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                  <SuperAdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/events"
              element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                  <SuperAdminEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/events/new"
              element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                  <SuperAdminEventForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/events/:id/edit"
              element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                  <SuperAdminEventForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/events/:id/sub-events"
              element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                  <SuperAdminSubEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/events/:id/coordinators"
              element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                  <SuperAdminCoordinators />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/users"
              element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                  <SuperAdminUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/settings"
              element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                  <SuperAdminSettings />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/super-admin/placement"
              element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                  <PlacementOverview />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/admissions"
              element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                  <AdmissionsOverview />
                </ProtectedRoute>
              }
            />
            {/* Placement Admin Routes */}
            <Route
              path="/placement-admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['placement_cell']}>
                  <PlacementAdminDashboard />
                </ProtectedRoute>
              }
            />
            {/* Admissions Routes */}
            <Route
              path="/admissions/dashboard"
              element={
                <ProtectedRoute allowedRoles={['admissions_cell']}>
                  <AdmissionsDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admissions/manage"
              element={
                <ProtectedRoute allowedRoles={['admissions_cell']}>
                  <AdmissionsManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admissions/analytics"
              element={
                <ProtectedRoute allowedRoles={['admissions_cell']}>
                  <AdmissionsAnalytics />
                </ProtectedRoute>
              }
            />


            <Route
              path="/placement-admin/companies"
              element={
                <ProtectedRoute allowedRoles={['placement_cell']}>
                  <PlacementAdminCompanies />
                </ProtectedRoute>
              }
            />
            <Route
              path="/placement-admin/jobs"
              element={
                <ProtectedRoute allowedRoles={['placement_cell']}>
                  <PlacementAdminJobs />
                </ProtectedRoute>
              }
            />
            <Route
              path="/placement-admin/applications"
              element={
                <ProtectedRoute allowedRoles={['placement_cell']}>
                  <PlacementAdminApplications />
                </ProtectedRoute>
              }
            />
            <Route
              path="/placement-admin/results"
              element={
                <ProtectedRoute allowedRoles={['placement_cell']}>
                  <PlacementAdminResults />
                </ProtectedRoute>
              }
            />
            <Route
              path="/placement-admin/statistics"
              element={
                <ProtectedRoute allowedRoles={['placement_cell']}>
                  <PlacementAdminStatistics />
                </ProtectedRoute>
              }
            />

            {/* Event Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['event_admin']}>
                  <EventAdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/events"
              element={
                <ProtectedRoute allowedRoles={['event_admin']}>
                  <EventAdminEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/registrations"
              element={
                <ProtectedRoute allowedRoles={['event_admin']}>
                  <EventAdminRegistrations />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/results"
              element={
                <ProtectedRoute allowedRoles={['event_admin']}>
                  <EventAdminResults />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/gallery"
              element={
                <ProtectedRoute allowedRoles={['event_admin']}>
                  <EventAdminGallery />
                </ProtectedRoute>
              }
            />            <Route
              path="/admin/events/:eventId/attendance"
              element={
                <ProtectedRoute allowedRoles={['event_admin']}>
                  <EventAdminAttendance />
                </ProtectedRoute>
              }
            />
            <Route
  path="/attendance/check-in"
  element={<AttendanceCheckIn />}
/>
            
<Route path="/admin/events/:eventId/attendance/analytics" element={<ProtectedRoute allowedRoles={['event_admin','super_admin']}><AttendanceAnalytics /></ProtectedRoute>} />
<Route
              path="/admin/events/:id/sub-events"
              element={
                <ProtectedRoute allowedRoles={['event_admin']}>
                  <EventAdminSubEvents />
                </ProtectedRoute>
              }
            />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
                <Route
        path="/super-admin/students"
        element={
          <ProtectedRoute allowedRoles={['super_admin']}>
            <Student360 />
          </ProtectedRoute>
        }
      />
</Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;




























