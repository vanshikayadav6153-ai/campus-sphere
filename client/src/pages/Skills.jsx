import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import skillService from '../services/skillService';
import {
  Search,
  Plus,
  Coins,
  MapPin,
  Globe,
  Radio,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  RotateCcw,
} from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Categories' },
  { id: 'programming', label: 'Programming' },
  { id: 'design', label: 'Design & UI/UX' },
  { id: 'academics', label: 'Academics' },
  { id: 'music', label: 'Music & Arts' },
  { id: 'languages', label: 'Languages' },
  { id: 'career', label: 'Career Prep' },
  { id: 'other', label: 'Other Skills' },
];

const MODES = [
  { id: 'all', label: 'All Modes' },
  { id: 'in-person', label: 'In-Person (Safe Zone)' },
  { id: 'online', label: 'Online' },
  { id: 'both', label: 'Hybrid / Both' },
];

const Skills = () => {
  const [activeKind, setActiveKind] = useState('offer'); // 'offer' | 'want'
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMode, setSelectedMode] = useState('all');

  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalSkills, setTotalSkills] = useState(0);

  const fetchSkills = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {
        kind: activeKind,
        page,
        limit: 9,
      };
      if (searchQuery.trim()) params.q = searchQuery.trim();
      if (selectedCategory !== 'all') params.category = selectedCategory;
      if (selectedMode !== 'all') params.mode = selectedMode;

      const data = await skillService.getSkills(params);
      setSkills(data.skills || []);
      setTotalPages(data.pages || 1);
      setTotalSkills(data.total || 0);
    } catch (err) {
      console.error('Error fetching skills:', err);
      setError('Unable to load skills. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }, [activeKind, page, searchQuery, selectedCategory, selectedMode]);

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  const handleTabChange = (kind) => {
    setActiveKind(kind);
    setPage(1);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchSkills();
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedMode('all');
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#0F172A]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="saas-page-header flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-indigo-100 text-[11px] font-bold uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              Cashless Peer Skill Exchange
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Campus Skill Barter
            </h1>
            <p className="text-sm text-indigo-100 mt-1 max-w-xl">
              Exchange your skills for peer mentorship without spending cash. Trade Campus Credits per hour safely.
            </p>
          </div>

          <Link
            to="/skills/create"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white text-[#4338CA] hover:bg-indigo-50 text-sm font-bold rounded-xl shadow-md transition-colors self-start md:self-auto shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Post a Skill</span>
          </Link>
        </div>

        {/* Segmented Tab Toggle */}
        <div className="bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-sm inline-flex mb-6 w-full sm:w-auto">
          <button
            onClick={() => handleTabChange('offer')}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeKind === 'offer'
                ? 'bg-[#4338CA] text-white shadow-sm'
                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-slate-50'
            }`}
          >
            Skills Offered by Students
          </button>
          <button
            onClick={() => handleTabChange('want')}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeKind === 'want'
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-slate-50'
            }`}
          >
            Skills Students Want to Learn
          </button>
        </div>

        {/* Search & Filters Bar */}
        <div className="saas-card p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <form onSubmit={handleSearchSubmit} className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills (React, Python, Figma, Spanish, Calculus)..."
                className="saas-input pl-10 py-2.5 text-xs sm:text-sm"
              />
            </form>

            <div className="md:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setPage(1);
                }}
                className="saas-input py-2.5 text-xs sm:text-sm font-medium"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedMode}
                onChange={(e) => {
                  setSelectedMode(e.target.value);
                  setPage(1);
                }}
                className="saas-input py-2.5 text-xs sm:text-sm font-medium"
              >
                {MODES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Count summary */}
        <div className="flex items-center justify-between text-xs text-[#64748B] mb-5 px-1">
          <span>
            Showing <strong className="text-[#0F172A]">{totalSkills}</strong>{' '}
            {activeKind === 'offer' ? 'skill offerings' : 'skill requests'}
          </span>
          {(searchQuery || selectedCategory !== 'all' || selectedMode !== 'all') && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[#4338CA] hover:text-[#3730A3] font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="saas-card p-6 animate-pulse space-y-4">
                <div className="flex justify-between">
                  <div className="h-5 w-20 bg-slate-100 rounded-full" />
                  <div className="h-5 w-16 bg-slate-100 rounded-full" />
                </div>
                <div className="h-5 bg-slate-100 rounded w-3/4" />
                <div className="h-10 bg-slate-50 rounded-xl" />
                <div className="h-8 bg-slate-100 rounded-xl" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="bg-rose-50 border border-rose-200 text-[#F43F5E] p-6 rounded-2xl text-center text-sm font-medium">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && skills.length === 0 && (
          <div className="saas-card p-12 text-center max-w-md mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-violet-50 text-[#7C3AED] border border-violet-100 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A] mb-1">No skills found in this view</h3>
            <p className="text-xs text-[#64748B] mb-6 leading-relaxed">
              Be the first student to post a skill{' '}
              {activeKind === 'offer' ? 'you can teach' : 'you want to learn'}!
            </p>
            <Link to="/skills/create" className="saas-btn-primary text-xs">
              <Plus className="w-4 h-4" />
              <span>Post New Skill</span>
            </Link>
          </div>
        )}

        {/* Skills Card Grid */}
        {!loading && !error && skills.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map((skill) => (
              <Link
                key={skill._id}
                to={`/skills/${skill._id}`}
                className="saas-card-interactive p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-[#0F172A]">
                      {skill.category}
                    </span>

                    <span
                      className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1 border ${
                        skill.mode === 'in-person'
                          ? 'bg-emerald-50 text-[#10B981] border-emerald-200'
                          : skill.mode === 'online'
                          ? 'bg-cyan-50 text-cyan-700 border-cyan-200'
                          : 'bg-violet-50 text-[#7C3AED] border-violet-200'
                      }`}
                    >
                      {skill.mode === 'in-person' && <MapPin className="w-2.5 h-2.5" />}
                      {skill.mode === 'online' && <Globe className="w-2.5 h-2.5" />}
                      {skill.mode === 'both' && <Radio className="w-2.5 h-2.5" />}
                      {skill.mode === 'both' ? 'Hybrid' : skill.mode}
                    </span>
                  </div>

                  <h3 className="font-bold text-[#0F172A] text-base group-hover:text-[#4338CA] transition-colors mb-2 line-clamp-1">
                    {skill.title}
                  </h3>

                  <p className="text-xs text-[#64748B] line-clamp-2 leading-relaxed mb-4">
                    {skill.description || 'No additional description provided.'}
                  </p>

                  {skill.safeZone && (
                    <div className="mb-4 flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] bg-[#F8FAFC] px-2.5 py-1.5 rounded-lg border border-slate-100">
                      <MapPin className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" />
                      <span className="truncate">{skill.safeZone.name}</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    {skill.owner?.avatar ? (
                      <img
                        src={skill.owner.avatar}
                        alt={skill.owner.name}
                        className="w-7 h-7 rounded-full object-cover border border-slate-200"
                      />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-indigo-50 text-[#4338CA] flex items-center justify-center font-bold text-[10px]">
                        {skill.owner?.name?.charAt(0) || 'U'}
                      </div>
                    )}
                    <span className="text-xs font-semibold text-[#0F172A] truncate max-w-[130px]">
                      {skill.owner?.name || 'Anonymous Student'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200/80 text-amber-900 font-bold text-xs tabular-nums">
                    <Coins className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>{skill.creditsPerHour}</span>
                    <span className="text-[10px] font-medium text-amber-800">cr/hr</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {!loading && totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2.5 rounded-xl border border-slate-200 bg-white text-[#0F172A] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs font-semibold text-[#64748B] px-3.5 py-2 bg-white border border-slate-200 rounded-xl">
              Page {page} of {totalPages}
            </span>

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-2.5 rounded-xl border border-slate-200 bg-white text-[#0F172A] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Skills;
