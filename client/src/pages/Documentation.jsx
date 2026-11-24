import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Github,
  Menu,
  Shield,
  Sparkles,
  X,
  Lock,
  Coins,
  MapPin,
  Users,
  Package,
  Clock,
  Repeat,
  CheckCircle2,
  AlertTriangle,
  Code,
  Layers,
  Database,
  Cpu,
  Server,
  Terminal,
  FileText,
  Eye,
  RefreshCw,
  Search,
  BookOpen,
  ShoppingBag,
  Award,
  Zap,
  Sun,
  Moon,
} from 'lucide-react';

const navSections = [
  ['hero', '01. Hero'],
  ['summary', '02. Executive Summary'],
  ['problem', '03. Problem Statement'],
  ['solution', '04. Proposed Solution'],
  ['features', '05. Feature Deep Dives'],
  ['walkthrough', '06. Live Walkthrough'],
  ['matrix', '07. Implementation Matrix'],
  ['architecture', '08. System Architecture'],
  ['techstack', '09. Technology Stack'],
  ['algorithms', '10. Core Algorithms'],
  ['database', '11. Database Design'],
  ['apis', '12. API Reference'],
  ['security', '13. Security Posture'],
  ['testing', '14. Testing & Verification'],
  ['journey', '15. User Journey'],
  ['setup', '16. Quick Start Guide'],
  ['deployment', '17. Deployment Architecture'],
  ['roadmap', '18. Limitations & Roadmap'],
  ['impact', '19. Impact & Innovation'],
  ['credits', '20. License & Credits'],
];

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy code to clipboard"
      className="inline-flex items-center gap-1.5 px-2 py-1 text-[10px] font-mono rounded bg-white/10 hover:bg-white/20 text-slate-300 transition-colors border border-white/15"
    >
      {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
      <span>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

const FEATURE_CATALOG = [
  {
    id: 'domain-auth',
    category: 'security',
    title: 'Domain-Restricted Google OAuth 2.0 & Session Gating',
    module: 'server/controllers/authController.js',
    status: 'VERIFIED',
    summary: 'Institutional email gating rejecting non-college accounts, issuing 7-day httpOnly JWT cookies and 10 initial welcome credits.',
    problemSolved: 'Eliminates the trust gap by barring outside strangers, spammers, and non-campus actors from accessing the community exchange.',
    howItWorks: 'Validates incoming Google profiles against process.env.ALLOWED_DOMAIN. Non-matching emails are rejected at the OAuth callback with error=domain_unauthorized.',
    workflow: "Student clicks 'Continue with Google' -> Google Auth Consent -> Callback extracts email domain -> User created/fetched -> 7-day JWT cookie set -> Redirects to /dashboard.",
    backendLogic: "authController.js checks profile.emails[0].value.split('@')[1]. Signs JWT with id and email. Issues 10 welcome credits on first signup via ledgerHelper.recordSignupBonus.",
    frontendImpl: 'AuthContext.jsx manages session state, parses JWT token on redirect, and handles automatic 1-click student demo authentication.',
    dbInvolvement: 'User model: googleId, name, email, avatar, credits (default 10), heldCredits (0), timestamps. Transaction model: initial_bonus record.',
    evidence: 'GET /api/auth/google, POST /api/auth/demo-login, GET /api/auth/me verified in live deployment at https://campus-sphere-delta.vercel.app.',
  },
  {
    id: 'gear-marketplace',
    category: 'marketplace',
    title: 'Circular Gear Marketplace with Lifecycle States',
    module: 'server/controllers/itemController.js',
    status: 'VERIFIED',
    summary: 'P2P listing of hostel utilities (cookers, irons, textbooks, engineering drafters) with sell/rent modes and seller-driven status controls.',
    problemSolved: 'Halts the semester discard cycle of functional hostel gear, lowering living costs for freshers and facilitating sustainable reuse.',
    howItWorks: 'Students post items with photos, condition, category, price, and designated safe handover zone. Status moves across available -> reserved -> sold.',
    workflow: 'Seller uploads gear details -> Item appears on Marketplace with search/filters -> Buyer initiates chat/handoff -> Seller toggles status upon physical exchange.',
    backendLogic: 'itemController.js handles pagination, category/type filtering, search query matching, and authorization checks ensuring only the creator can edit/delete.',
    frontendImpl: 'Marketplace.jsx with 7 category filter chips, search input, price badges, and ItemDetail.jsx with status modification actions.',
    dbInvolvement: "Item model: title, description, category, condition, price, listingType ('sell'|'rent'), status ('available'|'reserved'|'sold'), safeZone (ref SafeZone), seller (ref User).",
    evidence: 'GET /api/items, POST /api/items, PATCH /api/items/:id verified in client/src/services/itemService.js and live API.',
  },
  {
    id: 'skill-barter',
    category: 'skill',
    title: 'Cashless Skill-Barter Network with Hourly Credit Rates',
    module: 'server/controllers/skillController.js',
    status: 'VERIFIED',
    summary: 'Knowledge exchange board supporting Offer and Want listings across programming, UI/UX, academics, and languages settled in Campus Credits.',
    problemSolved: 'Removes monetary barriers from peer tutoring and mentoring; students exchange expertise directly without financial friction.',
    howItWorks: 'Students list a skill to teach or request. Rate is specified in credits/hour (1 to 20). Mode options: In-Person (Safe Zone), Online, or Hybrid.',
    workflow: 'User publishes skill listing -> Peers search and filter by category/mode -> Interested peer initiates Barter Request for 1-4 hours.',
    backendLogic: "skillController.js validates hourly credit bounds (1-20), enforces skill kind ('offer' vs 'want'), and populates author credentials.",
    frontendImpl: "Skills.jsx segmented toggle between 'Offer Skill' and 'Want Skill', modal creation form, and responsive cards with category badges.",
    dbInvolvement: "Skill model: title, description, category, kind ('offer'|'want'), creditsPerHour (1-20), mode ('in-person'|'online'|'both'), safeZone, owner (ref User).",
    evidence: 'GET /api/skills, POST /api/skills verified in client/src/services/skillService.js and live backend.',
  },
  {
    id: 'atomic-escrow',
    category: 'escrow',
    title: 'Two-Party Atomic Escrow Hold Protocol',
    module: 'server/controllers/requestController.js',
    status: 'VERIFIED',
    summary: 'MongoDB multi-document session transaction locking learner credits into heldCredits upon provider request acceptance, preventing race conditions.',
    problemSolved: 'Eliminates barter defaults, session abandonment, and double-spending of credits before tutoring fulfillment.',
    howItWorks: "When a provider accepts a pending request, runInTransaction executes: learner's credits are decremented by totalCost, heldCredits are incremented, and an escrow_hold ledger entry is logged.",
    workflow: "Learner requests 2 hrs @ 5 credits = 10 credits -> Provider taps 'Accept' -> System atomically holds 10 credits -> State becomes 'accepted'.",
    backendLogic: 'requestController.acceptRequest uses User.findOneAndUpdate with query { _id: learner, credits: { $gte: cost } }, $inc: { credits: -cost, heldCredits: cost }.',
    frontendImpl: "Requests.jsx real-time tab tracking incoming and outgoing requests with status badges ('pending', 'accepted', 'completed', 'cancelled').",
    dbInvolvement: 'BarterRequest model status transitions; User model credits/heldCredits fields; Transaction model audit log.',
    evidence: 'Verified in server/controllers/requestController.js lines 80-165 using runInTransaction utility.',
  },
  {
    id: 'dual-confirm',
    category: 'escrow',
    title: 'Mutual Dual-Confirmation Settlement & Escrow Release',
    module: 'server/controllers/requestController.js',
    status: 'VERIFIED',
    summary: 'Decentralized consensus requiring both learner and provider to confirm session completion before held credits are released to the provider.',
    problemSolved: 'Prevents unilateral credit theft or fraudulent claims of session completion; protects both tutor and student.',
    howItWorks: "Both parties tap 'Confirm Session'. Once learnerConfirmed && providerConfirmed is true, transaction executes: heldCredits -= cost, provider.credits += cost, status = 'completed'.",
    workflow: 'Session takes place at Safe Zone -> Learner clicks Confirm -> Provider clicks Confirm -> Escrow releases instantly -> Provider balance updates.',
    backendLogic: 'requestController.confirmRequest marks caller confirmed flag inside session. If both flags true, atomic release runs and earned transaction is written.',
    frontendImpl: "Requests.jsx displays dedicated 'Confirm Session' button with mutual progress indicators (1/2 confirmed or 2/2 confirmed).",
    dbInvolvement: 'BarterRequest flags: learnerConfirmed, providerConfirmed, completedAt; User: heldCredits decrement, credits increment; Transaction record.',
    evidence: 'Verified in server/controllers/requestController.js lines 270-360 with atomic transaction release.',
  },
  {
    id: 'audit-ledger',
    category: 'escrow',
    title: 'Immutable Campus Credits Audit Ledger',
    module: 'server/controllers/ledgerController.js',
    status: 'VERIFIED',
    summary: 'Financial audit trail tracking every credit movement: initial signup grants, escrow holds, refunds, and earned tutoring rewards.',
    problemSolved: 'Guarantees complete transparency, accountability, and student trust regarding credit balances and past transaction histories.',
    howItWorks: 'Every balance change writes an append-only Transaction document containing amount, balanceAfter, reference request, type, and human-readable note.',
    workflow: 'Student navigates to /ledger -> Views total lifetime earned, spent, and escrow balance -> Inspects chronological transaction history.',
    backendLogic: 'ledgerController.js computes user summary aggregation (totalEarned, totalSpent, inEscrow) and serves paginated transactions sorted by -createdAt.',
    frontendImpl: 'Ledger.jsx metric cards with dynamic colored badges (Welcome Bonus, Escrow Held, Refund, Earned Reward) and pagination controls.',
    dbInvolvement: "Transaction model: user, type ('signup_bonus'|'escrow_hold'|'refund'|'earned'), amount, balanceAfter, request, note, timestamps.",
    evidence: 'GET /api/ledger/my and GET /api/ledger/summary verified in client/src/services/ledgerService.js.',
  },
  {
    id: 'safe-zones-map',
    category: 'safezone',
    title: 'Interactive Campus Safe-Zone Map (Leaflet + OSM)',
    module: 'client/src/pages/MapPage.jsx',
    status: 'VERIFIED',
    summary: 'Open-source spatial mapping of pre-seeded campus CCTV checkpoints with live inventory metrics and fly-to navigation controls.',
    problemSolved: 'Eliminates unsafe off-campus meetups and unknown location handovers; guarantees student physical security during item and skill barters.',
    howItWorks: 'Leaflet MapContainer renders OpenStreetMap tiles with custom SVG emoji markers for monitored landmarks (Library, Mess, Security Gate, Canteen).',
    workflow: 'Student opens Campus Map -> Views safe zones with active gear and mentor counts -> Clicks a marker -> Side panel loads zone listings.',
    backendLogic: 'safeZoneController.js aggregates active items and open skills per zone using MongoDB $lookup and $group pipeline.',
    frontendImpl: 'MapPage.jsx with MapFlyController for smooth camera transitions, marker popups, zone summary sidebar, and Google Maps external links.',
    dbInvolvement: 'SafeZone model: name, description, locationType, coordinates [lat, lng], icon, safetyNote, isActive.',
    evidence: 'GET /api/safe-zones and GET /api/map/stats verified in client/src/pages/MapPage.jsx and server/controllers/safeZoneController.js.',
  },
  {
    id: 'impact-stats',
    category: 'marketplace',
    title: 'Public Campus Impact Ticker with 60-Second In-Memory Cache',
    module: 'server/controllers/statsController.js',
    status: 'VERIFIED',
    summary: 'Public, non-authenticated metric aggregation endpoint measuring students joined, gear in circulation, hours mentored, and items diverted from waste.',
    problemSolved: 'Provides campus administrators, student councils, and evaluators real-time visibility into sustainability and academic collaboration metrics.',
    howItWorks: 'Executes parallel countDocuments and aggregate queries across Users, Items, Skills, and BarterRequests. Results are cached in-memory with a 60s TTL to protect MongoDB from read spikes.',
    workflow: 'Landing page loads -> Count-up animation renders live stats ticker across 7 core metrics -> Automatically updates every minute.',
    backendLogic: 'statsController.getPublicStats checks Date.now() - lastCacheTime < 60000; returns memory cache or recalculates across collections.',
    frontendImpl: 'LandingPage.jsx useCountUp hook providing smooth numerical counting animations on initial viewport entry.',
    dbInvolvement: "User.countDocuments, Item.countDocuments({ status: 'available' }), BarterRequest.aggregate for completed sessions and sum of hours.",
    evidence: 'GET /api/stats/public verified directly responding with { totalStudents, activeItems, activeSkills, itemsReused, mentoringHours }.',
  },
  {
    id: 'student-demo',
    category: 'security',
    title: '1-Click Student Evaluator Demo Access',
    module: 'server/controllers/authController.js',
    status: 'VERIFIED',
    summary: 'Pre-configured mock student credentials allowing hackathon evaluators to test all authenticated workflows without requiring institutional Google login.',
    problemSolved: 'Enables external judges, faculty, and recruiters to test the full authenticated product immediately without possessing an approved institutional email domain.',
    howItWorks: "POST /api/auth/demo-login finds or creates a verified demo student ('Vanshika Yadav'), issues 10 welcome credits if new, and signs a valid JWT session.",
    workflow: "Evaluator clicks '1-Click Student Demo' on Login page -> Instant session generation -> Redirected directly to Student Command Center.",
    backendLogic: 'authController.demoLogin checks for existing demo user, creates if missing, sets 7-day cookie, and returns user payload with token.',
    frontendImpl: "Login.jsx prominent 'Demo Access' button with explanatory disclaimer highlighting institutional domain bypass for evaluation.",
    dbInvolvement: 'User model lookup and upsert; initial_bonus ledger transaction recording.',
    evidence: 'POST /api/auth/demo-login verified operational in client/src/pages/Login.jsx.',
  },
  {
    id: 'client-resilience',
    category: 'security',
    title: 'Global Error Boundaries & Mutation Toast Event Bus',
    module: 'client/src/components/ErrorBoundary.jsx',
    status: 'VERIFIED',
    summary: 'Component-level fault isolation and centralized notification system providing user feedback during network or transaction errors.',
    problemSolved: 'Prevents full-app white-screen crashes from unexpected API or Leaflet rendering errors; provides instant feedback on escrow holds.',
    howItWorks: 'React ErrorBoundary class catches rendering lifecycle errors, displaying fallback recovery UI. ToastContext subscribes to API responses and triggers toast alerts.',
    workflow: 'Any API mutation (item created, request accepted, credit transferred) emits a toast; any crash presents a clean reload button.',
    backendLogic: "Standardized JSON error responses ({ success: false, message: '...' }) mapped directly to client toast notifications.",
    frontendImpl: 'ToastContext.jsx with success/error/warning variants and auto-dismiss after 4 seconds; ErrorBoundary.jsx wrapping App tree.',
    dbInvolvement: 'None (client-side resilience and UX layer).',
    evidence: 'client/src/components/ErrorBoundary.jsx and client/src/context/ToastContext.jsx verified in App.jsx tree.',
  },
];

const SCREENSHOT_GALLERY = [
  {
    id: 'landing',
    title: '01. Landing Page & Live Impact Ticker',
    caption: "Public portal introducing CampusSphere's core value proposition, 3-step student journey, and animated real-time impact numbers.",
    keyFeatures: ['Institutional Gating Badge', 'Live Impact Stats Strip (Students, Gear, Hours)', '3-Step Explainer (Signup -> List -> Safe Exchange)', 'Direct Google OAuth CTA'],
    workflow: 'Public visitor learns about the platform -> Inspects real-time campus statistics -> Initiates institutional onboarding.',
  },
  {
    id: 'login',
    title: '02. Institutional Login & Domain Gate',
    caption: 'Domain-restricted authentication portal enforcing @college.ac.in credentials and offering 1-click evaluator demo access.',
    keyFeatures: ['Strict Domain Validation Alert', 'Google OAuth 2.0 Integration', '1-Click Student Demo Mode for Evaluators', '10 Welcome Credits Promotional Callout'],
    workflow: 'Student logs in with university credentials -> Server validates email domain -> Evaluators use 1-click demo to test without college email.',
  },
  {
    id: 'dashboard',
    title: '03. Student Command Center / Dashboard',
    caption: 'Central student hub displaying available credits, escrow holds, lifetime earnings, and active listings.',
    keyFeatures: ['Available vs. Held Escrow Credits Balance', 'Lifetime Earned / Spent Financial Metric Cards', 'My Active Gear Listings with Status Controls', 'My Offered Skills Overview'],
    workflow: 'Logged-in student views balances -> Navigates to Marketplace or Skills -> Monitors escrow status on active barter requests.',
  },
  {
    id: 'marketplace',
    title: '04. Circular Gear Marketplace',
    caption: 'Searchable directory of student appliances, textbooks, electronics, and lab equipment with safe-zone badges.',
    keyFeatures: ['7 Category Filters (Hostel Utilities, Textbooks, Drafters, etc.)', 'Listing Type Switcher (Sell vs. Rent)', 'Live Safe-Zone Meetup Point Badges', 'Seller Status Controls (Available / Reserved / Sold)'],
    workflow: "Student searches 'Kettle' or filters by 'Textbooks' -> Inspects item condition and assigned safe zone -> Initiates purchase or rental.",
  },
  {
    id: 'skills',
    title: '05. Cashless Skill-Barter Board',
    caption: 'Dual-faceted knowledge exchange board allowing students to Offer skills or request peer academic help.',
    keyFeatures: ['Offer vs. Want Segmented Views', 'Hourly Rate Badges (1–20 Credits/hr)', 'Session Mode Tags (In-Person / Online / Hybrid)', 'Assigned Campus Safe Zone for In-Person Sessions'],
    workflow: "Learner finds 'React & Node.js Debugging' offered at 5 credits/hr -> Clicks 'Request Barter' -> Specifies hours and message.",
  },
  {
    id: 'requests',
    title: '06. Barter Requests & Dual Confirmation',
    caption: 'Lifecycle management dashboard for pending, accepted, and completed barter sessions with escrow status.',
    keyFeatures: ['Real-time Status Pills (Pending, Accepted, Completed)', 'Provider Acceptance with Atomic Escrow Hold', 'Mutual Dual-Confirmation Buttons (1/2, 2/2)', 'Cancellation & Instant Refund Protocol'],
    workflow: 'Provider accepts session -> Learner credits lock in escrow -> Session occurs -> Both tap Confirm -> Credits release to provider.',
  },
  {
    id: 'ledger',
    title: '07. Immutable Credits Audit Ledger',
    caption: 'Complete audit history of all credit movements including welcome bonus, escrow holds, releases, and refunds.',
    keyFeatures: ['Total Credits Traded Metric', 'Chronological Transaction History', 'Transaction Type Pills with Color Coding', 'Balance-After Verification Stamps'],
    workflow: 'Student audits balance history -> Verifies escrow deductions match session hours -> Confirms deposit of earned tutoring credits.',
  },
  {
    id: 'map',
    title: '08. Leaflet Campus Safe-Zones Map',
    caption: 'Interactive spatial map plotting 5 CCTV-monitored campus landmarks with live inventory and mentor counts.',
    keyFeatures: ['OpenStreetMap Engine with Custom SVG Markers', 'Fly-To Viewport Camera Transitions', 'Real-Time Gear & Mentor Counts per Safe Zone', 'External Google Maps Navigation Shortcuts'],
    workflow: "Student clicks 'Central Library Pod 1' -> Map flies to coordinates -> Side drawer reveals all gear and skills tied to that checkpoint.",
  },
];

const MATRIX_ROWS = [
  { id: 'M01', name: 'Institutional Domain Gating', module: 'Auth (Express/Passport)', status: 'VERIFIED', evidence: 'server/controllers/authController.js lines 25-60; rejects non-allowed domains' },
  { id: 'M02', name: '10 Welcome Credits Grant', module: 'Ledger Helper', status: 'VERIFIED', evidence: 'server/utils/ledgerHelper.js recordSignupBonus(); writes initial_bonus Transaction' },
  { id: 'M03', name: '1-Click Student Demo Access', module: 'Auth Controller', status: 'VERIFIED', evidence: 'POST /api/auth/demo-login; generates verified student JWT for hackathon evaluators' },
  { id: 'M04', name: 'Circular Gear Marketplace CRUD', module: 'Item Controller', status: 'VERIFIED', evidence: 'server/controllers/itemController.js; full CRUD with sell/rent categories' },
  { id: 'M05', name: 'Item Status Finite State Machine', module: 'Item Controller', status: 'VERIFIED', evidence: 'Status transitions: available -> reserved -> sold with seller-only authorization' },
  { id: 'M06', name: 'Skill Barter Offer & Want Board', module: 'Skill Controller', status: 'VERIFIED', evidence: 'server/controllers/skillController.js; rate bounds 1-20 credits/hr' },
  { id: 'M07', name: 'Atomic Escrow Credit Hold', module: 'Request Controller', status: 'VERIFIED', evidence: 'requestController.js acceptRequest; runs inside MongoDB session transaction' },
  { id: 'M08', name: 'Mutual Dual Confirmation', module: 'Request Controller', status: 'VERIFIED', evidence: 'requestController.js confirmRequest; releases escrow when both parties confirm' },
  { id: 'M09', name: 'Escrow Cancellation & Refund', module: 'Request Controller', status: 'VERIFIED', evidence: 'requestController.js cancelRequest; atomically returns heldCredits -> credits' },
  { id: 'M10', name: 'Immutable Audit Ledger', module: 'Ledger Controller', status: 'VERIFIED', evidence: 'GET /api/ledger/my and GET /api/ledger/summary with balanceAfter verification' },
  { id: 'M11', name: 'Leaflet Interactive Safe-Zones Map', module: 'Spatial Map (React-Leaflet)', status: 'VERIFIED', evidence: 'client/src/pages/MapPage.jsx; Leaflet 1.9 + OpenStreetMap with custom markers' },
  { id: 'M12', name: 'Safe-Zone Inventory Aggregation', module: 'SafeZone Controller', status: 'VERIFIED', evidence: 'server/controllers/safeZoneController.js; MongoDB $lookup aggregation' },
  { id: 'M13', name: 'Public Impact Stats (60s Cache)', module: 'Stats Controller', status: 'VERIFIED', evidence: 'server/controllers/statsController.js; in-memory TTL cache preventing read spikes' },
  { id: 'M14', name: 'Helmet & Rate Limiting Defense', module: 'Server Middleware', status: 'VERIFIED', evidence: 'server/server.js; helmet() headers and 100 req/15min express-rate-limit' },
  { id: 'M15', name: 'Client Error Boundaries', module: 'Frontend Component', status: 'VERIFIED', evidence: 'client/src/components/ErrorBoundary.jsx wraps entire React component tree' },
  { id: 'M16', name: 'In-App Direct Chat Messaging', module: 'Real-time Messaging', status: 'PLANNED', evidence: 'Roadmap item P1; currently exchanges coordinate via safe zone notes' },
  { id: 'M17', name: 'Automated Jest/Supertest Suite', module: 'Testing Infrastructure', status: 'PLANNED', evidence: 'Roadmap item P0; tests currently conducted via manual smoke test matrix' },
  { id: 'M18', name: 'Multi-Campus Regional Clustering', module: 'Federation & Scope', status: 'PLANNED', evidence: 'Roadmap item P2; connecting neighboring collegiate ecosystems' },
];

export default function Documentation() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedFeatureCategory, setSelectedFeatureCategory] = useState('all');
  const [activeScreenshotIndex, setActiveScreenshotIndex] = useState(0);
  const [activeDiagramTab, setActiveDiagramTab] = useState('arch');
  const [showMermaidCode, setShowMermaidCode] = useState(false);
  const [expandedFeatureId, setExpandedFeatureId] = useState('domain-auth');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${(totalScroll / windowHeight) * 100}`;
      setScrollProgress(Number(scroll));

      const scrollPosition = window.scrollY + 120;
      for (let i = navSections.length - 1; i >= 0; i--) {
        const [id] = navSections[i];
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredFeatures = useMemo(() => {
    if (selectedFeatureCategory === 'all') return FEATURE_CATALOG;
    return FEATURE_CATALOG.filter((f) => f.category === selectedFeatureCategory);
  }, [selectedFeatureCategory]);

  return (
    <div className="min-h-screen bg-[#080c12] text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Top Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-emerald-400 to-blue-500 z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 h-16 bg-[#080c12]/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-black text-sm">
              🎓
            </div>
            <div>
              <span className="font-extrabold text-sm tracking-tight text-white">CampusSphere</span>
              <span className="hidden sm:inline-block ml-2 text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                SPEC v2.0
              </span>
            </div>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-5 text-xs font-mono text-slate-400">
          {navSections.slice(0, 8).map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`transition-colors hover:text-emerald-400 ${
                activeSection === id ? 'text-emerald-400 font-bold' : ''
              }`}
            >
              {label.replace(/^\d+\.\s*/, '')}
            </a>
          ))}
          <a href="#apis" className="hover:text-emerald-400">APIs</a>
          <a href="#security" className="hover:text-emerald-400">Security</a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/marketplace"
            className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 hover:bg-emerald-400 transition"
          >
            <span>Explore App</span>
            <ArrowRight size={13} />
          </Link>
          <a
            href="https://github.com/vanshikayadav6153-ai/campus-sphere"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition"
          >
            <Github size={14} />
          </a>
        </div>
      </header>

      {/* Main Content Wrap */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
        {/* Section 01: Hero */}
        <section id="hero" className="space-y-6 pt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>ALPHA CODERS · CAMPUS INFRASTRUCTURE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight text-white">
            One Campus.<br />
            <span className="text-emerald-400">Trusted Exchange.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            <strong>CampusSphere</strong> is a hyper-gated student marketplace &amp; cashless skill-barter network. It recycles hostel gear, unlocks academic peer mentoring settled in <strong>Campus Credits</strong> with two-party escrow protection, and anchors physical handovers to monitored CCTV safe zones.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/marketplace"
              className="px-5 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-2 hover:bg-emerald-400 transition"
            >
              <Zap size={14} />
              <span>Launch Marketplace</span>
            </Link>
            <a
              href="https://github.com/vanshikayadav6153-ai/campus-sphere"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl border border-slate-800 bg-slate-900 text-slate-200 hover:text-white hover:border-slate-700 font-bold text-xs flex items-center gap-2 transition"
            >
              <Github size={14} />
              <span>GitHub Repository</span>
            </a>
            <a
              href="#features"
              className="px-5 py-3 rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white font-bold text-xs flex items-center gap-2 transition"
            >
              <span>Explore Features</span>
              <ArrowDown size={14} />
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 text-[10px] font-mono text-slate-400">
            {['React 18', 'Vite 6', 'Node.js 18+', 'Express 4.21', 'MongoDB Atlas', 'Leaflet 1.9', 'Tailwind CSS 3.4'].map((t) => (
              <span key={t} className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800">
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Section 02: Executive Summary */}
        <section id="summary" className="space-y-6">
          <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">02 / EXECUTIVE SUMMARY</div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">Engineered for Campus Trust. Built for Real Student Economics.</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
            {[
              { icon: Shield, title: 'Domain Gated', desc: 'Google OAuth strictly gated to @college.ac.in. Outside actors rejected server-side.' },
              { icon: Package, title: 'Circular Gear', desc: 'Seniors sell or rent kettles, drafters, and textbooks directly to incoming freshers.' },
              { icon: Coins, title: 'Skill Barter', desc: 'Students trade tutoring and technical skills settled in time-backed Campus Credits.' },
              { icon: MapPin, title: 'CCTV Safe Zones', desc: 'Every physical exchange takes place inside monitored campus landmarks.' },
            ].map((c, i) => (
              <div key={i} className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 space-y-2">
                <c.icon size={20} className="text-emerald-400" />
                <div className="font-bold text-white text-sm">{c.title}</div>
                <div className="text-xs text-slate-400 leading-relaxed">{c.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 03: Problem Statement */}
        <section id="problem" className="space-y-6">
          <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">03 / THE CAMPUS PARADOX</div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">The value already exists on campus. The current systems make it hard to find, verify, and exchange.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-5 rounded-xl border border-rose-900/30 bg-rose-950/10 space-y-2">
              <div className="font-bold text-rose-400 text-sm">1. Trust Gap</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Open public marketplaces expose students to unknown sellers, scam risks, and unsafe off-campus meetups.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-amber-900/30 bg-amber-950/10 space-y-2">
              <div className="font-bold text-amber-400 text-sm">2. Usable Waste</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Graduating students dump kettles, irons, and drafters simply because no hyper-local channel passes them down.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-purple-900/30 bg-purple-950/10 space-y-2">
              <div className="font-bold text-purple-400 text-sm">3. Blocked Access</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Commercial tutoring is expensive, locking students out despite proficient peers living in the same hostel block.
              </p>
            </div>
          </div>
        </section>

        {/* Section 04: Features */}
        <section id="features" className="space-y-6">
          <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">05 / FEATURE DEEP DIVES</div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">Verified Implementation Evidence</h2>

          <div className="flex flex-wrap gap-2 pt-2">
            {[['all', 'All Features'], ['marketplace', 'Marketplace'], ['skill', 'Skill Barter'], ['escrow', 'Escrow & Ledger'], ['safezone', 'Safe Zones & Map'], ['security', 'Auth & Security']].map(([cat, label]) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedFeatureCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  selectedFeatureCategory === cat
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-4">
            {filteredFeatures.map((feat) => {
              const isExpanded = expandedFeatureId === feat.id;
              return (
                <div key={feat.id} className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 space-y-3">
                  <div
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => setExpandedFeatureId(isExpanded ? null : feat.id)}
                  >
                    <div>
                      <div className="font-bold text-white text-sm">{feat.title}</div>
                      <div className="text-[11px] font-mono text-slate-400">{feat.module}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {feat.status}
                      </span>
                      <ChevronDown size={16} className={`text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="pt-3 border-t border-slate-800 space-y-3 text-xs">
                      <div>
                        <strong className="text-slate-300 block mb-1">Problem Solved:</strong>
                        <p className="text-slate-400">{feat.problemSolved}</p>
                      </div>
                      <div>
                        <strong className="text-slate-300 block mb-1">How It Works:</strong>
                        <p className="text-slate-400">{feat.howItWorks}</p>
                      </div>
                      <div className="p-3 rounded bg-black/40 border border-slate-800 font-mono text-[11px]">
                        <span className="text-emerald-400 block mb-1 font-bold">VERIFICATION PROOF</span>
                        <code className="text-slate-300">{feat.evidence}</code>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 06: Live Walkthrough */}
        <section id="walkthrough" className="space-y-6">
          <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">06 / APPLICATION WALKTHROUGH</div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">8 Core Application Views</h2>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {SCREENSHOT_GALLERY.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveScreenshotIndex(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition ${
                  activeScreenshotIndex === idx
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                {item.title.split('. ')[1]}
              </button>
            ))}
          </div>

          {SCREENSHOT_GALLERY[activeScreenshotIndex] && (
            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50 space-y-4">
              <h3 className="text-lg font-bold text-white">{SCREENSHOT_GALLERY[activeScreenshotIndex].title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{SCREENSHOT_GALLERY[activeScreenshotIndex].caption}</p>
              <ul className="space-y-1 text-xs text-slate-400">
                {SCREENSHOT_GALLERY[activeScreenshotIndex].keyFeatures.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check size={14} className="text-emerald-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Section 07: Implementation Matrix */}
        <section id="matrix" className="space-y-6">
          <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">07 / IMPLEMENTATION MATRIX</div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">Architectural Inventory</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-800 rounded-xl overflow-hidden font-mono">
              <thead className="bg-slate-900 text-slate-300 border-b border-slate-800">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Feature Capability</th>
                  <th className="p-3">Module</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Evidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-950/40 text-slate-300">
                {MATRIX_ROWS.map((r) => (
                  <tr key={r.id}>
                    <td className="p-3 font-bold text-emerald-400">{r.id}</td>
                    <td className="p-3 text-white font-sans">{r.name}</td>
                    <td className="p-3 text-slate-400">{r.module}</td>
                    <td className="p-3 font-bold text-emerald-400">{r.status}</td>
                    <td className="p-3 text-[11px] text-slate-400">{r.evidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 08: System Architecture */}
        <section id="architecture" className="space-y-6">
          <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">08 / SYSTEM ARCHITECTURE</div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">Multi-Tier System Topology</h2>
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50 space-y-4 font-mono text-xs">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-black/40 border border-slate-800 space-y-2">
                <span className="text-emerald-400 font-bold block">1. CLIENT LAYER (VERCEL)</span>
                <p className="text-slate-400 text-[11px]">React 18 SPA + Vite 6 + React Router v6 + Leaflet 1.9 + Axios credentials</p>
              </div>
              <div className="p-4 rounded-xl bg-black/40 border border-slate-800 space-y-2">
                <span className="text-blue-400 font-bold block">2. REST API LAYER (RENDER)</span>
                <p className="text-slate-400 text-[11px]">Express 4.21 + Helmet + Rate Limit + Passport Google OAuth + JWT HttpOnly</p>
              </div>
              <div className="p-4 rounded-xl bg-black/40 border border-slate-800 space-y-2">
                <span className="text-amber-400 font-bold block">3. DATA LAYER (ATLAS)</span>
                <p className="text-slate-400 text-[11px]">MongoDB Atlas Replica Set + Mongoose 8.9 + Atomic Multi-Document ACID Transactions</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 12: API Reference */}
        <section id="apis" className="space-y-6">
          <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">12 / API REFERENCE</div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">Express Backend Route Endpoints</h2>
          <div className="space-y-2 font-mono text-xs">
            {[
              ['GET', '/api/auth/google', 'Initiates Google OAuth 2.0 with domain check'],
              ['POST', '/api/auth/demo-login', 'Issues evaluator demo student session'],
              ['GET', '/api/auth/me', 'Returns current user session & credit balances'],
              ['GET', '/api/items', 'Lists gear with category and status filters'],
              ['POST', '/api/items', 'Creates gear listing with assigned safe zone'],
              ['GET', '/api/skills', 'Lists skills offered or wanted across campus'],
              ['POST', '/api/requests', 'Initiates barter request locking credit hours'],
              ['PATCH', '/api/requests/:id/accept', 'Provider accepts request; locks escrow credits'],
              ['PATCH', '/api/requests/:id/confirm', 'Dual confirmation; releases escrow to provider'],
              ['GET', '/api/ledger/my', 'Chronological immutable transaction history'],
              ['GET', '/api/map/stats', 'Aggregates active gear and mentors per safe zone'],
              ['GET', '/api/stats/public', 'Public impact metrics with 60s memory cache'],
            ].map(([m, p, d], i) => (
              <div key={i} className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${m === 'GET' ? 'bg-emerald-500/20 text-emerald-300' : m === 'POST' ? 'bg-blue-500/20 text-blue-300' : 'bg-amber-500/20 text-amber-300'}`}>
                    {m}
                  </span>
                  <code className="text-slate-200">{p}</code>
                </div>
                <span className="text-[11px] text-slate-400 hidden sm:inline">{d}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 17: Deployment Architecture */}
        <section id="deployment" className="space-y-6">
          <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">17 / DEPLOYMENT ARCHITECTURE</div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">Live Production Infrastructure</h2>
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-black/40 border border-slate-800 space-y-2">
                <span className="text-[10px] font-mono text-slate-400">FRONTEND SPA (VERCEL)</span>
                <a href="https://campus-sphere-delta.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-400 font-bold text-xs hover:underline block">
                  https://campus-sphere-delta.vercel.app ↗
                </a>
                <p className="text-xs text-slate-400">Global CDN with automatic SPA rewrite routing.</p>
              </div>
              <div className="p-4 rounded-xl bg-black/40 border border-slate-800 space-y-2">
                <span className="text-[10px] font-mono text-slate-400">REST API (RENDER)</span>
                <a href="https://campus-sphere-api.onrender.com/api/health" target="_blank" rel="noreferrer" className="text-blue-400 font-bold text-xs hover:underline block">
                  https://campus-sphere-api.onrender.com/api/health ↗
                </a>
                <p className="text-xs text-slate-400">Containerized Express web service with health monitoring.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 20: Credits & License */}
        <footer id="credits" className="pt-12 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            Authored by <strong>Alpha Coders · Campus Infrastructure Team</strong>. MIT Licensed.
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/vanshikayadav6153-ai/campus-sphere" target="_blank" rel="noreferrer" className="hover:text-white">
              GitHub Repo
            </a>
            <a href="https://campus-sphere-delta.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300">
              Live App
            </a>
            <a href="#hero" className="hover:text-white">
              Back to Top ↑
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
