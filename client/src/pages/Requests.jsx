import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import requestService from '../services/requestService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  Coins,
  Repeat,
  CheckCircle,
  Clock,
  MapPin,
  Check,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Requests = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('incoming'); // 'incoming' | 'outgoing'
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    try {
      const data = await requestService.getMyRequests(activeTab);
      setRequests(data.requests || []);
    } catch (err) {
      showToast('error', 'Failed to load requests');
    } finally {
      setLoading(false);
    }
  }, [activeTab, showToast]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleAction = async (actionFn, reqId, successMsg) => {
    setActionLoading(reqId);
    try {
      await actionFn(reqId);
      showToast('success', successMsg);
      fetchRequests();
    } catch (err) {
      showToast('error', err.response?.data?.message || 'Action failed');
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#0F172A]">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="saas-page-header mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-indigo-100 text-[11px] font-bold uppercase tracking-wider mb-2.5">
            <Repeat className="w-3.5 h-3.5 text-cyan-300" />
            Campus Escrow & Double Confirmation
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Barter Session Requests
          </h1>
          <p className="text-sm text-indigo-100 mt-1">
            Accept session requests, hold credits safely in escrow, and confirm completion together.
          </p>
        </div>

        {/* Segmented Tab Toggle */}
        <div className="bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-sm inline-flex mb-6 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('incoming')}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'incoming'
                ? 'bg-[#4338CA] text-white shadow-sm'
                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-slate-50'
            }`}
          >
            Incoming (You are Provider)
          </button>
          <button
            onClick={() => setActiveTab('outgoing')}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'outgoing'
                ? 'bg-[#4338CA] text-white shadow-sm'
                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-slate-50'
            }`}
          >
            Outgoing (You Requested)
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="saas-card p-6 animate-pulse h-32" />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && requests.length === 0 && (
          <div className="saas-card p-12 text-center max-w-md mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-[#4338CA] border border-indigo-100 flex items-center justify-center mx-auto mb-4">
              <Repeat className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[#0F172A] text-base mb-1">No {activeTab} requests</h3>
            <p className="text-xs text-[#64748B] mb-6 leading-relaxed">
              {activeTab === 'incoming'
                ? 'When peers request your offered skills, their requests will appear here.'
                : 'Browse the skill barter board to request peer mentorship.'}
            </p>
            <Link to="/skills" className="saas-btn-primary text-xs">
              <span>Explore Skills</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Cards */}
        {!loading && requests.length > 0 && (
          <div className="space-y-4">
            {requests.map((req) => {
              const isLearner = user && req.learner && user._id === req.learner._id;
              const isProvider = user && req.provider && user._id === req.provider._id;
              const otherPerson = isLearner ? req.provider : req.learner;
              const isBusy = actionLoading === req._id;

              return (
                <div
                  key={req._id}
                  className="saas-card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                >
                  <div className="flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                          req.status === 'pending'
                            ? 'bg-amber-50 text-[#F59E0B] border-amber-200'
                            : req.status === 'accepted'
                            ? 'bg-cyan-50 text-cyan-700 border-cyan-200'
                            : req.status === 'completed'
                            ? 'bg-emerald-50 text-[#10B981] border-emerald-200'
                            : 'bg-slate-100 text-[#64748B] border-slate-200'
                        }`}
                      >
                        {req.status}
                      </span>

                      <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-md bg-slate-100 text-[#64748B]">
                        {isProvider ? 'You: Provider (Earns)' : 'You: Learner (Pays)'}
                      </span>

                      <span className="text-xs text-[#64748B]">
                        {new Date(req.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h3 className="font-bold text-[#0F172A] text-base">
                      {req.skill?.title || 'Skill Listing'}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-medium">{isProvider ? 'Learner:' : 'Provider:'}</span>
                      <span className="font-semibold text-[#0F172A]">{otherPerson?.name}</span>
                      <span className="text-slate-400 font-mono">({otherPerson?.email})</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs pt-1">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200 font-semibold text-[#0F172A]">
                        <Clock className="w-3.5 h-3.5 text-[#4338CA]" />
                        {req.hours} {req.hours === 1 ? 'Hour' : 'Hours'}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 font-bold text-amber-900 flex items-center gap-1 tabular-nums">
                        <Coins className="w-3.5 h-3.5 text-[#F59E0B]" />
                        {req.credits} Credits {req.status === 'accepted' && '(Escrow Held)'}
                      </span>
                      {req.proposedSafeZone && (
                        <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200 text-[#64748B] flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#06B6D4]" />
                          {req.proposedSafeZone.name}
                        </span>
                      )}
                    </div>

                    {req.message && (
                      <p className="text-xs text-[#64748B] bg-[#F8FAFC] p-3 rounded-xl border border-slate-100 italic">
                        "{req.message}"
                      </p>
                    )}

                    {req.status === 'accepted' && (
                      <div className="flex items-center gap-3 text-xs pt-1 font-semibold">
                        <span className={req.learnerConfirmed ? 'text-[#10B981]' : 'text-[#64748B]'}>
                          {req.learnerConfirmed ? '✓ Learner Confirmed' : '○ Learner Pending'}
                        </span>
                        <span className="text-slate-300">|</span>
                        <span className={req.providerConfirmed ? 'text-[#10B981]' : 'text-[#64748B]'}>
                          {req.providerConfirmed ? '✓ Provider Confirmed' : '○ Provider Pending'}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Right Actions */}
                  <div className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto shrink-0">
                    {isProvider && req.status === 'pending' && (
                      <>
                        <button
                          disabled={isBusy}
                          onClick={() =>
                            handleAction(
                              requestService.acceptRequest,
                              req._id,
                              'Session accepted! Credits held in escrow.'
                            )
                          }
                          className="w-full sm:w-auto px-4 py-2 bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-semibold rounded-xl transition shadow-sm cursor-pointer"
                        >
                          {isBusy ? 'Processing...' : 'Accept Session'}
                        </button>
                        <button
                          disabled={isBusy}
                          onClick={() =>
                            handleAction(
                              requestService.rejectRequest,
                              req._id,
                              'Session request rejected'
                            )
                          }
                          className="saas-btn-secondary w-full sm:w-auto text-xs py-2"
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {req.status === 'accepted' && (
                      <>
                        {((isLearner && !req.learnerConfirmed) ||
                          (isProvider && !req.providerConfirmed)) && (
                          <button
                            disabled={isBusy}
                            onClick={() =>
                              handleAction(
                                requestService.confirmRequest,
                                req._id,
                                'Completion confirmed! Escrow released if both agreed.'
                              )
                            }
                            className="saas-btn-primary w-full sm:w-auto text-xs py-2"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Confirm Completed</span>
                          </button>
                        )}

                        {((isLearner && req.learnerConfirmed) ||
                          (isProvider && req.providerConfirmed)) && (
                          <span className="text-xs font-semibold text-[#10B981] flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>Confirmed by you</span>
                          </span>
                        )}
                      </>
                    )}

                    {(req.status === 'pending' || req.status === 'accepted') && (
                      <button
                        disabled={isBusy}
                        onClick={() =>
                          handleAction(
                            requestService.cancelRequest,
                            req._id,
                            'Session cancelled (escrow refunded if applicable)'
                          )
                        }
                        className="w-full sm:w-auto px-3 py-2 text-[#F43F5E] hover:bg-rose-50 rounded-xl text-xs font-semibold transition cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Requests;
