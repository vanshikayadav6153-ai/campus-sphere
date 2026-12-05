import React, { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import statsService from '../services/statsService';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Repeat,
  Package,
  Clock,
  Coins,
  MapPin,
  Users,
  GraduationCap,
  BookOpen,
  ShoppingBag,
  RefreshCw,
  Lock,
  ChevronDown,
  Zap,
  Shield,
  MailCheck,
  Search,
  Handshake,
} from 'lucide-react';

function useCountUp(endVal, duration = 1200) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;
    const end = Number(endVal) || 0;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [endVal, duration]);

  return count;
}

function StatItem({ icon: Icon, value, label, suffix = '', iconClass }) {
  const animatedValue = useCountUp(value);
  return (
    <div className="text-center p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm hover:bg-white/[0.07] transition-colors">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mx-auto mb-2.5 border ${iconClass}`}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums tracking-tight">
        {animatedValue}
        {suffix}
      </div>
      <div className="text-[11px] font-medium text-slate-300 mt-1">{label}</div>
    </div>
  );
}

const FEATURES = [
  {
    icon: ShoppingBag,
    title: 'Buy and Sell',
    description:
      'Trade textbooks, lab coats, calculators, and hostel appliances directly with verified peers on campus.',
    gradient: 'from-[#4338CA] to-[#5B21B6]',
    badge: 'Marketplace',
  },
  {
    icon: RefreshCw,
    title: 'Rent and Reuse',
    description:
      'Rent drafters, irons, or exam gear per day instead of buying new—keeping usable utilities in circulation.',
    gradient: 'from-[#7C3AED] to-[#6D28D9]',
    badge: 'Circular Economy',
  },
  {
    icon: Repeat,
    title: 'Skill Barter',
    description:
      'Offer coding help, UI/UX reviews, or exam prep and learn new skills from seniors without spending cash.',
    gradient: 'from-[#06B6D4] to-[#0284C7]',
    badge: 'Peer Learning',
  },
  {
    icon: Coins,
    title: 'Campus Credits',
    description:
      'Settle skill sessions in Campus Credits with two-party escrow holds and an immutable audit ledger.',
    gradient: 'from-[#F59E0B] to-[#D97706]',
    badge: 'Escrow Ledger',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Campus Community',
    description:
      'Server-side institutional email gating ensures every profile belongs to a verified student on your campus.',
    gradient: 'from-[#10B981] to-[#059669]',
    badge: 'Domain Gated',
  },
  {
    icon: MapPin,
    title: 'Safe Campus Exchange',
    description:
      'Coordinate physical handovers at mapped, CCTV-monitored campus checkpoints like the Library or Main Gate.',
    gradient: 'from-[#4338CA] to-[#06B6D4]',
    badge: 'Mapped Zones',
  },
];

const STEPS = [
  {
    step: '01',
    icon: MailCheck,
    title: 'Verify institutional email',
    desc: 'Sign in with your verified campus email and receive 10 starting Campus Credits.',
  },
  {
    step: '02',
    icon: Lock,
    title: 'Access the student marketplace',
    desc: 'Enter a closed, campus-only ecosystem free from external spam and unknown sellers.',
  },
  {
    step: '03',
    icon: Search,
    title: 'Explore products and skills',
    desc: 'Filter hostel gear to buy or rent, or browse peer mentors offering skills per hour.',
  },
  {
    step: '04',
    icon: Coins,
    title: 'Exchange using Campus Credits',
    desc: 'Book sessions with escrow-protected credits that release only after mutual confirmation.',
  },
  {
    step: '05',
    icon: Handshake,
    title: 'Connect safely within campus',
    desc: 'Meet at verified campus safe zones using the interactive OpenStreetMap handover guide.',
  },
];

const FAQS = [
  {
    q: 'Who can join CampusSphere?',
    a: 'Access is strictly restricted at the server level to verified email domains configured for your campus. Unrecognized external email domains are automatically rejected during sign-in.',
  },
  {
    q: 'How do Campus Credits work?',
    a: 'Every verified student receives 10 welcome Campus Credits on signup. You spend credits when booking skill sessions from peers and earn credits when teaching or mentoring others—no real cash is required for skill bartering.',
  },
  {
    q: 'What happens if a skill session is cancelled?',
    a: 'Credits for accepted requests are held safely in escrow (heldCredits). If either student cancels before completion, the escrowed credits are atomically refunded to the learner’s available balance.',
  },
  {
    q: 'Where do physical item handovers take place?',
    a: 'Every in-person listing is tied to a pre-mapped Campus Safe Zone (such as Central Library, Hostel Mess, or Main Gate) with safety notes and Google Maps walking directions.',
  },
  {
    q: 'Can I both sell and rent hostel items?',
    a: 'Yes. When creating a marketplace listing, you can choose between a one-time sale price or a per-day rental fee, and toggle item status between Available, Reserved, and Sold.',
  },
];

const LandingPage = () => {
  const { user, loading } = useAuth();
  const [openFaq, setOpenFaq] = useState(0);
  const [publicStats, setPublicStats] = useState({
    totalStudents: 0,
    activeItems: 0,
    activeSkills: 0,
    completedSessions: 0,
    mentoringHours: 0,
    creditsExchanged: 0,
    itemsReused: 0,
  });

  useEffect(() => {
    statsService
      .getPublicStats()
      .then((data) => {
        if (data?.stats) setPublicStats(data.stats);
      })
      .catch((err) => console.warn('Could not load public stats:', err));
  }, []);

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#0F172A]">
      {/* Sticky Glassmorphic Navbar */}
      <header className="bg-white/85 backdrop-blur-lg border-b border-slate-200/80 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4338CA] to-[#7C3AED] text-white flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-[#0F172A] tracking-tight">
              Campus<span className="text-[#4338CA]">Sphere</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-[#64748B]">
            <a href="#features" className="hover:text-[#4338CA] transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-[#4338CA] transition-colors">
              How It Works
            </a>
            <a href="#credits" className="hover:text-[#4338CA] transition-colors">
              Campus Credits
            </a>
            <a href="#faq" className="hover:text-[#4338CA] transition-colors">
              FAQ
            </a>
            <Link to="/docs" className="inline-flex items-center gap-1 hover:text-[#4338CA] transition-colors">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Docs</span>
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/login"
              className="px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 rounded-xl transition-colors"
            >
              Sign In
            </Link>
            <Link to="/login" className="saas-btn-primary text-xs px-4 py-2">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* 1. SPLIT-LAYOUT HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-[#EEF2FF]/70 to-[#F5F3FF] border-b border-indigo-100/80">
        <div
          className="absolute -top-24 -right-24 w-[32rem] h-[32rem] rounded-full pointer-events-none opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-[28rem] h-[28rem] rounded-full pointer-events-none opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #4338CA 0%, transparent 70%)' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#4338CA] mb-6 border border-indigo-200/80 shadow-sm">
                <span className="w-2 h-2 bg-[#10B981] rounded-full" />
                <span>Domain-Gated Student Exchange · Verified Campus Network</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#0F172A] leading-[1.08] mb-5">
                One Campus. <br />
                <span className="bg-gradient-to-r from-[#4338CA] via-[#6D28D9] to-[#7C3AED] bg-clip-text text-transparent">
                  Trusted Exchange.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                Buy, rent, and reuse hostel essentials, barter skills using cashless{' '}
                <strong className="text-[#0F172A] font-semibold">Campus Credits</strong>, and complete handovers safely inside mapped campus zones.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-8">
                <Link
                  to="/login"
                  className="saas-btn-primary w-full sm:w-auto px-6 py-3.5 text-sm"
                >
                  <svg className="w-4 h-4 bg-white rounded-full p-0.5 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="#features"
                  className="saas-btn-secondary w-full sm:w-auto px-6 py-3.5 text-sm"
                >
                  <span>Explore Platform</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-medium text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                  Institutional Email Gated
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Coins className="w-4 h-4 text-[#F59E0B]" />
                  10 Welcome Credits
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#06B6D4]" />
                  Mapped Safe Zones
                </span>
              </div>
            </div>

            {/* Right Column: Live Application Visual Preview + Floating UI Elements */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Main Glassmorphic App Preview Card */}
                <div className="saas-glass rounded-3xl p-4 sm:p-5 border border-indigo-100/90 bg-white/90">
                  {/* Mock Browser Top Bar */}
                  <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4338CA] to-[#7C3AED] text-white flex items-center justify-center">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#0F172A]">CampusSphere Workspace</p>
                        <p className="text-[10px] text-[#64748B]">Verified Campus Portal</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-bold">
                      <Coins className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>10 Credits</span>
                    </div>
                  </div>

                  {/* Preview Grid: Marketplace & Skill Barter */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3.5">
                    <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-indigo-100 text-[#4338CA]">
                          For Sale
                        </span>
                        <span className="text-[10px] font-semibold text-[#10B981]">Available</span>
                      </div>
                      <p className="text-xs font-bold text-[#0F172A] mb-0.5">Engineering Drafter</p>
                      <p className="text-[11px] text-[#64748B] mb-2">Hostel Gear · Like New</p>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
                        <span className="text-sm font-bold text-[#0F172A]">₹350</span>
                        <span className="text-[10px] text-[#64748B] flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#06B6D4]" /> Library
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-violet-100 text-[#7C3AED]">
                          Skill Offer
                        </span>
                        <span className="text-[10px] font-semibold text-[#64748B]">Hybrid</span>
                      </div>
                      <p className="text-xs font-bold text-[#0F172A] mb-0.5">Node.js & API Debug</p>
                      <p className="text-[11px] text-[#64748B] mb-2">Peer Mentoring · 1 hr</p>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
                        <span className="text-xs font-bold text-[#4338CA] flex items-center gap-1">
                          <Coins className="w-3.5 h-3.5 text-[#F59E0B]" /> 4 cr/hr
                        </span>
                        <span className="text-[10px] text-[#10B981] font-semibold">Escrow Ready</span>
                      </div>
                    </div>
                  </div>

                  {/* Escrow Status Strip */}
                  <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-50/90 to-violet-50/90 border border-indigo-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-white text-[#4338CA] flex items-center justify-center shadow-xs">
                        <Repeat className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-[#0F172A]">Dual-Confirm Escrow</p>
                        <p className="text-[10px] text-[#64748B]">Credits unlock after session sign-off</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-white text-[#10B981] border border-emerald-200">
                      Atomic Safe
                    </span>
                  </div>
                </div>

                {/* Floating UI Card 1: Top Right Verified Gate */}
                <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-indigo-100 shadow-lg absolute -top-5 -right-4">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#10B981] flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#0F172A]">Verified Student</p>
                    <p className="text-[10px] text-[#64748B] font-mono">@college.ac.in</p>
                  </div>
                </div>

                {/* Floating UI Card 2: Bottom Left Safe Zone */}
                <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-indigo-100 shadow-lg absolute -bottom-5 -left-4">
                  <div className="w-8 h-8 rounded-xl bg-cyan-50 text-[#06B6D4] flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#0F172A]">Safe Zone Handover</p>
                    <p className="text-[10px] text-[#64748B]">Central Library · CCTV Covered</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE IMPACT STATS STRIP (Real DB Metrics) */}
      <section className="bg-gradient-to-r from-[#0F172A] via-[#1E1B4B] to-[#0F172A] py-8 border-b border-indigo-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            <StatItem icon={Users} value={publicStats.totalStudents} label="Students Joined" iconClass="text-[#06B6D4] bg-cyan-500/10 border-cyan-500/20" />
            <StatItem icon={Package} value={publicStats.activeItems} label="Active Gear" iconClass="text-indigo-300 bg-indigo-500/15 border-indigo-400/25" />
            <StatItem icon={Sparkles} value={publicStats.activeSkills} label="Skills Offered" iconClass="text-violet-300 bg-violet-500/15 border-violet-400/25" />
            <StatItem icon={Repeat} value={publicStats.completedSessions} label="Completed Barters" iconClass="text-[#10B981] bg-emerald-500/10 border-emerald-500/20" />
            <StatItem icon={Clock} value={publicStats.mentoringHours} label="Hours Mentored" suffix="h" iconClass="text-[#06B6D4] bg-cyan-500/10 border-cyan-500/20" />
            <StatItem icon={Coins} value={publicStats.creditsExchanged} label="Credits Traded" iconClass="text-[#F59E0B] bg-amber-500/10 border-amber-500/20" />
            <StatItem icon={CheckCircle2} value={publicStats.itemsReused} label="Items Reused" iconClass="text-[#10B981] bg-emerald-500/10 border-emerald-500/20" />
          </div>
        </div>
      </section>

      {/* 2. FEATURE SHOWCASE (6 Interactive Cards) */}
      <section id="features" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4338CA] bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
            <Zap className="w-3.5 h-3.5 text-[#7C3AED]" />
            Core Platform Modules
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mt-3 mb-3 tracking-tight">
            Everything a connected campus needs
          </h2>
          <p className="text-[#64748B] text-sm sm:text-base max-w-2xl mx-auto">
            Built to replace fragmented WhatsApp groups and risky public classifieds with one verified student ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="saas-card-interactive p-7 group">
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feat.gradient} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-[#64748B]">
                    {feat.badge}
                  </span>
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg mb-2 group-hover:text-[#4338CA] transition-colors">
                  {feat.title}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{feat.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. HOW IT WORKS (5-Step Visual Journey) */}
      <section id="how-it-works" className="bg-gradient-to-b from-white via-[#F5F3FF]/50 to-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-y border-indigo-100/80">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#7C3AED] bg-violet-50 px-3 py-1 rounded-full border border-violet-100">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mt-3 mb-3 tracking-tight">
              Five simple steps to your first exchange
            </h2>
            <p className="text-[#64748B] text-sm sm:text-base max-w-2xl mx-auto">
              From institutional email verification to safe physical handover on campus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="saas-card p-6 flex flex-col justify-between relative overflow-hidden hover:border-indigo-200 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-[#4338CA] border border-indigo-100 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-extrabold text-[#7C3AED] bg-violet-50 px-2.5 py-1 rounded-lg">
                        Step {item.step}
                      </span>
                    </div>
                    <h3 className="font-bold text-[#0F172A] text-sm mb-2">{item.title}</h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CAMPUS CREDITS & TRUST ARCHITECTURE */}
      <section id="credits" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Campus Credits Explanation */}
          <div className="lg:col-span-6 saas-card p-7 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-white to-indigo-50/40">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold uppercase tracking-wider mb-4">
                <Coins className="w-3.5 h-3.5 text-[#F59E0B]" />
                Cashless Economy
              </div>
              <h3 className="text-2xl font-bold text-[#0F172A] mb-3 tracking-tight">
                How Campus Credits power fair skill barter
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed mb-6">
                Campus Credits eliminate awkward pricing negotiations between peers. Every verified student starts with{' '}
                <strong className="text-[#0F172A]">10 Credits</strong> and earns more by mentoring others.
              </p>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-indigo-50 text-[#4338CA] flex items-center justify-center font-bold text-xs shrink-0">
                    1
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A]">Escrow Hold on Acceptance</p>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      When a mentor accepts your request, credits move safely into escrow hold so neither party risks non-payment.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#10B981] flex items-center justify-center font-bold text-xs shrink-0">
                    2
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A]">Dual Confirmation Release</p>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Once both learner and provider confirm completion, credits transfer atomically and are logged in the Ledger.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust & Safety + Platform Benefits */}
          <div className="lg:col-span-6 saas-card p-7 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-white to-violet-50/40">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold uppercase tracking-wider mb-4">
                <Shield className="w-3.5 h-3.5 text-[#10B981]" />
                Trust & Safety First
              </div>
              <h3 className="text-2xl font-bold text-[#0F172A] mb-3 tracking-tight">
                Engineered for zero-trust campus security
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed mb-6">
                CampusSphere pairs strict digital authentication with real-world physical checkpoints so every exchange stays safe and accountable.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-white border border-slate-200/80">
                  <ShieldCheck className="w-5 h-5 text-[#4338CA] mb-2" />
                  <p className="text-xs font-bold text-[#0F172A] mb-1">Server-Side Domain Gate</p>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    Non-institutional email accounts are blocked at the OAuth callback.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200/80">
                  <MapPin className="w-5 h-5 text-[#06B6D4] mb-2" />
                  <p className="text-xs font-bold text-[#0F172A] mb-1">5 Guarded Safe Zones</p>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    Library, Hostel Mess, Canteen, Main Gate, and Admin Block mapped on OSM.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200/80">
                  <Lock className="w-5 h-5 text-[#7C3AED] mb-2" />
                  <p className="text-xs font-bold text-[#0F172A] mb-1">Self-Trade Prevention</p>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    Backend validation blocks negative balances and self-barter exploits.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200/80">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] mb-2" />
                  <p className="text-xs font-bold text-[#0F172A] mb-1">Zero Platform Fees</p>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    100% free for students—no commissions, ads, or paid map keys.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section id="faq" className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider text-[#4338CA] bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-3 mb-2 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#64748B]">
              Quick answers about campus verification, credits, and safe handovers.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC]/60 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm text-[#0F172A] hover:bg-indigo-50/40 transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#4338CA] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#64748B] leading-relaxed border-t border-slate-100 pt-3 bg-white">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-gradient-to-r from-[#4338CA] via-[#5B21B6] to-[#7C3AED] py-14 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Ready to join your verified campus exchange?
          </h2>
          <p className="text-sm sm:text-base text-indigo-100 max-w-xl mx-auto mb-7">
            Sign in with your campus account, claim your 10 welcome credits, and start trading gear or skills safely.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/login"
              className="w-full sm:w-auto px-7 py-3.5 bg-white text-[#4338CA] hover:bg-indigo-50 font-bold text-sm rounded-xl shadow-lg transition flex items-center justify-center gap-2"
            >
              <span>Sign In & Claim 10 Credits</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/docs"
              className="w-full sm:w-auto px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm rounded-xl transition"
            >
              Read Platform Docs
            </Link>
          </div>
        </div>
      </section>

      {/* STRONG FOOTER */}
      <footer className="bg-[#0F172A] text-slate-300 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4338CA] to-[#7C3AED] text-white flex items-center justify-center">
                <GraduationCap className="w-4 h-4" />
              </div>
              <span className="font-bold text-base text-white">CampusSphere</span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              A domain-gated student marketplace and cashless skill-barter network engineered for verified college communities.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Platform</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/marketplace" className="hover:text-white transition-colors">Marketplace</Link></li>
              <li><Link to="/skills" className="hover:text-white transition-colors">Skill Barter</Link></li>
              <li><Link to="/map" className="hover:text-white transition-colors">Campus Safe Map</Link></li>
              <li><Link to="/ledger" className="hover:text-white transition-colors">Credits Ledger</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Resources</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/login" className="hover:text-white transition-colors">Student Sign In</Link></li>
              <li><Link to="/docs" className="hover:text-white transition-colors">Documentation</Link></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#credits" className="hover:text-white transition-colors">How Credits Work</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>Connecting Campuses, Empowering Students.</span>
          <span>Alpha Coders · Campus Infrastructure</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
