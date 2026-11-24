# CampusSphere 🎓🤝
## Project Understanding & Context Specification Document

> **Team:** Alpha Coders · Campus Infrastructure  
> **Product:** CampusSphere  
> **Tagline:** One Campus. Trusted Exchange.  
> **Sub-tagline:** A hyper-gated student marketplace & cashless skill-barter network  

---

## 📌 Executive Summary

**CampusSphere** is a domain-gated, peer-to-peer campus platform engineered exclusively for verified college communities. It transforms a college campus into a trusted internal circular economy by:
1. Enabling students to **buy, sell, and rent hostel gear** (irons, electric kettles, textbooks, engineering drafters, lab coats).
2. Facilitating a **cashless skill-barter network** where students exchange academic tutoring and professional skills settled in **Campus Credits** with two-party escrow protection.
3. Anchoring every physical exchange to pre-designated, monitored **campus safe zones** plotted on an interactive Leaflet map.

---

## 🚨 The Problem: Campus Inefficiencies

Campus life is plagued by three fundamental structural breakdowns:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        THE CAMPUS PARADOX                              │
│   The value already exists on campus. The current systems make it      │
│                hard to find, verify, and exchange.                     │
└────────────────────────────────────────────────────────────────────────┘
            │                           │                          │
            ▼                           ▼                          ▼
   ┌─────────────────┐        ┌──────────────────┐       ┌──────────────────┐
   │ 1. TRUST GAP    │        │ 2. USABLE WASTE  │       │ 3. BLOCKED ACCESS│
   │ Public markets  │        │ Graduating seniors│      │ Expensive tutors │
   │ (OLX, FB) bring │        │ discard working   │      │ block peer       │
   │ scams, unknown  │        │ hostel gear:      │      │ learning despite │
   │ sellers & unsafe│        │ cookers, irons,   │      │ talent existing  │
   │ handovers.      │        │ books, drafters.  │      │ right on campus. │
   └─────────────────┘        └──────────────────┘       └──────────────────┘
```

1. **The Trust Gap:**
   * Open public marketplaces (OLX, Facebook Marketplace) expose students to unknown outsiders, scams, and unsafe off-campus meetups.
   * Without campus verification, transaction accountability is virtually zero.

2. **Usable Waste (Broken Reuse Cycle):**
   * Every graduating batch discards functional hostel utilities (electric cookers, irons, textbooks, lab coats, semester notes) simply because no hyper-local channel exists to pass them down to juniors.

3. **Blocked Access (High Mentoring Barrier):**
   * Commercial tutoring and external upskilling courses are expensive. Meanwhile, seniors with expertise in Web Dev, UI/UX, Data Structures, or Resume Reviews are right across the corridor, but no structured, non-monetary medium connects them.

---

## 💡 The Product: One Campus. Trusted Exchange.

CampusSphere turns the entire campus into a **verified, hyper-local circular exchange**:

* 📧 **Verified Community Only:**
  Restricted strictly to institutional email addresses (`@college.ac.in` or institutional domain). Strangers and external actors are rejected at the gate.
* 📦 **On-Campus Marketplace:**
  Buy, sell, rent, and reuse essential hostel items peer-to-peer, keeping usable goods in continuous circulation.
* ⚡ **Cashless Skill Barter:**
  Students trade time and knowledge using **Campus Credits** (e.g. 1 hour of Node.js debugging traded for 1 hour of Figma UI/UX review).
* 📍 **Physical Safe Handover:**
  Exchanges take place exclusively at monitored, CCTV-covered campus landmarks (Library, Main Gate, Hostel Mess).

---

## 🛡️ The Trusted Exchange Layer (Three Core Systems)

Three interconnected systems make the CampusSphere experience safe, accountable, and useful:

```mermaid
flowchart TD
    subgraph TrustedExchangeLayer ["THE TRUSTED EXCHANGE LAYER"]
        A["1. Domain Authentication<br/>(Google OAuth + Server-side domain gating)"] 
        B["2. Campus Credits Ledger<br/>(Atomic MongoDB transactions + Escrow hold)"]
        C["3. Interactive Campus Map<br/>(Leaflet + Safe handover zones)"]
    end
    
    A -->|Verified Student| B
    B -->|Fund Protection| C
    C -->|Safe Physical Handover| D((Completed Session))
```

### 1. Domain Authentication (Zero-Trust Gate)
* Strict server-side verification: Emails must match `@ALLOWED_DOMAIN` (e.g. `@college.ac.in` or `@gmail.com` during testing).
* Tokens are issued as secure 7-day JWTs with both `httpOnly` cookie and `Authorization: Bearer` support.
* New verified students automatically receive **10 Welcome Campus Credits** recorded in the ledger.

### 2. Campus Credits Ledger (Cashless Escrow)
* Eliminates cash friction and predatory pricing.
* **Escrow Mechanism:**
  1. Requester books a session (e.g. 2 hours × 3 credits/hr = 6 credits).
  2. Credits are placed in `heldCredits` (escrow hold).
  3. Provider delivers the session.
  4. Both learner and provider confirm completion.
  5. Credits transfer atomically to the provider via MongoDB transaction. If cancelled, credits are instantly refunded.

### 3. Interactive Safe-Handover Campus Map
* Built using open-source **Leaflet + OpenStreetMap** (zero paid Google Maps API keys).
* Real campus coordinates (Library, Hostel Mess, Canteen, Admin Block, Security Gate).
* Shows live counts of available items and open skills at each zone.
* Includes direct Google Maps navigation links for walking directions on campus.

---

## 🔄 The User Journey (Three Simple Steps)

```
  ┌───────────────────────┐      ┌───────────────────────┐      ┌───────────────────────┐
  │      1. SIGN UP       │ ───► │   2. LIST AN OFFER    │ ───► │  3. MATCH & EXCHANGE  │
  │ Verified institutional│      │ Post hostel gear to   │      │ Request barter, lock  │
  │ email. Receive 10     │      │ sell/rent or post a   │      │ credits in escrow,    │
  │ welcome credits.      │      │ skill you offer/want. │      │ exchange at safe zone.│
  └───────────────────────┘      └───────────────────────┘      └───────────────────────┘
```

1. **Step 1: Sign Up**
   * Student signs in with college email (`@college.ac.in`).
   * System verifies domain, provisions profile, and credits 10 initial Campus Credits.
2. **Step 2: List an Offer**
   * Post gear (irons, drafters, textbooks) with category, price/rent per day, and pickup safe zone.
   * Or post a skill (Programming, UI/UX, Academics) with credit rate per hour (1–20) and session mode (In-Person / Online / Hybrid).
3. **Step 3: Match & Exchange**
   * Peer accepts the listing.
   * Credits are escrowed safely.
   * Students meet at the designated Campus Safe Zone (or online) to complete the exchange.
   * Dual confirmation releases credits to provider with an immutable ledger entry.

---

## 🛠️ The Build: Architecture & Technology Stack

A lightweight, robust full-stack architecture built for speed, zero operational cost, and high reliability:

| Layer | Technology | Key Responsibility in CampusSphere |
| :--- | :--- | :--- |
| **Frontend** | React 18 (Vite) + Tailwind CSS | Fast, mobile-responsive UI with ocean sunset theme; Lucide icons; Leaflet mapping. |
| **Backend** | Node.js + Express.js | REST API, domain verification, rate limiting, and credit escrow business logic. |
| **Database** | MongoDB Atlas (Mongoose) | User profiles, audit ledger, items, skills, and atomic transactions. |
| **Authentication** | Google OAuth 2.0 (Passport) + JWT | Institutional domain gating (`@ALLOWED_DOMAIN`), 7-day secure sessions. |
| **Mapping Engine** | Leaflet + OpenStreetMap | Interactive, zero-cost campus map with live zone metrics and custom SVG markers. |

---

## 📊 The Value: Measurable Impact With Zero Overhead

```
┌───────────────────────────┬───────────────────────────┬───────────────────────────┐
│          0 COST           │          ♻️ REUSE          │         📈 TRACK          │
│  Zero API / Platform Cost │  Circular Campus Economy  │    Student Engagement     │
│  No expensive third-party │  Keeps usable hostel gear │  Measures peer-mentoring  │
│  AI APIs or paid maps.    │  in circulation across    │  hours, skills taught,    │
│  100% open-source stack.  │  graduating batches.      │  and credits exchanged.   │
└───────────────────────────┴───────────────────────────┴───────────────────────────┘
```

1. **Zero Cost Implementation:**
   * No paid AI APIs, no Google Maps billing, no expensive proprietary services.
   * Lightweight footprint easily hostable on free/hobby tiers (Vercel + Render + MongoDB Atlas).
2. **Circular Campus Economy:**
   * Diverts functional electronics, appliances, and books from campus garbage bins.
   * Cuts down semester living expenses for freshers and juniors.
3. **Transparent Engagement Tracking:**
   * Public real-time stats ticker showcases campus sustainability and mentoring hours.
   * Students build an audit-verified reputation of tutoring and community contribution.

---

## 🔭 The Next Horizon: Future Roadmap

1. **Automated Group-Buying Pools:**
   * Enable hostel wings and student clubs to pool Campus Credits and money for bulk semester orders (stationery, electronics, lab supplies).
2. **Multi-Campus Regional Clusters:**
   * Connect neighboring universities (e.g. university tech hubs in Delhi-NCR, Bangalore, Pune) while preserving individual campus domain gates.
3. **In-App Direct Arrival Alerts:**
   * Real-time WebSocket alerts when a barter partner arrives at the designated campus safe zone.

---

## 📂 Codebase Mapping (How the Context Maps to Code)

```
campus-sphere/
├── UNDERSTAND.md                  # This contextual document
├── README.md                      # Comprehensive open-source documentation
├── client/                        # React (Vite) Frontend
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Domain auth, JWT token handler, 1-click student demo login
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx    # Problem, Product story, Live impact ticker
│   │   │   ├── Login.jsx          # Institutional gating notice, Google OAuth, Demo access
│   │   │   ├── Dashboard.jsx      # Balance, Lifetime earned/spent, My listings
│   │   │   ├── Marketplace.jsx    # Sell/Rent listings, category filters, safe zone badges
│   │   │   ├── Skills.jsx         # Offer/Want skill barter board (1-20 credits/hr)
│   │   │   ├── Requests.jsx       # Barter request lifecycle (Pending -> Accepted -> Confirm)
│   │   │   ├── Ledger.jsx         # Full audit ledger history (+10 bonus, hold, release)
│   │   │   └── MapPage.jsx        # Leaflet interactive map with safe zones & live stats
│   │   └── services/
│   │       └── api.js             # Axios instance with Bearer token interceptor
│   └── vercel.json                # Vercel SPA rewrite proxy
└── server/                        # Node.js + Express Backend
    ├── config/
    │   ├── db.js                  # MongoDB Atlas connection
    │   └── passport.js            # Google OAuth Strategy with domain verification
    ├── controllers/
    │   ├── authController.js      # OAuth callback, domain check, devLogin, signup bonus
    │   ├── itemController.js      # Items CRUD and status management
    │   ├── skillController.js     # Skills CRUD and validation
    │   ├── requestController.js   # Escrow hold, dual confirmation, atomic release
    │   ├── ledgerController.js    # Immutable transaction history
    │   └── safeZoneController.js  # Zone stats aggregation and listings
    ├── middleware/
    │   └── auth.js                # JWT verification (Cookie + Bearer fallback)
    └── server.js                  # Express app, Helmet, Rate limiter, SPA serving
```

---

*Authored by Alpha Coders · Campus Infrastructure Team*  
*Connecting Campuses, Empowering Students.*
