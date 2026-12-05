import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import ledgerService from '../services/ledgerService';
import { useAuth } from '../context/AuthContext';
import {
  Coins,
  FileText,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronLeft,
  ChevronRight,
  Gift,
  RotateCcw,
  Clock,
  ShieldCheck,
} from 'lucide-react';

const Ledger = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalTx, setTotalTx] = useState(0);

  const fetchLedger = useCallback(async () => {
    setLoading(true);
    try {
      const [txData, sumData] = await Promise.all([
        ledgerService.getMyLedger(page, 10),
        ledgerService.getSummary(),
      ]);
      setTransactions(txData.transactions || []);
      setTotalPages(txData.pages || 1);
      setTotalTx(txData.total || 0);
      setSummary(sumData.summary || null);
    } catch (err) {
      console.error('Error loading ledger:', err);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchLedger();
  }, [fetchLedger]);

  const getTypeBadge = (type) => {
    switch (type) {
      case 'signup_bonus':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#10B981] border border-emerald-200">
            <Gift className="w-3 h-3" /> Welcome Bonus
          </span>
        );
      case 'escrow_hold':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-[#F59E0B] border border-amber-200">
            <Clock className="w-3 h-3" /> Escrow Held
          </span>
        );
      case 'escrow_release_in':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#10B981] border border-emerald-200">
            <ArrowDownLeft className="w-3 h-3" /> Payment Received
          </span>
        );
      case 'escrow_release_out':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-[#4338CA] border border-indigo-200">
            <ArrowUpRight className="w-3 h-3" /> Payment Released
          </span>
        );
      case 'refund':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-violet-50 text-[#7C3AED] border border-violet-200">
            <RotateCcw className="w-3 h-3" /> Escrow Refund
          </span>
        );
      default:
        return (
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#64748B]">
            {type}
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#0F172A]">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="saas-page-header mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-indigo-100 text-[11px] font-bold uppercase tracking-wider mb-2.5">
            <FileText className="w-3.5 h-3.5 text-cyan-300" />
            Audit Ledger & Campus Credits
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Transaction Ledger
          </h1>
          <p className="text-sm text-indigo-100 mt-1">
            Tamper-resistant audit log tracking every credit hold, transfer, and peer settlement.
          </p>
        </div>

        {/* Summary Balance Cards */}
        {summary && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
            <div className="saas-card p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Available Credits
                </span>
                <Coins className="w-4 h-4 text-[#F59E0B]" />
              </div>
              <span className="text-2xl font-bold text-[#0F172A] tabular-nums">{summary.credits}</span>
            </div>

            <div className="saas-card p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  In Escrow
                </span>
                <Clock className="w-4 h-4 text-[#06B6D4]" />
              </div>
              <span className="text-2xl font-bold text-[#0F172A] tabular-nums">{summary.heldCredits}</span>
            </div>

            <div className="saas-card p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Lifetime Earned
                </span>
                <ArrowDownLeft className="w-4 h-4 text-[#10B981]" />
              </div>
              <span className="text-2xl font-bold text-[#10B981] tabular-nums">+{summary.totalEarned}</span>
            </div>

            <div className="saas-card p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Lifetime Spent
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#7C3AED]" />
              </div>
              <span className="text-2xl font-bold text-[#0F172A] tabular-nums">-{summary.totalSpent}</span>
            </div>
          </div>
        )}

        {/* Transactions Table */}
        <div className="saas-card overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-bold text-sm text-[#0F172A]">
              Recent Transactions ({totalTx})
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#10B981]">
              <ShieldCheck className="w-3.5 h-3.5" />
              All transactions verified atomically
            </span>
          </div>

          {loading ? (
            <div className="p-6 space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-12 bg-slate-100 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : transactions.length === 0 ? (
            <div className="p-12 text-center text-xs text-[#64748B]">
              No transactions recorded in ledger yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] border-b border-slate-100 text-[#64748B] uppercase tracking-wider text-[10px] font-bold">
                  <tr>
                    <th className="px-6 py-3.5">Date</th>
                    <th className="px-6 py-3.5">Type</th>
                    <th className="px-6 py-3.5">Details / Note</th>
                    <th className="px-6 py-3.5 text-right">Amount</th>
                    <th className="px-6 py-3.5 text-right">Balance After</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {transactions.map((tx) => {
                    const isPositive = tx.amount > 0;
                    return (
                      <tr key={tx._id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="px-6 py-4 text-[#64748B] whitespace-nowrap">
                          {new Date(tx.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">{getTypeBadge(tx.type)}</td>
                        <td className="px-6 py-4 text-[#0F172A] max-w-xs truncate">
                          {tx.note || (tx.request?.skill?.title ? `Session: ${tx.request.skill.title}` : '—')}
                        </td>
                        <td
                          className={`px-6 py-4 text-right font-bold whitespace-nowrap tabular-nums ${
                            isPositive ? 'text-[#10B981]' : 'text-[#0F172A]'
                          }`}
                        >
                          {isPositive ? `+${tx.amount}` : tx.amount} cr
                        </td>
                        <td className="px-6 py-4 text-right font-semibold text-[#64748B] whitespace-nowrap tabular-nums">
                          {tx.balanceAfter} cr
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {!loading && totalPages > 1 && (
            <div className="p-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-medium text-[#64748B]">
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="p-2 rounded-xl border border-slate-200 text-[#0F172A] hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="p-2 rounded-xl border border-slate-200 text-[#0F172A] hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Ledger;
