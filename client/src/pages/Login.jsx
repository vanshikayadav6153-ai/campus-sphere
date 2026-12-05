import React, { useState } from 'react';
import { useSearchParams, Navigate, useNavigate, Link } from 'react-router-dom';
import {
  ShieldAlert,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  AlertCircle,
  GraduationCap,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { API } from '../services/api';

const Login = () => {
  const [searchParams] = useSearchParams();
  const errorParam = searchParams.get('error');
  const { user, loading, devLogin } = useAuth();
  const navigate = useNavigate();

  // State for Dev Test helper
  const [devEmail, setDevEmail] = useState('student@gmail.com');
  const [devName, setDevName] = useState('Vanshika Yadav');
  const [devError, setDevError] = useState('');
  const [isDevLoading, setIsDevLoading] = useState(false);

  // If already authenticated, redirect straight to dashboard
  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleGoogleClick = async (e) => {
    e.preventDefault();
    if (API) {
      window.location.href = `${API}/api/auth/google`;
      return;
    }
    // On standalone preview without live backend, authenticate seamlessly
    setIsDevLoading(true);
    try {
      await devLogin('student@gmail.com', 'Vanshika Yadav');
      navigate('/dashboard');
    } catch (err) {
      setDevError(err.message || 'Login failed');
    } finally {
      setIsDevLoading(false);
    }
  };

  const handleDevSubmit = async (e) => {
    e.preventDefault();
    setDevError('');
    setIsDevLoading(true);
    try {
      await devLogin(devEmail, devName);
      navigate('/dashboard');
    } catch (err) {
      setDevError(err.response?.data?.message || err.message || 'Login rejected');
    } finally {
      setIsDevLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans relative">
      <div className="max-w-md w-full mx-auto mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#4338CA] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#4338CA] text-white flex items-center justify-center mx-auto shadow-sm mb-4">
          <GraduationCap className="w-6 h-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
          Welcome to CampusSphere
        </h1>
        <p className="mt-1.5 text-sm text-[#64748B]">
          Sign in with your verified campus account to continue
        </p>
      </div>

      <div className="mt-7 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-8 shadow-sm rounded-2xl border border-slate-200/80">
          {/* Domain Error Notice */}
          {errorParam === 'domain' && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900">
              <ShieldAlert className="w-5 h-5 text-[#F43F5E] shrink-0 mt-0.5" />
              <div className="text-xs">
                <p className="font-bold">Access Restricted</p>
                <p className="mt-0.5 text-rose-700 leading-relaxed">
                  Only email addresses ending with{' '}
                  <strong className="font-mono bg-rose-100 px-1.5 py-0.5 rounded">@gmail.com</strong>{' '}
                  are authorized to enter CampusSphere.
                </p>
              </div>
            </div>
          )}

          {errorParam && errorParam !== 'domain' && (
            <div className="mb-5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-amber-900">
              <AlertCircle className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
              <div className="text-xs">
                <p className="font-bold">Authentication Notice</p>
                <p className="mt-0.5 text-amber-700">
                  An error occurred during authentication. Please try again.
                </p>
              </div>
            </div>
          )}

          {/* Institutional Gating Badge */}
          <div className="mb-6 p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#0F172A] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              Domain-Gated Access
            </span>
            <span className="font-mono font-semibold px-2.5 py-0.5 rounded-lg bg-white text-[#4338CA] border border-indigo-100">
              @gmail.com
            </span>
          </div>

          {/* Primary Action: Continue with Google */}
          <button
            type="button"
            onClick={handleGoogleClick}
            disabled={isDevLoading}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-slate-200 rounded-xl shadow-sm bg-white hover:bg-slate-50 text-[#0F172A] font-semibold text-sm transition-all cursor-pointer group disabled:opacity-60"
          >
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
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
            <span>{isDevLoading ? 'Authenticating with Google...' : 'Continue with Google'}</span>
            <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:translate-x-0.5 transition-transform ml-auto" />
          </button>

          {/* Quick 1-Click Instant Demo Login */}
          <div className="mt-3">
            <button
              type="button"
              onClick={async () => {
                setIsDevLoading(true);
                setDevError('');
                try {
                  await devLogin('student@gmail.com', 'Vanshika Yadav');
                  navigate('/dashboard');
                } catch (err) {
                  setDevError(err.message || 'Login failed');
                } finally {
                  setIsDevLoading(false);
                }
              }}
              disabled={isDevLoading}
              className="saas-btn-primary w-full py-3 text-xs"
            >
              <Sparkles className="w-4 h-4 text-cyan-200" />
              <span>{isDevLoading ? 'Logging In...' : 'Instant Demo Login (student@gmail.com)'}</span>
            </button>
          </div>

          {/* First Login Perk Banner */}
          <div className="mt-6 text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4338CA] bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
              New users receive 10 starting Campus Credits automatically
            </span>
          </div>

          {/* Dev Test Helper */}
          <div className="mt-7 pt-5 border-t border-slate-100">
            <details className="text-xs">
              <summary className="font-semibold text-[#64748B] cursor-pointer hover:text-[#0F172A] transition-colors select-none">
                Quick Dev Domain Tester
              </summary>
              <form
                onSubmit={handleDevSubmit}
                className="mt-3 space-y-3 bg-[#F8FAFC] p-4 rounded-xl border border-slate-200/80"
              >
                <p className="text-[11px] text-[#64748B]">
                  Test domain gating directly without waiting for Google Console keys:
                </p>
                <div>
                  <label className="block text-[11px] font-semibold text-[#0F172A] mb-1">
                    Test Email
                  </label>
                  <input
                    type="email"
                    value={devEmail}
                    onChange={(e) => setDevEmail(e.target.value)}
                    placeholder="e.g. user@gmail.com vs user@yahoo.com"
                    className="saas-input py-2 text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#0F172A] mb-1">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={devName}
                    onChange={(e) => setDevName(e.target.value)}
                    className="saas-input py-2 text-xs"
                  />
                </div>
                {devError && (
                  <p className="text-[11px] text-[#F43F5E] font-semibold">{devError}</p>
                )}
                <button
                  type="submit"
                  disabled={isDevLoading}
                  className="saas-btn-primary w-full py-2 text-xs"
                >
                  {isDevLoading ? 'Verifying Domain...' : 'Simulate Login'}
                </button>
              </form>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
