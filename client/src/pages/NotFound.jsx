import React from 'react';
import { Link } from 'react-router-dom';
import { Home, MapPin, Compass } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 max-w-md w-full shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-[#4338CA] flex items-center justify-center mx-auto mb-5 border border-indigo-100">
          <Compass className="w-8 h-8" />
        </div>

        <span className="inline-flex items-center text-[11px] font-semibold text-[#4338CA] bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
          404 — Page Not Found
        </span>

        <h1 className="text-2xl font-bold text-[#0F172A] mb-2 tracking-tight">
          You've wandered off campus
        </h1>

        <p className="text-sm text-[#64748B] mb-7 leading-relaxed">
          The page you are looking for does not exist or has been relocated to another campus safe zone.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/" className="saas-btn-primary w-full sm:w-auto text-xs">
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link to="/map" className="saas-btn-secondary w-full sm:w-auto text-xs">
            <MapPin className="w-4 h-4 text-[#06B6D4]" />
            <span>Campus Map</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
