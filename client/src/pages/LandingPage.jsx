import React, { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import statsService from '../services/statsService';
import {
  ShieldAlert,
  Trash2,
  Lock,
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

function StatItem({ icon: Icon, value, label, suffix = '', iconClass = 'text-[#06B6D4] bg-cyan-500/10 border-cyan-400/20' }) {
  const animatedValue = useCountUp(value);
  return (
    <div className="text-center p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mx-auto mb-2.5 border ${iconClass}`}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums tracking-tight">
        {animatedValue}
        {suffix}
      </div>
      <div className="text-[11px] font-medium text-slate-400 mt-1">{label}</div>
    </div>
  );
}

const LandingPage = () => {
  const { user, loading } = useAuth();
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
      {/* Top Navigation */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#4338CA] text-white flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-[#0F172A] tracking-tight">
                CampusSphere
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-[#4338CA] border border-indigo-100">
                <ShieldCheck className="w-3 h-3" />
                Domain-Gated
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/docs"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Docs</span>
            </Link>
            <Link
              to="/login"
              className="px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 rounded-xl transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/login"
              className="saas-btn-primary text-xs px-4 py-2"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200/80">
        <div
          className="absolute inset-x-0 top-0 h-80 pointer-events-none opacity-60"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(67, 56, 202, 0.08), transparent)',
          }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#4338CA] mb-6 border border-indigo-100">
            <span className="w-2 h-2 bg-[#06B6D4] rounded-full" />
            <span>ALPHA CODERS · VERIFIED CAMPUS INFRASTRUCTURE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F172A] leading-[1.1] mb-6">
            One Campus.{' '}
            <span className="text-[#4338CA]">Trusted Exchange.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#64748B] max-w-2xl mx-auto mb-9 leading-relaxed">
            A domain-gated student marketplace and cashless skill-barter network.
            Buy, rent, and reuse hostel gear, exchange skills with Campus Credits, and meet safely in verified campus zones.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/login"
              className="w-full sm:w-auto px-7 py-3.5 bg-[#4338CA] hover:bg-[#3730A3] text-white font-semibold text-sm rounded-xl transition-all shadow-sm hover:shadow flex items-center justify-center gap-3 group"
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
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/login"
              className="w-full sm:w-auto px-6 py-3.5 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-[#0F172A] font-semibold text-sm rounded-xl transition-all text-center shadow-sm"
            >
              Sign In via Institutional Email
            </Link>
          </div>

          <div className="mt-6 inline-flex items-center gap-2 text-xs text-[#64748B] bg-slate-50 border border-slate-200/80 px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span>Every verified student account starts with <strong className="text-[#0F172A]">10 Campus Credits</strong> automatically.</span>
          </div>
        </div>
      </section>

      {/* Live Impact Stats Strip */}
      <section className="bg-[#0F172A] py-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            <StatItem icon={Users} value={publicStats.totalStudents} label="Students Joined" iconClass="text-[#06B6D4] bg-cyan-500/10 border-cyan-500/20" />
            <StatItem icon={Package} value={publicStats.activeItems} label="Active Gear" iconClass="text-indigo-400 bg-indigo-500/10 border-indigo-500/20" />
            <StatItem icon={Sparkles} value={publicStats.activeSkills} label="Skills Offered" iconClass="text-[#7C3AED] bg-violet-500/10 border-violet-500/20" />
            <StatItem icon={Repeat} value={publicStats.completedSessions} label="Completed Barters" iconClass="text-[#10B981] bg-emerald-500/10 border-emerald-500/20" />
            <StatItem icon={Clock} value={publicStats.mentoringHours} label="Hours Mentored" suffix="h" iconClass="text-[#06B6D4] bg-cyan-500/10 border-cyan-500/20" />
            <StatItem icon={Coins} value={publicStats.creditsExchanged} label="Credits Traded" iconClass="text-[#F59E0B] bg-amber-500/10 border-amber-500/20" />
            <StatItem icon={CheckCircle2} value={publicStats.itemsReused} label="Items Reused" iconClass="text-[#10B981] bg-emerald-500/10 border-emerald-500/20" />
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <span className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider text-[#F43F5E] bg-rose-50 px-3 py-1 rounded-full border border-rose-200/80">
            The Problem
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-3 mb-2 tracking-tight">
            Campus life has a trust, waste, and access problem
          </h2>
          <p className="text-[#64748B] text-sm max-w-2xl mx-auto">
            The value already exists on campus. Current public platforms make it hard to verify peers and exchange safely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="saas-card-interactive p-7">
            <div className="w-11 h-11 rounded-xl bg-rose-50 text-[#F43F5E] border border-rose-100 flex items-center justify-center mb-5">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#0F172A] text-base mb-2">Trust Gap</h3>
            <p className="text-sm text-[#64748B] leading-relaxed">
              Public marketplaces bring unknown sellers, scam risks, and unsafe off-campus handovers with zero institutional accountability.
            </p>
          </div>

          <div className="saas-card-interactive p-7">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-[#F59E0B] border border-amber-100 flex items-center justify-center mb-5">
              <Trash2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#0F172A] text-base mb-2">Usable Waste</h3>
            <p className="text-sm text-[#64748B] leading-relaxed">
              Graduating students discard working irons, electric cookers, textbooks, and hostel utilities every semester.
            </p>
          </div>

          <div className="saas-card-interactive p-7">
            <div className="w-11 h-11 rounded-xl bg-violet-50 text-[#7C3AED] border border-violet-100 flex items-center justify-center mb-5">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#0F172A] text-base mb-2">Blocked Access</h3>
            <p className="text-sm text-[#64748B] leading-relaxed">
              High commercial tutoring costs limit peer learning, even when domain expertise already exists right across the hostel hall.
            </p>
          </div>
        </div>
      </section>

      {/* 3-Step How-It-Works */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider text-[#4338CA] bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-3 mb-2 tracking-tight">
              From verified signup to safe handover in three steps
            </h2>
            <p className="text-[#64748B] text-sm max-w-xl mx-auto">
              Simple, transparent workflows backed by escrow credit protection and mapped campus safe zones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F8FAFC] p-7 rounded-2xl border border-slate-200/80 text-center">
              <div className="w-10 h-10 rounded-xl bg-[#4338CA] text-white font-bold text-sm flex items-center justify-center mx-auto mb-4 shadow-sm">
                1
              </div>
              <h3 className="font-bold text-[#0F172A] text-base mb-2">Sign Up</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Sign in securely with your verified campus email. Receive 10 starting Campus Credits automatically.
              </p>
            </div>

            <div className="bg-[#F8FAFC] p-7 rounded-2xl border border-slate-200/80 text-center">
              <div className="w-10 h-10 rounded-xl bg-[#7C3AED] text-white font-bold text-sm flex items-center justify-center mx-auto mb-4 shadow-sm">
                2
              </div>
              <h3 className="font-bold text-[#0F172A] text-base mb-2">List an Offer</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Post hostel gear for sale or rent, or list a skill to teach or learn with custom credits per hour.
              </p>
            </div>

            <div className="bg-[#F8FAFC] p-7 rounded-2xl border border-slate-200/80 text-center">
              <div className="w-10 h-10 rounded-xl bg-[#06B6D4] text-white font-bold text-sm flex items-center justify-center mx-auto mb-4 shadow-sm">
                3
              </div>
              <h3 className="font-bold text-[#0F172A] text-base mb-2">Match & Exchange</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Match quickly, settle with atomic escrow holds, and fulfill physical exchanges inside guarded safe zones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F8FAFC] py-10 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#4338CA] text-white flex items-center justify-center shadow-sm">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="font-bold text-sm text-[#0F172A]">CampusSphere</span>
          </div>

          <p className="text-xs font-medium text-[#64748B]">
            Connecting Campuses, Empowering Students.
          </p>

          <div className="flex items-center gap-4 text-xs text-[#64748B]">
            <Link to="/docs" className="hover:text-[#4338CA] transition-colors font-medium">
              Documentation
            </Link>
            <Link to="/login" className="hover:text-[#4338CA] transition-colors font-medium">
              Sign In
            </Link>
            <span className="text-slate-400">Alpha Coders</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
