import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useEvents } from '@/hooks/useEvents';
import { useJobPostings } from '@/hooks/usePlacements';
import { useAuth } from '@/contexts/AuthContext';
import {
  Calendar,
  Briefcase,
  Users,
  ArrowRight,
  Search,
  MapPin,
  Clock,
  CheckCircle2,
  Lock,
  ShieldCheck,
} from 'lucide-react';

type HubTab = 'events' | 'placements';

const topicTags = [
  'Events',
  'Placements',
  'Campus Activities',
  'Role-Based Access',
];

const previewEvents = [
  {
    id: 'preview-1',
    title: 'Annual Tech & Innovation Sprint',
    description: 'Campus sessions, schedules, and activity highlights.',
    status: 'upcoming',
    start_date: null,
    venue: 'Main Auditorium',
  },
  {
    id: 'preview-2',
    title: 'Campus Cultural Showcase',
    description: 'Cultural programs, venues, and event overview.',
    status: 'upcoming',
    start_date: null,
    venue: 'Central Amphitheatre',
  },
  {
    id: 'preview-3',
    title: 'Inter-Department Sports Meet',
    description: 'Sports schedules, venues, and campus updates.',
    status: 'active',
    start_date: null,
    venue: 'Sports Complex',
  },
];

const previewJobs = [
  {
    id: 'preview-job-1',
    title: 'Software & Engineering Openings',
    description: 'Company listings and campus drive overview.',
    job_type: 'Campus Drive',
    location: 'On-Campus / Hybrid',
    companies: { name: 'Partner Recruiters' },
  },
  {
    id: 'preview-job-2',
    title: 'Operations & Analytics Roles',
    description: 'Open position summaries and drive schedules.',
    job_type: 'Drive Listing',
    location: 'Campus Portal',
    companies: { name: 'Hiring Partners' },
  },
  {
    id: 'preview-job-3',
    title: 'Internship & Graduate Tracks',
    description: 'Active placement postings and portal updates.',
    job_type: 'Placement Portal',
    location: 'Hybrid',
    companies: { name: 'Campus Cell' },
  },
];

const features = [
  {
    icon: Calendar,
    title: 'Event Management',
    description:
      'Discover campus events, schedules, venues, and activity updates in one place.',
    points: [
      'Browse upcoming and active events',
      'Inspect event details and venues',
      'Organized sub-event structure',
    ],
  },
  {
    icon: Briefcase,
    title: 'Placement Portal',
    description:
      'Access job postings, company details, and placement updates cleanly.',
    points: [
      'View active hiring listings',
      'Check role and company info',
      'Centralized placement tracking',
    ],
  },
  {
    icon: Users,
    title: 'Role-Based Access',
    description:
      'Structured access controls tailored to assigned account roles across the platform.',
    points: [
      'Authenticated account sign-in',
      'Role-aware dashboard routing',
      'Administrative oversight tools',
    ],
  },
];

const Index = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: events = [], isLoading: eventsLoading } = useEvents();
  const { data: jobs = [], isLoading: jobsLoading } = useJobPostings();

  const [activeTab, setActiveTab] = useState<HubTab>('events');
  const [searchText, setSearchText] = useState('');

  const liveUpcomingEvents = events.filter(
    (e) => e.status === 'upcoming' || e.status === 'active'
  );
  const displayedEvents = (
    liveUpcomingEvents.length > 0 ? liveUpcomingEvents : previewEvents
  ).slice(0, 3);

  const displayedJobs = (jobs.length > 0 ? jobs : previewJobs).slice(0, 3);

  const handleSearchAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      const trimmed = searchText.trim();
      const destination = activeTab === 'placements' ? '/placements' : '/events';
      navigate(
        trimmed ? `${destination}?q=${encodeURIComponent(trimmed)}` : destination
      );
      return;
    }
    navigate('/auth');
  };

  const scrollToOverview = () => {
    document
      .getElementById('campus-overview')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#f8f9fd] text-[#0B193D]">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#0B193D]/10 blur-3xl" />
        <div className="absolute -right-24 top-36 h-96 w-96 rounded-full bg-[#6D28D9]/15 blur-3xl" />
      </div>

      <header className="sticky top-0 z-20 h-16 border-b border-[#6D28D9]/10 bg-[#f8f9fd]/85 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1440px] items-center px-4 sm:px-8 lg:px-10">
          <nav className="flex w-full items-center justify-between gap-4">
            <Link to="/" className="group flex shrink-0 items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#6D28D9]/20 bg-white p-1 shadow-xs transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/campus-hub-logo.png"
                  alt="CampusHub Logo"
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </div>
              <span className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                <span className="text-[#0B193D]">Campus</span>
                <span className="bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] bg-clip-text text-transparent">
                  Hub
                </span>
              </span>
            </Link>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              {user ? (
                <Button
                  className="rounded-xl bg-gradient-to-r from-[#0B193D] to-[#6D28D9] px-4 text-white shadow-md hover:opacity-95"
                  asChild
                >
                  <Link to="/dashboard">Dashboard</Link>
                </Button>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    className="rounded-xl px-3.5 text-[#0B193D] hover:bg-[#6D28D9]/10 hover:text-[#5B21B6] sm:px-4"
                    asChild
                  >
                    <Link to="/auth">Sign In</Link>
                  </Button>
                  <Button
                    className="rounded-xl bg-gradient-to-r from-[#0B193D] to-[#6D28D9] px-4 text-white shadow-md transition-all hover:opacity-95 sm:px-5"
                    asChild
                  >
                    <Link to="/auth?tab=signup">Get Started</Link>
                  </Button>
                </>
              )}
            </div>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10">
        <section className="flex min-h-[calc(100vh-4rem)] flex-col justify-center py-6 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#6D28D9]/20 bg-white/90 px-4 py-1 text-xs font-medium text-[#5B21B6] shadow-xs">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Authenticated Campus Portal</span>
          </div>

          <h1 className="mx-auto mt-4 max-w-5xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#0B193D] sm:text-6xl lg:text-7xl">
            Your Campus,
            <span className="bg-gradient-to-r from-[#0B193D] via-[#5B21B6] to-[#7C3AED] bg-clip-text text-transparent">
              {' '}
              One Platform
            </span>
          </h1>

          <p className="mx-auto mt-3.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base lg:text-lg">
            Manage college events, placements, and campus workflows in one
            organized place.
          </p>

          <form
            onSubmit={handleSearchAction}
            className="mx-auto mt-5 flex w-full max-w-3xl flex-col gap-2 rounded-2xl border border-[#6D28D9]/20 bg-white p-2 shadow-lg shadow-[#0B193D]/5 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D28D9]" />
              <Input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder={
                  activeTab === 'placements'
                    ? 'Preview roles, companies, drives...'
                    : 'Preview events, fests, venues...'
                }
                className="border-0 bg-transparent pl-10 text-[#0B193D] placeholder:text-[#64748B] shadow-none focus-visible:ring-0"
              />
            </div>
            <Button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-[#0B193D] to-[#6D28D9] px-5 text-white hover:opacity-95"
            >
              {user ? 'Continue' : 'Sign In to Access'}
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </form>

          <div className="mx-auto mt-3.5 flex max-w-3xl flex-wrap items-center justify-center gap-2">
            {topicTags.map((label) => (
              <span
                key={label}
                className="select-none rounded-full border border-[#6D28D9]/20 bg-[#6D28D9]/5 px-3.5 py-1 text-xs font-medium text-[#4C1D95]"
              >
                {label}
              </span>
            ))}
          </div>

          <div className="mt-4 flex justify-center">
            <Button
              size="lg"
              variant="outline"
              type="button"
              onClick={scrollToOverview}
              className="rounded-xl border-[#6D28D9]/25 bg-white px-6 text-[#0B193D] shadow-xs hover:border-[#6D28D9] hover:bg-[#6D28D9]/5"
            >
              Preview Highlights
            </Button>
          </div>

          <div className="mx-auto mt-6 grid w-full max-w-4xl grid-cols-2 gap-4 rounded-2xl border border-[#6D28D9]/20 bg-white/90 p-4 text-center shadow-sm backdrop-blur-sm sm:gap-6">
            <div>
              <p className="font-display text-2xl font-bold text-[#5B21B6] sm:text-3xl">
                {eventsLoading
                  ? '3+'
                  : liveUpcomingEvents.length || events.length || '3+'}
              </p>
              <p className="mt-0.5 text-xs text-[#475569] sm:text-sm">
                Campus Events
              </p>
            </div>
            <div className="border-l border-[#6D28D9]/15">
              <p className="font-display text-2xl font-bold text-[#5B21B6] sm:text-3xl">
                {jobsLoading ? '3+' : jobs.length || '3+'}
              </p>
              <p className="mt-0.5 text-xs text-[#475569] sm:text-sm">
                Placement Listings
              </p>
            </div>
          </div>
        </section>

        <section id="campus-overview" className="py-10">
          <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0B193D] sm:text-3xl">
                Campus Overview
              </h2>
              <p className="text-sm text-[#475569]">
                Read-only preview — sign in to access full portals
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-[#6D28D9]/20 bg-[#6D28D9]/5 p-1">
              <button
                type="button"
                onClick={() => setActiveTab('events')}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
                  activeTab === 'events'
                    ? 'bg-white text-[#5B21B6] shadow-xs'
                    : 'text-[#475569] hover:text-[#0B193D]'
                }`}
              >
                Events
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('placements')}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
                  activeTab === 'placements'
                    ? 'bg-white text-[#5B21B6] shadow-xs'
                    : 'text-[#475569] hover:text-[#0B193D]'
                }`}
              >
                Placements
              </button>
            </div>
          </div>

          {activeTab === 'events' ? (
            <div className="grid gap-6 md:grid-cols-3">
              {displayedEvents.map((ev) => (
                <Card
                  key={ev.id}
                  className="flex flex-col justify-between border-[#6D28D9]/15 bg-white shadow-xs transition hover:-translate-y-1 hover:border-[#6D28D9]/40 hover:shadow-lg"
                >
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <Badge
                        variant="secondary"
                        className="bg-[#6D28D9]/10 capitalize text-[#5B21B6]"
                      >
                        {ev.status || 'upcoming'}
                      </Badge>
                      {ev.start_date && (
                        <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                          <Clock className="h-3.5 w-3.5" />
                          {new Date(ev.start_date).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <CardTitle className="line-clamp-1 text-xl text-[#0B193D]">
                      {ev.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2 text-[#475569]">
                      {ev.description || 'Campus event overview.'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between pt-2 text-xs text-[#64748B]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#6D28D9]" />
                      {ev.venue || 'Campus Venue'}
                    </span>
                    {!user && (
                      <span className="inline-flex items-center gap-1 font-medium text-[#5B21B6]">
                        <Lock className="h-3 w-3" />
                        Sign in required
                      </span>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {displayedJobs.map((job) => (
                <Card
                  key={job.id}
                  className="flex flex-col justify-between border-[#6D28D9]/15 bg-white shadow-xs transition hover:-translate-y-1 hover:border-[#6D28D9]/40 hover:shadow-lg"
                >
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <Badge
                        variant="outline"
                        className="border-[#6D28D9]/30 text-[#0B193D]"
                      >
                        {job.companies?.name || 'Campus Recruiter'}
                      </Badge>
                      {job.job_type && (
                        <span className="text-xs font-medium text-[#6D28D9]">
                          {job.job_type}
                        </span>
                      )}
                    </div>
                    <CardTitle className="line-clamp-1 text-xl text-[#0B193D]">
                      {job.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2 text-[#475569]">
                      {job.description || 'Placement listing overview.'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between pt-2 text-xs text-[#64748B]">
                    <span>{job.location || 'Campus Portal'}</span>
                    {!user && (
                      <span className="inline-flex items-center gap-1 font-medium text-[#5B21B6]">
                        <Lock className="h-3 w-3" />
                        Sign in required
                      </span>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        <section className="py-14">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-bold text-[#0B193D] sm:text-4xl">
              Everything You Need
            </h2>
            <p className="mt-2 text-[#475569]">
              Core tools for campus events, placements, and access control
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className="group border-[#6D28D9]/15 bg-white/95 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#6D28D9]/40 hover:shadow-xl"
                >
                  <CardHeader>
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B193D]/10 to-[#6D28D9]/15 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6 text-[#5B21B6]" />
                    </div>
                    <CardTitle className="text-xl text-[#0B193D]">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-[#475569]">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2.5 text-sm text-[#475569]">
                      {feature.points.map((point) => (
                        <li key={point} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6D28D9]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#6D28D9]/15 bg-white/80 py-7 backdrop-blur-sm">
        <div className="mx-auto max-w-[1440px] px-4 text-center text-sm text-[#475569] sm:px-8 lg:px-10">
          <p>© 2026 CampusHub. Built for campus communities.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
