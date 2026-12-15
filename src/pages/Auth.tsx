import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import {
  Mail,
  Lock,
  User,
  ArrowLeft,
  ShieldCheck,
  Eye,
  EyeOff,
  Check,
  X,
} from 'lucide-react';
import { z } from 'zod';

const emailSchema = z
  .string()
  .trim()
  .min(1, 'Email is required')
  .email('Please enter a valid email address');

const nameSchema = z
  .string()
  .trim()
  .min(2, 'Full name must be at least 2 characters')
  .max(100, 'Full name must be under 100 characters');

const signInPasswordSchema = z
  .string()
  .min(1, 'Password is required')
  .refine((val) => val.trim().length > 0, {
    message: 'Password cannot be blank or spaces only',
  })
  .refine((val) => !/\s/.test(val), {
    message: 'Password cannot contain spaces',
  });

const signUpPasswordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password is too long')
  .refine((val) => val.trim().length > 0, {
    message: 'Password cannot be blank or spaces only',
  })
  .refine((val) => !/\s/.test(val), {
    message: 'Password cannot contain spaces',
  })
  .refine((val) => /[a-z]/.test(val), {
    message: 'Include at least one lowercase letter',
  })
  .refine((val) => /[A-Z]/.test(val), {
    message: 'Include at least one uppercase letter',
  })
  .refine((val) => /\d/.test(val), {
    message: 'Include at least one number',
  })
  .refine((val) => /[^A-Za-z0-9]/.test(val), {
    message: 'Include at least one special character (!@#$%^&*)',
  });

const Auth = () => {
  const [searchParams] = useSearchParams();
  const initialTab =
    searchParams.get('tab') === 'signup' ? 'signup' : 'signin';

  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>(initialTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isStaffSignup, setIsStaffSignup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { user, signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'signup' || tabParam === 'signin') {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const handlePasswordChange = (value: string) => {
    // Strip any whitespace immediately so blank/space characters cannot be typed
    const sanitized = value.replace(/\s+/g, '');
    setPassword(sanitized);
  };

  const handlePasswordKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === ' ') {
      e.preventDefault();
    }
  };

  const passwordChecks = [
    {
      label: 'No blank spaces',
      passed: password.length > 0 && !/\s/.test(password),
    },
    {
      label: 'At least 8 characters',
      passed: password.length >= 8,
    },
    {
      label: 'Uppercase & lowercase letter',
      passed: /[a-z]/.test(password) && /[A-Z]/.test(password),
    },
    {
      label: 'Number & special character',
      passed: /\d/.test(password) && /[^A-Za-z0-9]/.test(password),
    },
  ];

  const passedCount = passwordChecks.filter((c) => c.passed).length;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanEmail = email.trim();
    const cleanPassword = password.replace(/\s+/g, '');

    const emailResult = emailSchema.safeParse(cleanEmail);
    if (!emailResult.success) {
      toast({
        title: 'Invalid Email',
        description: emailResult.error.errors[0].message,
        variant: 'destructive',
      });
      return;
    }

    const passwordResult = signInPasswordSchema.safeParse(cleanPassword);
    if (!passwordResult.success) {
      toast({
        title: 'Invalid Password',
        description: passwordResult.error.errors[0].message,
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    const { error } = await signIn(cleanEmail, cleanPassword);
    setIsLoading(false);

    if (error) {
      toast({
        title: 'Sign In Failed',
        description:
          error.message || 'Invalid credentials. Please check your details.',
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: 'Welcome back',
      description: 'Signed in to CampusHub.',
    });
    navigate('/dashboard', { replace: true });
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPassword = password.replace(/\s+/g, '');

    const nameResult = nameSchema.safeParse(cleanName);
    if (!nameResult.success) {
      toast({
        title: 'Invalid Name',
        description: nameResult.error.errors[0].message,
        variant: 'destructive',
      });
      return;
    }

    const emailResult = emailSchema.safeParse(cleanEmail);
    if (!emailResult.success) {
      toast({
        title: 'Invalid Email',
        description: emailResult.error.errors[0].message,
        variant: 'destructive',
      });
      return;
    }

    const passwordResult = signUpPasswordSchema.safeParse(cleanPassword);
    if (!passwordResult.success) {
      toast({
        title: 'Weak or Invalid Password',
        description: passwordResult.error.errors[0].message,
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    const { error } = await signUp(cleanEmail, cleanPassword, cleanName, {
      account_type: isStaffSignup ? 'staff' : 'student',
    });
    setIsLoading(false);

    if (error) {
      toast({
        title: 'Sign Up Failed',
        description:
          error.message || 'Could not create account. Please try again.',
        variant: 'destructive',
      });
      return;
    }

    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session?.user?.id) {
      await supabase
        .from('profiles')
        .upsert(
          { id: session.user.id, full_name: cleanName },
          { onConflict: 'id' }
        )
        .select();
    }

    toast({
      title: 'Account Created',
      description: isStaffSignup
        ? 'Your faculty/staff account is pending Super Admin role assignment.'
        : 'Your CampusHub account is ready.',
    });
    setIsStaffSignup(false);
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#f8f9fd] px-4 py-6 text-[#0B193D] sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#0B193D]/10 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#6D28D9]/15 blur-3xl" />
      </div>

      <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#0B193D] transition hover:bg-[#6D28D9]/10 hover:text-[#5B21B6]"
        >
          <ArrowLeft className="h-4 w-4 text-[#6D28D9]" />
          <span>Back to Home</span>
        </Link>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#6D28D9]/20 bg-white/90 px-3 py-1 text-xs font-medium text-[#5B21B6] shadow-xs">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Role-Protected Access</span>
        </div>
      </header>

      <main className="my-auto flex w-full items-center justify-center py-6">
        <Card className="w-full max-w-md rounded-3xl border border-[#6D28D9]/20 bg-white/95 shadow-xl shadow-[#0B193D]/5 backdrop-blur-sm">
          <CardHeader className="space-y-2 pb-4 text-center">
            <Link
              to="/"
              className="mx-auto flex items-center justify-center gap-2.5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#6D28D9]/20 bg-white p-1.5 shadow-xs">
                <img
                  src="/campus-hub-logo.png"
                  alt="CampusHub Logo"
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </div>
            </Link>

            <CardTitle className="font-display text-2xl font-bold tracking-tight text-[#0B193D] sm:text-3xl">
              <span>Campus</span>
              <span className="bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] bg-clip-text text-transparent">
                Hub
              </span>
            </CardTitle>

            <CardDescription className="text-sm text-[#475569]">
              Sign in to access your assigned campus workspace
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-1">
            <Tabs
              value={activeTab}
              onValueChange={(val) => {
                  setActiveTab(val === 'signup' ? 'signup' : 'signin');
                  setPassword('');
                  setIsStaffSignup(false);
                }}
              className="w-full"
            >
              <TabsList className="grid h-11 w-full grid-cols-2 rounded-xl border border-[#6D28D9]/15 bg-[#6D28D9]/5 p-1">
                <TabsTrigger
                  value="signin"
                  className="rounded-lg text-sm font-semibold text-[#475569] data-[state=active]:bg-white data-[state=active]:text-[#5B21B6] data-[state=active]:shadow-xs"
                >
                  Sign In
                </TabsTrigger>
                <TabsTrigger
                  value="signup"
                  className="rounded-lg text-sm font-semibold text-[#475569] data-[state=active]:bg-white data-[state=active]:text-[#5B21B6] data-[state=active]:shadow-xs"
                >
                  Sign Up
                </TabsTrigger>
              </TabsList>

              <TabsContent value="signin" className="mt-5 space-y-4">
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="signin-email"
                      className="text-sm font-medium text-[#0B193D]"
                    >
                      Email
                    </Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D28D9]" />
                      <Input
                        id="signin-email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-11 rounded-xl border-[#6D28D9]/20 bg-[#f8f9fd]/70 pl-10 text-[#0B193D] placeholder:text-[#64748B] focus-visible:border-[#6D28D9] focus-visible:bg-white focus-visible:ring-[#6D28D9]/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="signin-password"
                      className="text-sm font-medium text-[#0B193D]"
                    >
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D28D9]" />
                      <Input
                        id="signin-password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="No blank spaces"
                        value={password}
                        onKeyDown={handlePasswordKeyDown}
                        onChange={(e) => handlePasswordChange(e.target.value)}
                        required
                        className="h-11 rounded-xl border-[#6D28D9]/20 bg-[#f8f9fd]/70 pl-10 pr-10 text-[#0B193D] placeholder:text-[#64748B] focus-visible:border-[#6D28D9] focus-visible:bg-white focus-visible:ring-[#6D28D9]/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? 'Hide password' : 'Show password'
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#5B21B6]"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>



                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="mt-2 h-11 w-full rounded-xl bg-gradient-to-r from-[#0B193D] to-[#6D28D9] text-sm font-semibold text-white shadow-md transition hover:opacity-95">
                    {isLoading ? 'Signing In...' : 'Sign In'}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup" className="mt-5 space-y-4">
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="signup-name"
                      className="text-sm font-medium text-[#0B193D]"
                    >
                      Full Name
                    </Label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D28D9]" />
                      <Input
                        id="signup-name"
                        type="text"
                        placeholder="Your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        className="h-11 rounded-xl border-[#6D28D9]/20 bg-[#f8f9fd]/70 pl-10 text-[#0B193D] placeholder:text-[#64748B] focus-visible:border-[#6D28D9] focus-visible:bg-white focus-visible:ring-[#6D28D9]/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="signup-email"
                      className="text-sm font-medium text-[#0B193D]"
                    >
                      Email
                    </Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D28D9]" />
                      <Input
                        id="signup-email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-11 rounded-xl border-[#6D28D9]/20 bg-[#f8f9fd]/70 pl-10 text-[#0B193D] placeholder:text-[#64748B] focus-visible:border-[#6D28D9] focus-visible:bg-white focus-visible:ring-[#6D28D9]/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="signup-password"
                      className="text-sm font-medium text-[#0B193D]"
                    >
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D28D9]" />
                      <Input
                        id="signup-password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Min 8 chars, no spaces"
                        value={password}
                        onKeyDown={handlePasswordKeyDown}
                        onChange={(e) => handlePasswordChange(e.target.value)}
                        required
                        className="h-11 rounded-xl border-[#6D28D9]/20 bg-[#f8f9fd]/70 pl-10 pr-10 text-[#0B193D] placeholder:text-[#64748B] focus-visible:border-[#6D28D9] focus-visible:bg-white focus-visible:ring-[#6D28D9]/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? 'Hide password' : 'Show password'
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#5B21B6]"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <div className="mt-2 rounded-xl border border-[#6D28D9]/15 bg-[#f8f9fd] p-3">
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="font-medium text-[#475569]">
                          Password Security
                        </span>
                        <span className="font-semibold text-[#5B21B6]">
                          {passedCount}/4 checks
                        </span>
                      </div>
                      <div className="mb-2.5 grid grid-cols-4 gap-1.5">
                        {[1, 2, 3, 4].map((step) => (
                          <div
                            key={step}
                            className={`h-1.5 rounded-full transition-colors ${
                              passedCount >= step
                                ? 'bg-gradient-to-r from-[#0B193D] to-[#6D28D9]'
                                : 'bg-[#6D28D9]/15'
                            }`}
                          />
                        ))}
                      </div>
                      <ul className="space-y-1 text-xs">
                        {passwordChecks.map((item) => (
                          <li
                            key={item.label}
                            className={`flex items-center gap-1.5 ${
                              item.passed ? 'text-[#0B193D]' : 'text-[#64748B]'
                            }`}
                          >
                            {item.passed ? (
                              <Check className="h-3.5 w-3.5 text-[#5B21B6]" />
                            ) : (
                              <X className="h-3.5 w-3.5 text-[#94A3B8]" />
                            )}
                            <span>{item.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>



                  <div className="flex items-start space-x-2.5 rounded-xl border border-[#6D28D9]/20 bg-[#f8f9fd] p-3">
                    <input
                      id="staff-signup"
                      type="checkbox"
                      checked={isStaffSignup}
                      onChange={(e) => setIsStaffSignup(e.target.checked)}
                      disabled={isLoading}
                      className="mt-0.5 h-4 w-4 cursor-pointer rounded border-[#6D28D9]/40 accent-[#6D28D9]"
                    />
                    <div className="space-y-0.5 leading-tight">
                      <Label
                        htmlFor="staff-signup"
                        className="cursor-pointer text-sm font-medium text-[#0B193D]"
                      >
                        Registering as Faculty / Staff
                      </Label>
                      <p className="text-xs text-[#64748B]">
                        Workspace stays locked until Super Admin assigns your role.
                      </p>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="mt-2 h-11 w-full rounded-xl bg-gradient-to-r from-[#0B193D] to-[#6D28D9] text-sm font-semibold text-white shadow-md transition hover:opacity-95"
                  >
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>

      <footer className="text-center text-xs text-[#64748B]">
        © 2026 CampusHub. Authenticated access only.
      </footer>
    </div>
  );
};

export default Auth;
