import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import skillService from '../services/skillService';
import requestService from '../services/requestService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import MapPreview from '../components/MapPreview';
import {
  Coins,
  MapPin,
  Globe,
  Radio,
  ArrowLeft,
  Edit3,
  Trash2,
  Send,
  X,
  Repeat,
} from 'lucide-react';

const SkillDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [skill, setSkill] = useState(null);
  const [safeZones, setSafeZones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Request Modal State
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [hours, setHours] = useState(1);
  const [message, setMessage] = useState('');
  const [proposedSafeZone, setProposedSafeZone] = useState('');
  const [submittingRequest, setSubmittingRequest] = useState(false);

  useEffect(() => {
    const fetchSkillAndZones = async () => {
      setLoading(true);
      setError('');
      try {
        const [skillData, zoneData] = await Promise.all([
          skillService.getSkillById(id),
          skillService.getSafeZones(),
        ]);
        setSkill(skillData.skill);
        const zones = zoneData.safeZones || [];
        setSafeZones(zones);
        if (skillData.skill?.safeZone?._id) {
          setProposedSafeZone(skillData.skill.safeZone._id);
        } else if (zones.length > 0) {
          setProposedSafeZone(zones[0]._id);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Skill not found');
      } finally {
        setLoading(false);
      }
    };
    fetchSkillAndZones();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this skill listing?')) return;
    try {
      await skillService.deleteSkill(id);
      showToast('success', 'Skill listing deleted');
      navigate('/skills');
    } catch (err) {
      showToast('error', err.response?.data?.message || 'Failed to delete skill');
    }
  };

  const handleSendRequest = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setSubmittingRequest(true);
    try {
      await requestService.createRequest({
        skillId: skill._id,
        hours: Number(hours),
        message: message.trim(),
        proposedSafeZone: proposedSafeZone || undefined,
      });
      showToast('success', 'Barter session request sent to peer!');
      setShowRequestModal(false);
      navigate('/requests');
    } catch (err) {
      showToast('error', err.response?.data?.message || 'Failed to send request');
    } finally {
      setSubmittingRequest(false);
    }
  };

  const isOwner = user && skill && skill.owner && (user._id === skill.owner._id || user._id === skill.owner);
  const liveCost = skill ? skill.creditsPerHour * hours : 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#0F172A]">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/skills"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#4338CA] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Skills</span>
        </Link>

        {loading && (
          <div className="py-24 flex flex-col items-center justify-center">
            <div className="w-9 h-9 border-[3px] border-[#4338CA] border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-xs font-semibold text-[#64748B]">Loading skill details...</p>
          </div>
        )}

        {!loading && error && (
          <div className="bg-rose-50 border border-rose-200 text-[#F43F5E] p-8 rounded-2xl text-center">
            <p className="font-bold text-sm mb-1">Notice</p>
            <p className="text-xs">{error}</p>
          </div>
        )}

        {!loading && !error && skill && (
          <div className="space-y-6">
            <div className="saas-card p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span
                      className={`text-[11px] font-bold uppercase px-3 py-1 rounded-full border ${
                        skill.kind === 'offer'
                          ? 'bg-indigo-50 text-[#4338CA] border-indigo-100'
                          : 'bg-violet-50 text-[#7C3AED] border-violet-100'
                      }`}
                    >
                      {skill.kind === 'offer' ? 'Offering Skill' : 'Seeking Skill'}
                    </span>

                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-[#0F172A]">
                      {skill.category}
                    </span>

                    <span
                      className={`text-[11px] font-bold uppercase px-2.5 py-1 rounded-full flex items-center gap-1 border ${
                        skill.mode === 'in-person'
                          ? 'bg-emerald-50 text-[#10B981] border-emerald-200'
                          : skill.mode === 'online'
                          ? 'bg-cyan-50 text-cyan-700 border-cyan-200'
                          : 'bg-violet-50 text-[#7C3AED] border-violet-200'
                      }`}
                    >
                      {skill.mode === 'in-person' && <MapPin className="w-3 h-3" />}
                      {skill.mode === 'online' && <Globe className="w-3 h-3" />}
                      {skill.mode === 'both' && <Radio className="w-3 h-3" />}
                      {skill.mode === 'both' ? 'Hybrid / Both' : skill.mode}
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight leading-snug">
                    {skill.title}
                  </h1>
                </div>

                {/* Rate Card */}
                <div className="self-start bg-amber-50/80 border border-amber-200 px-4 py-3 rounded-xl flex flex-col items-start sm:items-end shrink-0">
                  <span className="text-[10px] font-bold uppercase text-amber-800 tracking-wider">
                    Session Rate
                  </span>
                  <div className="flex items-center gap-1.5 text-2xl font-bold text-amber-900 tabular-nums mt-0.5">
                    <Coins className="w-5 h-5 text-[#F59E0B]" />
                    <span>{skill.creditsPerHour}</span>
                    <span className="text-xs font-semibold text-amber-800">Credits/hr</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mt-6 pt-5 border-t border-slate-100">
                <h3 className="text-[11px] font-bold uppercase text-[#64748B] tracking-wider mb-2">
                  Description
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed whitespace-pre-line">
                  {skill.description || 'No detailed description provided by the student.'}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                {!isOwner ? (
                  <button
                    onClick={() => setShowRequestModal(true)}
                    className="saas-btn-primary w-full sm:w-auto px-7 py-3"
                  >
                    <Send className="w-4 h-4" />
                    <span>Request Barter Session ({skill.creditsPerHour} cr/hr)</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <Link
                      to={`/skills/${skill._id}/edit`}
                      className="saas-btn-secondary flex-1 sm:flex-none text-xs"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Skill</span>
                    </Link>
                    <button
                      onClick={handleDelete}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-50 text-[#F43F5E] hover:bg-rose-100 border border-rose-200 text-xs font-semibold transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Skill</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Designated Safe Zone with Map Preview */}
            {skill.safeZone && (
              <div>
                <h3 className="font-bold text-sm text-[#0F172A] mb-3 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#06B6D4]" />
                  <span>Designated Campus Safe Zone for this Skill</span>
                </h3>
                <MapPreview zone={skill.safeZone} height="220px" />
              </div>
            )}
          </div>
        )}

        {/* Request Session Modal */}
        {showRequestModal && skill && (
          <div className="fixed inset-0 z-50 bg-[#0F172A]/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 sm:p-7 max-w-md w-full border border-slate-200 shadow-2xl relative">
              <button
                onClick={() => setShowRequestModal(false)}
                className="absolute top-5 right-5 p-1.5 text-[#64748B] hover:text-[#0F172A] rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-[#4338CA] flex items-center justify-center">
                  <Repeat className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg">Request Barter Session</h3>
              </div>
              <p className="text-xs text-[#64748B] mb-5">
                Connect with {skill.owner?.name} for "{skill.title}"
              </p>

              <form onSubmit={handleSendRequest} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Session Duration (Hours)
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => setHours(h)}
                        className={`py-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                          hours === h
                            ? 'bg-[#4338CA] text-white border-[#4338CA] shadow-sm'
                            : 'bg-[#F8FAFC] text-[#0F172A] border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {h} {h === 1 ? 'hr' : 'hrs'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Cost Computation */}
                <div className="p-3.5 bg-amber-50/80 rounded-xl border border-amber-200 flex items-center justify-between">
                  <span className="text-xs font-semibold text-amber-900">Total Escrow Cost</span>
                  <div className="flex items-center gap-1.5 text-base font-bold text-amber-900 tabular-nums">
                    <Coins className="w-4 h-4 text-[#F59E0B]" />
                    <span>{liveCost} Credits</span>
                    <span className="text-[11px] text-amber-800 font-medium">
                      ({hours}h × {skill.creditsPerHour}cr)
                    </span>
                  </div>
                </div>

                {skill.mode !== 'online' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      Proposed Meetup Safe Zone
                    </label>
                    <select
                      value={proposedSafeZone}
                      onChange={(e) => setProposedSafeZone(e.target.value)}
                      className="saas-input text-xs font-medium"
                    >
                      {safeZones.map((z) => (
                        <option key={z._id} value={z._id}>
                          {z.icon || '📍'} {z.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Note for Peer (Optional, max 300 chars)
                  </label>
                  <textarea
                    rows={2}
                    maxLength={300}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Suggest a date, time, or topics you want to cover..."
                    className="saas-input text-xs"
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowRequestModal(false)}
                    className="saas-btn-secondary flex-1 text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submittingRequest}
                    className="saas-btn-primary flex-1 text-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submittingRequest ? 'Sending...' : 'Send Request'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default SkillDetail;
