import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import itemService from '../services/itemService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import MapPreview from '../components/MapPreview';
import {
  ArrowLeft,
  ShieldCheck,
  Package,
  Edit3,
  Trash2,
  MapPin,
} from 'lucide-react';

const ItemDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await itemService.getItemById(id);
        setItem(data.item);
      } catch (err) {
        setError(err.response?.data?.message || 'Item listing not found');
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    if (!item) return;
    setUpdatingStatus(true);
    try {
      const data = await itemService.updateItemStatus(item._id, newStatus);
      setItem(data.item);
      showToast('success', `Listing marked as ${newStatus.toUpperCase()}`);
    } catch (err) {
      showToast('error', err.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      await itemService.deleteItem(id);
      showToast('success', 'Listing deleted successfully');
      navigate('/marketplace');
    } catch (err) {
      showToast('error', err.response?.data?.message || 'Failed to delete listing');
    }
  };

  const isOwner = user && item && item.owner && (user._id === item.owner._id || user._id === item.owner);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#0F172A]">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/marketplace"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#4338CA] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </Link>

        {loading && (
          <div className="py-24 flex flex-col items-center justify-center">
            <div className="w-9 h-9 border-[3px] border-[#4338CA] border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-xs font-semibold text-[#64748B]">Loading item details...</p>
          </div>
        )}

        {!loading && error && (
          <div className="bg-rose-50 border border-rose-200 text-[#F43F5E] p-8 rounded-2xl text-center">
            <p className="font-bold text-sm mb-1">Listing Error</p>
            <p className="text-xs">{error}</p>
          </div>
        )}

        {!loading && !error && item && (
          <div className="space-y-6">
            <div className="saas-card p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Images */}
                <div className="rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 flex items-center justify-center min-h-[280px]">
                  {item.images && item.images.length > 0 && item.images[0] ? (
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="w-full h-full object-cover max-h-[380px]"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-slate-300 py-16">
                      <Package className="w-14 h-14" />
                      <span className="text-xs text-[#64748B] mt-2 font-medium">No photo uploaded</span>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span
                        className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                          item.status === 'available'
                            ? 'bg-emerald-50 text-[#10B981] border-emerald-200'
                            : item.status === 'reserved'
                            ? 'bg-amber-50 text-[#F59E0B] border-amber-200'
                            : 'bg-slate-100 text-[#64748B] border-slate-200'
                        }`}
                      >
                        {item.status}
                      </span>
                      <span
                        className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-md ${
                          item.type === 'rent'
                            ? 'bg-violet-50 text-[#7C3AED] border border-violet-100'
                            : 'bg-indigo-50 text-[#4338CA] border border-indigo-100'
                        }`}
                      >
                        {item.type === 'rent' ? 'For Rent' : 'For Sale'}
                      </span>
                      <span className="text-xs font-medium text-[#64748B] capitalize">
                        {item.category}
                      </span>
                    </div>

                    <h1 className="text-2xl font-bold text-[#0F172A] mb-2 leading-tight">
                      {item.title}
                    </h1>

                    <div className="text-3xl font-bold text-[#0F172A] mb-5 tabular-nums">
                      {item.type === 'rent' ? (
                        <span>
                          ₹{item.rentPerDay}{' '}
                          <span className="text-sm font-medium text-[#64748B]">/day</span>
                        </span>
                      ) : (
                        <span>₹{item.price}</span>
                      )}
                    </div>

                    <div className="border-t border-slate-100 pt-4">
                      <h3 className="text-[11px] font-bold uppercase text-[#64748B] tracking-wider mb-1.5">
                        Description
                      </h3>
                      <p className="text-sm text-[#64748B] leading-relaxed whitespace-pre-line">
                        {item.description || 'No additional description provided.'}
                      </p>
                    </div>
                  </div>

                  {/* Seller Status Controls */}
                  {isOwner ? (
                    <div className="mt-6 pt-4 border-t border-slate-100 bg-[#F8FAFC] p-4 rounded-xl border border-slate-200/80">
                      <label className="block text-xs font-semibold text-[#0F172A] mb-2">
                        Manage Item Status (Seller Control)
                      </label>
                      <div className="flex items-center gap-2">
                        <select
                          value={item.status}
                          disabled={updatingStatus}
                          onChange={(e) => handleStatusChange(e.target.value)}
                          className="saas-input py-2 text-xs font-semibold flex-1"
                        >
                          <option value="available">Available (Active in search)</option>
                          <option value="reserved">Reserved (Meeting arranged)</option>
                          <option value="sold">Sold (Mark as completed)</option>
                        </select>
                        <Link
                          to={`/marketplace/${item._id}/edit`}
                          className="p-2 text-[#4338CA] hover:bg-indigo-50 rounded-xl border border-indigo-200 bg-white transition-colors"
                          title="Edit Listing"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={handleDelete}
                          className="p-2 text-[#F43F5E] hover:bg-rose-50 rounded-xl border border-rose-200 bg-white transition-colors cursor-pointer"
                          title="Delete Listing"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <div className="p-3.5 bg-emerald-50/80 rounded-xl border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2.5">
                        <ShieldCheck className="w-5 h-5 text-[#10B981] shrink-0" />
                        <span>
                          Campus Gated Trade: Arrange physical meetup at the verified safe zone below.
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Safe Zone Preview */}
            {item.safeZone && (
              <div>
                <h3 className="font-bold text-sm text-[#0F172A] mb-3 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#06B6D4]" />
                  <span>Designated Safe Pickup Zone</span>
                </h3>
                <MapPreview zone={item.safeZone} height="220px" />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default ItemDetail;
