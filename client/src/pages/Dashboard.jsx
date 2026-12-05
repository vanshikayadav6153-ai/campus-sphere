import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import statsService from '../services/statsService';
import itemService from '../services/itemService';
import skillService from '../services/skillService';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import {
  Coins,
  Clock,
  ArrowDownLeft,
  ArrowUpRight,
  Package,
  Plus,
  MapPin,
  Sparkles,
  Edit3,
  Trash2,
  AlertCircle,
  ChevronRight,
  ShieldCheck,
  BarChart3,
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [stats, setStats] = useState(null);
  const [myItems, setMyItems] = useState([]);
  const [mySkills, setMySkills] = useState([]);
  const [activeTab, setActiveTab] = useState('items'); // 'items' | 'skills'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const [statsData, itemsData, skillsData] = await Promise.all([
          statsService.getMyStats(),
          itemService.getMyItems(),
          skillService.getMySkills(),
        ]);
        setStats(statsData.stats);
        setMyItems(itemsData.items || []);
        setMySkills(skillsData.skills || []);
      } catch (err) {
        console.error('Error loading dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const handleItemStatusChange = async (itemId, newStatus) => {
    try {
      const data = await itemService.updateItemStatus(itemId, newStatus);
      setMyItems((prev) =>
        prev.map((item) => (item._id === itemId ? data.item : item))
      );
      showToast('success', `Item marked as ${newStatus.toUpperCase()}`);
    } catch (err) {
      showToast('error', err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (!window.confirm('Delete this gear listing?')) return;
    try {
      await itemService.deleteItem(itemId);
      setMyItems((prev) => prev.filter((item) => item._id !== itemId));
      showToast('success', 'Listing deleted');
    } catch (err) {
      showToast('error', 'Failed to delete listing');
    }
  };

  const handleDeleteSkill = async (skillId) => {
    if (!window.confirm('Delete this skill listing?')) return;
    try {
      await skillService.deleteSkill(skillId);
      setMySkills((prev) => prev.filter((s) => s._id !== skillId));
      showToast('success', 'Skill listing removed');
    } catch (err) {
      showToast('error', 'Failed to delete skill');
    }
  };

  const availableCredits = user?.credits ?? 10;
  const heldCredits = user?.heldCredits ?? 0;
  const totalVolume = Math.max(1, availableCredits + heldCredits + (stats?.creditsEarned || 0) + (stats?.creditsSpent || 0));
  const availablePct = Math.round((availableCredits / totalVolume) * 100);
  const heldPct = Math.round((heldCredits / totalVolume) * 100);
  const earnedPct = Math.round(((stats?.creditsEarned || 0) / totalVolume) * 100);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#0F172A]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Top Greeting Banner */}
        <div className="saas-page-header flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-indigo-100 bg-white/15 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>Verified Student Workspace</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Welcome back, {user?.name?.split(' ')[0] || 'Student'}
            </h1>
            <p className="text-sm text-indigo-100 mt-1">
              Manage your Campus Credits, active barter requests, and campus listings.
            </p>
          </div>

          {stats?.pendingIncomingRequests > 0 ? (
            <Link
              to="/requests"
              className="relative z-10 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white text-[#4338CA] hover:bg-indigo-50 font-bold text-xs transition-colors self-start sm:self-auto shadow-md"
            >
              <AlertCircle className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <span>{stats.pendingIncomingRequests} Pending Barter Requests</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <Link
              to="/marketplace/create"
              className="relative z-10 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-xs transition-colors self-start sm:self-auto backdrop-blur-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Listing</span>
            </Link>
          )}
        </div>

        {/* Balance & Activity Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="saas-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#64748B]">Available Credits</span>
              <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-100 text-[#F59E0B] flex items-center justify-center">
                <Coins className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-bold text-[#0F172A] tabular-nums">{availableCredits}</div>
            <p className="text-xs text-[#64748B] mt-1">Ready for peer skill barter</p>
          </div>

          <div className="saas-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#64748B]">Credits in Escrow</span>
              <div className="w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-100 text-[#06B6D4] flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-bold text-[#0F172A] tabular-nums">{heldCredits}</div>
            <p className="text-xs text-[#64748B] mt-1">Locked until session confirmation</p>
          </div>

          <div className="saas-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#64748B]">Lifetime Earned</span>
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 text-[#10B981] flex items-center justify-center">
                <ArrowDownLeft className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-bold text-[#10B981] tabular-nums">
              +{stats?.creditsEarned || 0}
            </div>
            <p className="text-xs text-[#64748B] mt-1">{stats?.hoursTaught || 0} hrs taught</p>
          </div>

          <div className="saas-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#64748B]">Lifetime Spent</span>
              <div className="w-9 h-9 rounded-xl bg-violet-50 border border-violet-100 text-[#7C3AED] flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-bold text-[#0F172A] tabular-nums">
              -{stats?.creditsSpent || 0}
            </div>
            <p className="text-xs text-[#64748B] mt-1">{stats?.hoursLearned || 0} hrs learned</p>
          </div>
        </div>

        {/* Credit Distribution & Quick Actions Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Credit Distribution Visualization */}
          <div className="lg:col-span-5 saas-card p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#4338CA]" />
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  Credit Allocation
                </h2>
              </div>
              <Link to="/ledger" className="text-xs font-semibold text-[#4338CA] hover:underline">
                View Ledger
              </Link>
            </div>

            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden flex my-2">
              <div
                style={{ width: `${Math.max(8, availablePct)}%` }}
                className="bg-[#4338CA] h-full"
                title={`Available: ${availableCredits}`}
              />
              {heldCredits > 0 && (
                <div
                  style={{ width: `${Math.max(6, heldPct)}%` }}
                  className="bg-[#06B6D4] h-full"
                  title={`Held: ${heldCredits}`}
                />
              )}
              {(stats?.creditsEarned || 0) > 0 && (
                <div
                  style={{ width: `${Math.max(6, earnedPct)}%` }}
                  className="bg-[#10B981] h-full"
                  title={`Earned: ${stats?.creditsEarned || 0}`}
                />
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-[#64748B] mt-2">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#4338CA]" />
                Available ({availableCredits})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#06B6D4]" />
                Escrow ({heldCredits})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                Earned ({stats?.creditsEarned || 0})
              </span>
            </div>
          </div>

          {/* Quick Actions Strip */}
          <div className="lg:col-span-7 saas-card p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                Quick Actions
              </span>
              <span className="text-xs text-[#64748B]">
                {myItems.length + mySkills.length} active listings
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <Link
                to="/marketplace/create"
                className="saas-btn-primary text-xs py-2.5 px-3"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>List Gear</span>
              </Link>
              <Link
                to="/skills/create"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-violet-700 text-white text-xs font-semibold transition shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Offer Skill</span>
              </Link>
              <Link
                to="/map"
                className="saas-btn-secondary text-xs py-2.5 px-3"
              >
                <MapPin className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>Campus Map</span>
              </Link>
              <Link
                to="/requests"
                className="saas-btn-secondary text-xs py-2.5 px-3"
              >
                <Coins className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Requests</span>
              </Link>
            </div>
          </div>
        </div>

        {/* My Listings Section (Tabs: Gear vs Skills) */}
        <div className="saas-card overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="inline-flex p-1 bg-slate-100 rounded-xl self-start">
              <button
                onClick={() => setActiveTab('items')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'items'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <Package className="w-3.5 h-3.5 text-[#4338CA]" />
                <span>My Gear Listings ({myItems.length})</span>
              </button>
              <button
                onClick={() => setActiveTab('skills')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'skills'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
                <span>My Skills ({mySkills.length})</span>
              </button>
            </div>

            <Link
              to={activeTab === 'items' ? '/marketplace/create' : '/skills/create'}
              className="text-xs font-semibold text-[#4338CA] hover:text-[#3730A3] inline-flex items-center gap-1 self-start sm:self-auto"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New {activeTab === 'items' ? 'Item' : 'Skill'}</span>
            </Link>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-16 bg-slate-100 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : (
              <>
                {/* Items Content */}
                {activeTab === 'items' && (
                  <div>
                    {myItems.length === 0 ? (
                      <div className="text-center py-10">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-[#64748B] flex items-center justify-center mx-auto mb-3">
                          <Package className="w-5 h-5" />
                        </div>
                        <p className="text-sm font-semibold text-[#0F172A] mb-1">
                          No gear listings yet
                        </p>
                        <p className="text-xs text-[#64748B] mb-4">
                          Put unused books, appliances, or lab gear back into campus circulation.
                        </p>
                        <Link to="/marketplace/create" className="saas-btn-primary text-xs">
                          <Plus className="w-3.5 h-3.5" />
                          <span>List an Item Now</span>
                        </Link>
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {myItems.map((item) => (
                          <div
                            key={item._id}
                            className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 px-3 -mx-3 rounded-xl transition-colors"
                          >
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span
                                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                    item.status === 'available'
                                      ? 'bg-emerald-50 text-[#10B981] border border-emerald-200'
                                      : item.status === 'reserved'
                                      ? 'bg-amber-50 text-[#F59E0B] border border-amber-200'
                                      : 'bg-slate-100 text-[#64748B] border border-slate-200'
                                  }`}
                                >
                                  {item.status}
                                </span>
                                <span className="text-[10px] uppercase font-semibold text-[#64748B]">
                                  {item.type}
                                </span>
                              </div>
                              <Link
                                to={`/marketplace/${item._id}`}
                                className="font-semibold text-sm text-[#0F172A] hover:text-[#4338CA] transition-colors"
                              >
                                {item.title}
                              </Link>
                              <p className="text-xs text-[#64748B] mt-0.5">
                                {item.type === 'rent' ? `₹${item.rentPerDay}/day` : `₹${item.price}`} ·{' '}
                                {item.safeZone?.name || 'Safe Zone'}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <select
                                value={item.status}
                                onChange={(e) => handleItemStatusChange(item._id, e.target.value)}
                                className="py-1.5 px-2.5 text-xs font-semibold rounded-xl border border-slate-200 bg-white text-[#0F172A] focus:outline-none focus:border-[#4338CA]"
                              >
                                <option value="available">Available</option>
                                <option value="reserved">Reserved</option>
                                <option value="sold">Sold</option>
                              </select>
                              <Link
                                to={`/marketplace/${item._id}/edit`}
                                className="p-2 text-[#64748B] hover:text-[#4338CA] hover:bg-indigo-50 rounded-xl transition-colors"
                                title="Edit Listing"
                              >
                                <Edit3 className="w-4 h-4" />
                              </Link>
                              <button
                                onClick={() => handleDeleteItem(item._id)}
                                className="p-2 text-[#64748B] hover:text-[#F43F5E] hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                                title="Delete Listing"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Skills Content */}
                {activeTab === 'skills' && (
                  <div>
                    {mySkills.length === 0 ? (
                      <div className="text-center py-10">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-[#64748B] flex items-center justify-center mx-auto mb-3">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <p className="text-sm font-semibold text-[#0F172A] mb-1">
                          No skill listings yet
                        </p>
                        <p className="text-xs text-[#64748B] mb-4">
                          Share your expertise or request peer mentorship using Campus Credits.
                        </p>
                        <Link to="/skills/create" className="saas-btn-primary text-xs">
                          <Plus className="w-3.5 h-3.5" />
                          <span>Offer a Skill Now</span>
                        </Link>
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {mySkills.map((s) => (
                          <div
                            key={s._id}
                            className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 px-3 -mx-3 rounded-xl transition-colors"
                          >
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span
                                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                    s.kind === 'offer'
                                      ? 'bg-indigo-50 text-[#4338CA] border border-indigo-100'
                                      : 'bg-violet-50 text-[#7C3AED] border border-violet-100'
                                  }`}
                                >
                                  {s.kind === 'offer' ? 'Offering' : 'Seeking'}
                                </span>
                                <span className="text-[10px] uppercase font-semibold text-[#64748B]">
                                  {s.mode}
                                </span>
                              </div>
                              <Link
                                to={`/skills/${s._id}`}
                                className="font-semibold text-sm text-[#0F172A] hover:text-[#4338CA] transition-colors"
                              >
                                {s.title}
                              </Link>
                              <p className="text-xs text-[#64748B] mt-0.5">
                                {s.creditsPerHour} Credits/hr · {s.safeZone?.name || 'Online'}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <Link
                                to={`/skills/${s._id}/edit`}
                                className="p-2 text-[#64748B] hover:text-[#4338CA] hover:bg-indigo-50 rounded-xl transition-colors"
                                title="Edit Skill"
                              >
                                <Edit3 className="w-4 h-4" />
                              </Link>
                              <button
                                onClick={() => handleDeleteSkill(s._id)}
                                className="p-2 text-[#64748B] hover:text-[#F43F5E] hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                                title="Delete Skill"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
