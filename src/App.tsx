import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const Index = lazy(() => import("./pages/Index"));
const Auth = lazy(() => import("./pages/Auth"));
const DashboardRouter = lazy(() => import("./pages/DashboardRouter"));
const Profile = lazy(() => import("./pages/Profile"));
const Events = lazy(() => import("./pages/Events"));
const EventDetail = lazy(() => import("./pages/EventDetail"));
const Placements = lazy(() => import("./pages/Placements"));
const PlacementDetail = lazy(() => import("./pages/PlacementDetail"));
const MyEvents = lazy(() => import("./pages/MyEvents"));
const MyApplications = lazy(() => import("./pages/MyApplications"));
const NotFound = lazy(() => import("./pages/NotFound"));

const AttendanceCheckIn = lazy(() => import("./pages/attendance/CheckIn"));
const AttendanceAnalytics = lazy(() => import("./pages/event-admin/AttendanceAnalytics"));

const AdmissionsManagement = lazy(() => import("./pages/admissions/Management"));
const AdmissionsDashboard = lazy(() => import("./pages/admissions/Dashboard"));
const AdmissionsAnalytics = lazy(() => import("./pages/admissions/Analytics"));

const SuperAdminDashboard = lazy(() => import("./pages/super-admin/Dashboard"));
const SuperAdminEvents = lazy(() => import("./pages/super-admin/EventsManagement"));
const SuperAdminEventForm = lazy(() => import("./pages/super-admin/EventForm"));
const SuperAdminSubEvents = lazy(() => import("./pages/super-admin/SubEventsManagement"));
const SuperAdminCoordinators = lazy(() => import("./pages/super-admin/CoordinatorsManagement"));
const SuperAdminUsers = lazy(() => import("./pages/super-admin/UsersManagement"));
const SuperAdminSettings = lazy(() => import("./pages/super-admin/Settings"));
const PlacementOverview = lazy(() => import("./pages/super-admin/PlacementOverview"));
const AdmissionsOverview = lazy(() => import("./pages/super-admin/AdmissionsOverview"));
const Student360 = lazy(() => import("./pages/super-admin/Student360"));

const PlacementAdminDashboard = lazy(() => import("./pages/placement-admin/Dashboard"));
const PlacementAdminCompanies = lazy(() => import("./pages/placement-admin/CompaniesManagement"));
const PlacementAdminJobs = lazy(() => import("./pages/placement-admin/JobPostingsManagement"));
const PlacementAdminApplications = lazy(() => import("./pages/placement-admin/ApplicationsManagement"));
const PlacementAdminResults = lazy(() => import("./pages/placement-admin/ResultsManagement"));
const PlacementAdminStatistics = lazy(() => import("./pages/placement-admin/Statistics"));

const EventAdminDashboard = lazy(() => import("./pages/event-admin/Dashboard"));
const EventAdminEvents = lazy(() => import("./pages/event-admin/EventsManagement"));
const EventAdminRegistrations = lazy(() => import("./pages/event-admin/RegistrationsManagement"));
const EventAdminResults = lazy(() => import("./pages/event-admin/ResultsManagement"));
const EventAdminGallery = lazy(() => import("./pages/event-admin/GalleryManagement"));
const EventAdminSubEvents = lazy(() => import("./pages/event-admin/SubEventsManagement"));
const EventAdminAttendance = lazy(() => import("./pages/event-admin/Attendance"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function RouteFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center text-sm text-muted-foreground">
      Loading...
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<RouteFallback />}>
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
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <SuperAdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/super-admin/events"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <SuperAdminEvents />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/super-admin/events/new"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <SuperAdminEventForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/super-admin/events/:id/edit"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <SuperAdminEventForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/super-admin/events/:id/sub-events"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <SuperAdminSubEvents />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/super-admin/events/:id/coordinators"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <SuperAdminCoordinators />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/super-admin/users"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <SuperAdminUsers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/super-admin/settings"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <SuperAdminSettings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/super-admin/placement"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <PlacementOverview />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/super-admin/admissions"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <AdmissionsOverview />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/super-admin/students"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <Student360 />
                  </ProtectedRoute>
                }
              />

              {/* Placement Admin Routes */}
              <Route
                path="/placement-admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["placement_cell"]}>
                    <PlacementAdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/placement-admin/companies"
                element={
                  <ProtectedRoute allowedRoles={["placement_cell"]}>
                    <PlacementAdminCompanies />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/placement-admin/jobs"
                element={
                  <ProtectedRoute allowedRoles={["placement_cell"]}>
                    <PlacementAdminJobs />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/placement-admin/applications"
                element={
                  <ProtectedRoute allowedRoles={["placement_cell"]}>
                    <PlacementAdminApplications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/placement-admin/results"
                element={
                  <ProtectedRoute allowedRoles={["placement_cell"]}>
                    <PlacementAdminResults />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/placement-admin/statistics"
                element={
                  <ProtectedRoute allowedRoles={["placement_cell"]}>
                    <PlacementAdminStatistics />
                  </ProtectedRoute>
                }
              />

              {/* Admissions Routes */}
              <Route
                path="/admissions/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["admissions_cell"]}>
                    <AdmissionsDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admissions/manage"
                element={
                  <ProtectedRoute allowedRoles={["admissions_cell"]}>
                    <AdmissionsManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admissions/analytics"
                element={
                  <ProtectedRoute allowedRoles={["admissions_cell"]}>
                    <AdmissionsAnalytics />
                  </ProtectedRoute>
                }
              />

              {/* Event Admin Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["event_admin"]}>
                    <EventAdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/events"
                element={
                  <ProtectedRoute allowedRoles={["event_admin"]}>
                    <EventAdminEvents />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/registrations"
                element={
                  <ProtectedRoute allowedRoles={["event_admin"]}>
                    <EventAdminRegistrations />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/results"
                element={
                  <ProtectedRoute allowedRoles={["event_admin"]}>
                    <EventAdminResults />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/gallery"
                element={
                  <ProtectedRoute allowedRoles={["event_admin"]}>
                    <EventAdminGallery />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/events/:eventId/attendance"
                element={
                  <ProtectedRoute allowedRoles={["event_admin"]}>
                    <EventAdminAttendance />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/events/:eventId/attendance/analytics"
                element={
                  <ProtectedRoute allowedRoles={["event_admin", "super_admin"]}>
                    <AttendanceAnalytics />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/events/:id/sub-events"
                element={
                  <ProtectedRoute allowedRoles={["event_admin"]}>
                    <EventAdminSubEvents />
                  </ProtectedRoute>
                }
              />
              <Route path="/attendance/check-in" element={<AttendanceCheckIn />} />

              {/* CATCH-ALL ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
