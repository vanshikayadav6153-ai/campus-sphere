import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import itemService from '../services/itemService';
import {
  Search,
  Plus,
  MapPin,
  Package,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  RotateCcw,
} from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Gear' },
  { id: 'appliances', label: 'Hostel Utilities (Irons/Cookers)' },
  { id: 'textbooks', label: 'Textbooks' },
  { id: 'electronics', label: 'Electronics & Calc' },
  { id: 'drafters', label: 'Engineering Drafters' },
  { id: 'uniforms', label: 'Lab Coats & Uniforms' },
  { id: 'other', label: 'Other Gear' },
];

const Marketplace = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all'); // 'all' | 'sell' | 'rent'
  const [statusFilter, setStatusFilter] = useState('available'); // default hides sold

  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {
        page,
        limit: 12,
        status: statusFilter,
      };
      if (searchQuery.trim()) params.q = searchQuery.trim();
      if (selectedCategory !== 'all') params.category = selectedCategory;
      if (selectedType !== 'all') params.type = selectedType;

      const data = await itemService.getItems(params);
      setItems(data.items || []);
      setTotalPages(data.pages || 1);
      setTotalItems(data.total || 0);
    } catch (err) {
      console.error('Error fetching marketplace items:', err);
      setError('Unable to load marketplace items. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, selectedCategory, selectedType, statusFilter]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchItems();
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedType('all');
    setStatusFilter('available');
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#0F172A]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Banner */}
        <div className="saas-page-header flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-indigo-100 text-[11px] font-bold uppercase tracking-wider mb-2.5">
              <ShoppingBag className="w-3.5 h-3.5 text-cyan-300" />
              Circular Campus Marketplace
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Student Gear & Hostel Utilities
            </h1>
            <p className="text-sm text-indigo-100 mt-1 max-w-xl">
              Buy, sell, or rent irons, cookers, textbooks, and lab coats. Handover safely at verified campus safe zones.
            </p>
          </div>

          <Link
            to="/marketplace/create"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white text-[#4338CA] hover:bg-indigo-50 text-sm font-bold rounded-xl shadow-md transition-colors self-start md:self-auto shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>List an Item</span>
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="saas-card p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Input */}
            <form onSubmit={handleSearchSubmit} className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search items (iron, kettle, engineering maths, drafter)..."
                className="saas-input pl-10 py-2.5 text-xs sm:text-sm"
              />
            </form>

            {/* Category Filter */}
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

            {/* Type Filter */}
            <div className="md:col-span-2">
              <select
                value={selectedType}
                onChange={(e) => {
                  setSelectedType(e.target.value);
                  setPage(1);
                }}
                className="saas-input py-2.5 text-xs sm:text-sm font-medium"
              >
                <option value="all">All Types</option>
                <option value="sell">Buy Only</option>
                <option value="rent">Rent Only</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="md:col-span-2">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="saas-input py-2.5 text-xs sm:text-sm font-medium"
              >
                <option value="available">Available Only</option>
                <option value="all">Include Sold / Reserved</option>
                <option value="sold">Sold Items</option>
              </select>
            </div>
          </div>
        </div>

        {/* Count summary */}
        <div className="flex items-center justify-between text-xs text-[#64748B] mb-5 px-1">
          <span>
            Showing <strong className="text-[#0F172A]">{totalItems}</strong> listings
          </span>
          {(searchQuery || selectedCategory !== 'all' || selectedType !== 'all' || statusFilter !== 'available') && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[#4338CA] hover:text-[#3730A3] font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="saas-card p-4 animate-pulse space-y-3">
                <div className="w-full h-44 bg-slate-100 rounded-xl" />
                <div className="h-4 bg-slate-100 rounded w-3/4" />
                <div className="h-3 bg-slate-100 rounded w-1/2" />
                <div className="h-8 bg-slate-50 rounded-xl" />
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
        {!loading && !error && items.length === 0 && (
          <div className="saas-card p-12 text-center max-w-md mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-[#4338CA] border border-indigo-100 flex items-center justify-center mx-auto mb-4">
              <Package className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A] mb-1">No items found</h3>
            <p className="text-xs text-[#64748B] mb-6 leading-relaxed">
              No campus gear matched your search criteria. Try clearing filters or be the first to list an item!
            </p>
            <div className="flex items-center justify-center gap-2.5">
              {(searchQuery || selectedCategory !== 'all' || selectedType !== 'all' || statusFilter !== 'available') && (
                <button onClick={resetFilters} className="saas-btn-secondary text-xs">
                  Clear Filters
                </button>
              )}
              <Link to="/marketplace/create" className="saas-btn-primary text-xs">
                <Plus className="w-4 h-4" />
                <span>List Your Gear</span>
              </Link>
            </div>
          </div>
        )}

        {/* Card Grid */}
        {!loading && !error && items.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {items.map((item) => (
              <Link
                key={item._id}
                to={`/marketplace/${item._id}`}
                className="saas-card-interactive flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Image Container */}
                  <div className="w-full h-44 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                    {item.images && item.images.length > 0 && item.images[0] ? (
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="text-slate-300 flex flex-col items-center">
                        <Package className="w-10 h-10" />
                        <span className="text-[11px] text-[#64748B] mt-1 font-medium">No Photo</span>
                      </div>
                    )}

                    {/* Status Badge */}
                    <div className="absolute top-3 left-3">
                      <span
                        className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full shadow-sm ${
                          item.status === 'available'
                            ? 'bg-[#10B981] text-white'
                            : item.status === 'reserved'
                            ? 'bg-[#F59E0B] text-white'
                            : 'bg-[#0F172A] text-slate-200'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    {/* Type Badge */}
                    <div className="absolute top-3 right-3">
                      <span
                        className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-lg shadow-sm ${
                          item.type === 'rent'
                            ? 'bg-[#7C3AED] text-white'
                            : 'bg-[#4338CA] text-white'
                        }`}
                      >
                        {item.type === 'rent' ? 'For Rent' : 'For Sale'}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4">
                    <span className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider block mb-1">
                      {item.category}
                    </span>

                    <h3 className="font-bold text-[#0F172A] text-sm group-hover:text-[#4338CA] transition-colors line-clamp-1 mb-1.5">
                      {item.title}
                    </h3>

                    <div className="text-lg font-bold text-[#0F172A] mb-3 tabular-nums">
                      {item.type === 'rent' ? (
                        <span>
                          ₹{item.rentPerDay}{' '}
                          <span className="text-xs font-medium text-[#64748B]">/day</span>
                        </span>
                      ) : (
                        <span>₹{item.price}</span>
                      )}
                    </div>

                    {item.safeZone && (
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                        <MapPin className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" />
                        <span className="truncate">{item.safeZone.name}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="px-4 py-3 bg-[#F8FAFC] border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[#0F172A] truncate font-medium">
                    {item.owner?.name || 'Student'}
                  </span>
                  <span className="text-[11px] text-[#64748B]">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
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

export default Marketplace;
