import React, { useState, useEffect, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import mapService from '../services/mapService';
import { createEmojiIcon } from '../components/MapPreview';
import {
  ShieldCheck,
  Package,
  BookOpen,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

function MapFlyController({ targetCoordinates, bounds }) {
  const map = useMap();

  useEffect(() => {
    if (targetCoordinates) {
      map.flyTo(targetCoordinates, 17, { duration: 1.2 });
    } else if (bounds && bounds.length > 0) {
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [map, targetCoordinates, bounds]);

  return null;
}

const MapPage = () => {
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedZone, setSelectedZone] = useState(null);
  const [zoneListings, setZoneListings] = useState({ items: [], skills: [] });
  const [listingsLoading, setListingsLoading] = useState(false);
  const [flyCoords, setFlyCoords] = useState(null);

  const markerRefs = useRef({});

  useEffect(() => {
    const fetchZoneStats = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await mapService.getStats();
        const loadedZones = data.safeZones || [];
        setZones(loadedZones);

        if (loadedZones.length > 0) {
          handleSelectZone(loadedZones[0], false);
        }
      } catch (err) {
        console.error('Failed to load safe zone stats:', err);
        setError('Unable to load campus safe zones. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchZoneStats();
  }, []);

  const handleSelectZone = async (zone, shouldFly = true) => {
    setSelectedZone(zone);
    if (shouldFly && zone.coordinates) {
      setFlyCoords(zone.coordinates);
      if (markerRefs.current[zone._id]) {
        markerRefs.current[zone._id].openPopup();
      }
    }

    setListingsLoading(true);
    try {
      const data = await mapService.getZoneListings(zone._id);
      setZoneListings({
        items: data.items || [],
        skills: data.skills || [],
      });
    } catch (err) {
      console.error('Failed to load listings for zone:', err);
      setZoneListings({ items: [], skills: [] });
    } finally {
      setListingsLoading(false);
    }
  };

  const { center, bounds } = useMemo(() => {
    if (!zones.length) {
      return { center: [28.6692, 77.4538], bounds: [] };
    }
    const validCoords = zones.filter((z) => z.coordinates?.length === 2).map((z) => z.coordinates);
    if (!validCoords.length) {
      return { center: [28.6692, 77.4538], bounds: [] };
    }

    const avgLat = validCoords.reduce((sum, c) => sum + c[0], 0) / validCoords.length;
    const avgLng = validCoords.reduce((sum, c) => sum + c[1], 0) / validCoords.length;

    return {
      center: [avgLat, avgLng],
      bounds: validCoords,
    };
  }, [zones]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#0F172A]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col">
        {/* Header Title */}
        <div className="saas-page-header mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-indigo-100 text-[11px] font-bold uppercase tracking-wider mb-2.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              Zero-Trust Campus Security
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Campus Safe-Handover Map
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100 mt-1">
              Verified physical handover checkpoints. Every marketplace exchange and in-person skill session happens here.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-white bg-white/15 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-white/20 self-start sm:self-auto shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>{zones.length || 5} Active Campus Safe Zones</span>
          </div>
        </div>

        {/* Loading & Error States */}
        {loading && (
          <div className="h-[60vh] flex flex-col items-center justify-center saas-card">
            <div className="w-9 h-9 border-[3px] border-[#4338CA] border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-xs font-semibold text-[#64748B]">Initializing campus spatial map...</p>
          </div>
        )}

        {!loading && error && (
          <div className="p-8 bg-rose-50 border border-rose-200 text-[#F43F5E] rounded-2xl text-center">
            <p className="font-bold text-sm mb-1">Map Initialization Notice</p>
            <p className="text-xs">{error}</p>
          </div>
        )}

        {/* Map & Side Panel Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-[550px]">
            {/* Interactive Leaflet Map Container */}
            <div className="lg:col-span-7 xl:col-span-8 rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm relative min-h-[420px] lg:min-h-full h-[55vh] lg:h-[calc(100vh-14rem)] bg-white">
              <MapContainer
                center={center}
                zoom={17}
                scrollWheelZoom={true}
                style={{ height: '100%', width: '100%' }}
                className="z-0"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapFlyController targetCoordinates={flyCoords} bounds={bounds} />

                {zones.map((zone) => {
                  if (!zone.coordinates || zone.coordinates.length < 2) return null;
                  const [lat, lng] = zone.coordinates;
                  const icon = createEmojiIcon(zone.icon || '📍');

                  return (
                    <Marker
                      key={zone._id}
                      position={[lat, lng]}
                      icon={icon}
                      ref={(ref) => {
                        if (ref) markerRefs.current[zone._id] = ref;
                      }}
                      eventHandlers={{
                        click: () => handleSelectZone(zone, false),
                      }}
                    >
                      <Popup className="custom-popup">
                        <div className="p-1 max-w-[220px] font-sans">
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-lg">{zone.icon || '📍'}</span>
                            <h4 className="font-bold text-[#0F172A] text-xs leading-tight">{zone.name}</h4>
                          </div>

                          <p className="text-[11px] text-[#64748B] mb-2 leading-relaxed">
                            {zone.safetyNote}
                          </p>

                          <div className="flex items-center gap-2 text-[10px] font-semibold text-[#0F172A] bg-[#F8FAFC] p-1.5 rounded-lg border border-slate-100 mb-2">
                            <span>{zone.availableItemsCount || 0} Items</span>
                            <span>·</span>
                            <span>{zone.openSkillsCount || 0} Skills</span>
                          </div>

                          <button
                            onClick={() => handleSelectZone(zone, true)}
                            className="w-full py-1.5 bg-[#4338CA] text-white text-[11px] font-semibold rounded-lg hover:bg-[#3730A3] transition cursor-pointer"
                          >
                            View listings here
                          </button>
                        </div>
                      </Popup>
                    </Marker>
                  );
                })}
              </MapContainer>
            </div>

            {/* Side Panel */}
            <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-4 overflow-y-auto lg:max-h-[calc(100vh-14rem)] pr-0.5">
              {/* Zones Selector List */}
              <div className="saas-card p-5">
                <h3 className="font-bold text-sm text-[#0F172A] mb-3 flex items-center justify-between">
                  <span>Campus Safe Zones</span>
                  <span className="text-[11px] font-medium text-[#64748B]">Click to inspect</span>
                </h3>

                <div className="space-y-2">
                  {zones.map((zone) => {
                    const isSelected = selectedZone?._id === zone._id;
                    return (
                      <button
                        key={zone._id}
                        onClick={() => handleSelectZone(zone, true)}
                        className={`w-full text-left p-3 rounded-xl transition-all border flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-[#4338CA] text-white border-[#4338CA] shadow-sm'
                            : 'bg-[#F8FAFC] hover:bg-slate-100 border-slate-200/70 text-[#0F172A]'
                        }`}
                      >
                        <div className="flex items-center gap-3 truncate">
                          <span className="text-xl shrink-0">{zone.icon || '📍'}</span>
                          <div className="truncate">
                            <p className="font-semibold text-xs truncate">{zone.name}</p>
                            <p
                              className={`text-[10px] truncate ${
                                isSelected ? 'text-indigo-100' : 'text-[#64748B]'
                              }`}
                            >
                              {zone.safetyNote}
                            </p>
                          </div>
                        </div>

                        <div
                          className={`flex items-center gap-2 text-[10px] font-bold px-2 py-1 rounded-lg shrink-0 ml-2 ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-white text-[#0F172A] border border-slate-200'
                          }`}
                        >
                          <span className="inline-flex items-center gap-0.5">
                            <Package className="w-3 h-3" /> {zone.availableItemsCount || 0}
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            <Sparkles className="w-3 h-3" /> {zone.openSkillsCount || 0}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Zone Listings Details */}
              {selectedZone && (
                <div className="saas-card p-5 flex-1 flex flex-col">
                  <div className="pb-4 border-b border-slate-100 flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{selectedZone.icon || '📍'}</span>
                        <h3 className="font-bold text-sm text-[#0F172A]">{selectedZone.name}</h3>
                      </div>
                      <p className="text-[11px] text-[#64748B] mt-1 leading-relaxed">
                        {selectedZone.description}
                      </p>
                    </div>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${selectedZone.coordinates[0]},${selectedZone.coordinates[1]}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-[#F8FAFC] hover:bg-indigo-50 border border-slate-200 text-[#4338CA] transition-colors shrink-0"
                      title="Open in Google Maps"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="mt-4 space-y-4 flex-1">
                    {listingsLoading ? (
                      <div className="py-8 flex flex-col items-center justify-center">
                        <div className="w-6 h-6 border-2 border-[#4338CA] border-t-transparent rounded-full animate-spin mb-2" />
                        <p className="text-[11px] text-[#64748B]">Loading listings for this spot...</p>
                      </div>
                    ) : (
                      <>
                        {/* Open Skills */}
                        <div>
                          <div className="flex items-center justify-between text-xs font-bold text-[#0F172A] mb-2">
                            <span className="flex items-center gap-1.5">
                              <BookOpen className="w-3.5 h-3.5 text-[#7C3AED]" />
                              Skill Mentors ({zoneListings.skills.length})
                            </span>
                          </div>

                          {zoneListings.skills.length === 0 ? (
                            <p className="text-[11px] text-[#64748B] bg-[#F8FAFC] p-3 rounded-xl border border-dashed border-slate-200">
                              No active in-person skill offers at this location yet.
                            </p>
                          ) : (
                            <div className="space-y-2">
                              {zoneListings.skills.map((s) => (
                                <Link
                                  key={s._id}
                                  to={`/skills/${s._id}`}
                                  className="p-2.5 rounded-xl bg-[#F8FAFC] hover:bg-indigo-50/50 border border-slate-200/70 flex items-center justify-between transition group"
                                >
                                  <div className="truncate">
                                    <p className="text-xs font-semibold text-[#0F172A] group-hover:text-[#4338CA] truncate">
                                      {s.title}
                                    </p>
                                    <p className="text-[10px] text-[#64748B]">
                                      By {s.owner?.name} · {s.creditsPerHour} credits/hr
                                    </p>
                                  </div>
                                  <ChevronRight className="w-4 h-4 text-[#64748B] group-hover:translate-x-0.5 transition-transform" />
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Available Items */}
                        <div>
                          <div className="flex items-center justify-between text-xs font-bold text-[#0F172A] mb-2">
                            <span className="flex items-center gap-1.5">
                              <Package className="w-3.5 h-3.5 text-[#4338CA]" />
                              Gear & Utilities ({zoneListings.items.length})
                            </span>
                          </div>

                          {zoneListings.items.length === 0 ? (
                            <p className="text-[11px] text-[#64748B] bg-[#F8FAFC] p-3 rounded-xl border border-dashed border-slate-200">
                              No marketplace gear posted for pickup at this zone yet.
                            </p>
                          ) : (
                            <div className="space-y-2">
                              {zoneListings.items.map((item) => (
                                <Link
                                  key={item._id}
                                  to={`/marketplace/${item._id}`}
                                  className="p-2.5 rounded-xl bg-[#F8FAFC] hover:bg-indigo-50/50 border border-slate-200/70 flex items-center justify-between transition group"
                                >
                                  <div className="truncate">
                                    <p className="text-xs font-semibold text-[#0F172A] group-hover:text-[#4338CA] truncate">
                                      {item.title}
                                    </p>
                                    <p className="text-[10px] text-[#64748B]">
                                      {item.type === 'rent'
                                        ? `₹${item.rentPerDay}/day rent`
                                        : `₹${item.price} buy`}{' '}
                                      · By {item.owner?.name}
                                    </p>
                                  </div>
                                  <ChevronRight className="w-4 h-4 text-[#64748B] group-hover:translate-x-0.5 transition-transform" />
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default MapPage;
