import { useMemo, useState } from "react";
import {
  Search, MapPin, ArrowUpRight, ShieldCheck, Plus, SlidersHorizontal,
  Heart, Bell, Menu, X, ChevronDown, Compass, LandPlot, LayoutDashboard,
  FileCheck2, CircleUserRound, IndianRupee, Ruler, Clock3, CheckCircle2,
  AlertTriangle, UploadCloud, Building2, Sparkles
} from "lucide-react";

type Property = {
  id: number;
  title: string;
  place: string;
  district: string;
  state: string;
  price: string;
  area: string;
  type: string;
  status: "Matched" | "Pending review" | "Not verified";
  distance: number;
  image: string;
  seller: string;
};

const demoProperties: Property[] = [
  {
    id: 1,
    title: "Greenfield agricultural estate",
    place: "Devanahalli, Bengaluru Rural",
    district: "Bengaluru Rural",
    state: "Karnataka",
    price: "₹48.5 L",
    area: "2.5 acres",
    type: "Agricultural",
    status: "Matched",
    distance: 28,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85",
    seller: "Verified seller"
  },
  {
    id: 2,
    title: "Serene hillside farmland",
    place: "Kanakapura, Ramanagara",
    district: "Ramanagara",
    state: "Karnataka",
    price: "₹32 L",
    area: "1.8 acres",
    type: "Agricultural",
    status: "Pending review",
    distance: 54,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
    seller: "Individual seller"
  },
  {
    id: 3,
    title: "Road-facing development plot",
    place: "Mysuru Road, Mandya",
    district: "Mandya",
    state: "Karnataka",
    price: "₹65 L",
    area: "40,000 sq.ft",
    type: "Residential",
    status: "Matched",
    distance: 92,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
    seller: "Verified seller"
  }
];

const statusClass = (s: Property["status"]) =>
  s === "Matched"
    ? "good"
    : s === "Pending review"
    ? "pending"
    : "muted";

function App() {
  const [tab, setTab] = useState<
    "discover" | "sell" | "verification"
  >("discover");

  const [query, setQuery] = useState("");
  const [radius, setRadius] = useState("500");
  const [liked, setLiked] = useState<number[]>([]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const properties = useMemo(
    () =>
      demoProperties.filter(
        p =>
          `${p.title} ${p.place} ${p.type} ${p.district}`
            .toLowerCase()
            .includes(query.toLowerCase()) &&
          p.distance <= Number(radius)
      ),
    [query, radius]
  );

  const toggleLike = (id: number) =>
    setLiked(old =>
      old.includes(id)
        ? old.filter(x => x !== id)
        : [...old, id]
    );

  const notify = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3500);
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <LandPlot size={22} />
          </div>
          <div>
            <b>REAL LANDMARK</b>
            <span>INDIA</span>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X />
          </button>
        </div>

        <div className="side-label">WORKSPACE</div>

        <button
          className={`side-link ${tab === "discover" ? "active" : ""}`}
          onClick={() => {
            setTab("discover");
            setMobileMenu(false);
          }}
        >
          <Compass size={18} /> Discover land
        </button>

        <button
          className={`side-link ${tab === "sell" ? "active" : ""}`}
          onClick={() => {
            setTab("sell");
            setMobileMenu(false);
          }}
        >
          <Plus size={18} /> List your property
        </button>

        <button
          className={`side-link ${tab === "verification" ? "active" : ""}`}
          onClick={() => {
            setTab("verification");
            setMobileMenu(false);
          }}
        >
          <FileCheck2 size={18} /> Verification centre
        </button>

        <div className="side-label side-label-gap">
          YOUR ACCOUNT
        </div>

        <button
          className="side-link"
          onClick={() =>
            notify("Saved properties are part of the next milestone.")
          }
        >
          <Heart size={18} />
          Saved properties
          <span className="side-count">{liked.length}</span>
        </button>

        <button
          className="side-link"
          onClick={() =>
            notify("Notifications are ready for backend integration.")
          }
        >
          <Bell size={18} /> Notifications
        </button>

        <div className="sidebar-bottom">
          <div className="help-card">
            <Sparkles size={18} />
            <b>Buying land?</b>
            <p>
              Explore listings with transparent verification details.
            </p>
            <button onClick={() => setTab("discover")}>
              Explore properties <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="profile-mini">
            <div className="avatar">LC</div>
            <div>
              <b>Demo User</b>
              <span>Buyer account</span>
            </div>
            <ChevronDown size={15} />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMobileMenu(true)}
          >
            <Menu />
          </button>

          <div className="breadcrumb">
            Workspace <span>/</span>
            <b>
              {tab === "discover"
                ? "Discover land"
                : tab === "sell"
                ? "List property"
                : "Verification centre"}
            </b>
          </div>

          <div className="top-actions">
            <span className="location-pill">
              <MapPin size={14} />
              Bengaluru, Karnataka
              <ChevronDown size={13} />
            </span>

            <button
              className="icon-button"
              onClick={() => notify("You are all caught up.")}
            >
              <Bell size={18} />
              <i />
            </button>

            <div className="top-avatar">DU</div>
          </div>
        </header>

        <div className="content">
          {notice && (
            <div className="toast">
              <CheckCircle2 size={17} />
              {notice}
            </div>
          )}

          {tab === "discover" && (
            <>
              <section className="welcome-row">
                <div>
                  <div className="eyebrow">
                    <span className="eyebrow-dot" />
                    INDIA'S LAND MARKETPLACE
                  </div>

                  <h1>
                    Find land worth
                    <br />
                    <em>calling your own.</em>
                  </h1>

                  <p className="intro">
                    Discover land opportunities across India with
                    location intelligence and transparent property
                    information.
                  </p>
                </div>

                <div className="welcome-art">
                  <div className="art-orbit orbit-one" />
                  <div className="art-orbit orbit-two" />
                  <div className="art-center">
                    <LandPlot size={48} />
                    <span>
                      LAND
                      <br />
                      DISCOVERY
                    </span>
                  </div>
                  <span className="art-tag">
                    <MapPin size={13} /> Karnataka first
                  </span>
                </div>
              </section>

              <section className="search-panel">
                <div className="search-heading">
                  <div>
                    <span className="eyebrow">
                      SMART PROPERTY SEARCH
                    </span>
                    <h2>Your next opportunity starts here.</h2>
                  </div>

                  <span className="search-badge">
                    <Sparkles size={14} /> Location-powered
                  </span>
                </div>

                <div className="search-controls">
                  <label className="search-input">
                    <Search size={19} />
                    <input
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                      placeholder="Search by village, district, property type..."
                    />
                  </label>

                  <label className="radius-select">
                    <MapPin size={17} />
                    <select
                      value={radius}
                      onChange={e => setRadius(e.target.value)}
                    >
                      {["10", "25", "50", "100", "200", "300", "500"].map(x => (
                        <option key={x} value={x}>
                          {x} km radius
                        </option>
                      ))}
                    </select>
                  </label>

                  <button
                    className="search-btn"
                    onClick={() =>
                      notify(
                        `${properties.length} demo properties found within ${radius} km.`
                      )
                    }
                  >
                    <Search size={17} /> Search land
                  </button>
                </div>

                <div className="search-foot">
                  <span>
                    <MapPin size={13} />
                    Search around Bengaluru, Karnataka
                  </span>

                  <button
                    onClick={() =>
                      notify(
                        "Location permission and live GPS will be added with the Maps integration."
                      )
                    }
                  >
                    Use my current location <ArrowUpRight size={13} />
                  </button>
                </div>
              </section>

              <section className="stats-grid">
                <Stat
                  icon={<LandPlot />}
                  label="Listed properties"
                  value="1,248"
                  note="+12% this month"
                />
                <Stat
                  icon={<ShieldCheck />}
                  label="Records reviewed"
                  value="864"
                  note="Demo dashboard data"
                />
                <Stat
                  icon={<MapPin />}
                  label="States covered"
                  value="01"
                  note="Karnataka launch"
                />
              </section>

              <section className="listing-section">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">
                      CURATED FOR YOUR SEARCH
                    </span>
                    <h2>
                      Land near you
                      <span className="result-count">
                        {properties.length} results
                      </span>
                    </h2>
                    <p>
                      Explore properties that match your location and
                      preferences.
                    </p>
                  </div>

                  <button
                    className="filter-btn"
                    onClick={() =>
                      notify(
                        "More filters will be added in the next development phase."
                      )
                    }
                  >
                    <SlidersHorizontal size={16} /> Filters
                  </button>
                </div>

                <div className="property-grid">
                  {properties.map(p => (
                    <PropertyCard
                      key={p.id}
                      p={p}
                      liked={liked.includes(p.id)}
                      onLike={() => toggleLike(p.id)}
                      onOpen={() =>
                        notify(
                          `${p.title} — detail page is planned for the next milestone.`
                        )
                      }
                    />
                  ))}

                  {properties.length === 0 && (
                    <div className="empty-state">
                      <Search size={28} />
                      <b>No matching demo properties</b>
                      <span>
                        Try another keyword or expand the search radius.
                      </span>
                    </div>
                  )}
                </div>
              </section>

              <section className="map-preview">
                <div className="map-copy">
                  <span className="eyebrow">
                    EXPLORE BY LOCATION
                  </span>
                  <h2>
                    One map.
                    <br />
                    <em>More possibilities.</em>
                  </h2>
                  <p>
                    Search land across a configurable radius of up to
                    500 km. Connect Google Maps to display live property
                    markers and directions.
                  </p>
                  <button
                    className="outline-btn"
                    onClick={() =>
                      notify(
                        "Google Maps requires your restricted API key and billing configuration."
                      )
                    }
                  >
                    Set up Google Maps <ArrowUpRight size={15} />
                  </button>
                </div>

                <div className="map-visual">
                  <div className="map-grid-lines" />
                  <div className="map-road road-a" />
                  <div className="map-road road-b" />
                  <div className="map-road road-c" />
                  <div className="map-water" />

                  <div className="map-pin pin-main">
                    <MapPin size={20} />
                  </div>
                  <div className="map-pin pin-two">
                    <MapPin size={17} />
                  </div>
                  <div className="map-pin pin-three">
                    <MapPin size={17} />
                  </div>

                  <div className="map-label">BENGALURU</div>
                  <div className="map-distance">
                    500 KM SEARCH AREA
                  </div>

                  <div className="map-legend">
                    <span />
                    <span>
                      Demo map illustration · not live Google Maps
                    </span>
                  </div>
                </div>
              </section>
            </>
          )}

          {tab === "sell" && (
            <section className="form-page">
              <div className="page-title">
                <span className="eyebrow">SELLER WORKSPACE</span>
                <h1>
                  List your land.
                  <br />
                  <em>Reach the right buyer.</em>
                </h1>
                <p>
                  Share property details accurately. You can save a
                  draft and submit it for review.
                </p>
              </div>

              {submitted ? (
                <div className="success-panel">
                  <CheckCircle2 size={38} />
                  <h2>Listing draft created</h2>
                  <p>
                    This is a frontend demonstration. Connect the
                    backend to persist and submit listings.
                  </p>
                  <button
                    className="search-btn"
                    onClick={() => {
                      setSubmitted(false);
                      setTab("discover");
                    }}
                  >
                    Back to discovery
                  </button>
                </div>
              ) : (
                <form
                  className="seller-form"
                  onSubmit={e => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <div className="form-section-title">
                    <span>01</span>
                    <div>
                      <b>Property location</b>
                      <small>Where is the land situated?</small>
                    </div>
                  </div>

                  <div className="form-grid">
                    <Field label="State" required>
                      <select required defaultValue="Karnataka">
                        <option>Karnataka</option>
                        <option>Maharashtra</option>
                        <option>Tamil Nadu</option>
                        <option>Kerala</option>
                      </select>
                    </Field>

                    <Field label="District" required>
                      <select required defaultValue="">
                        <option value="" disabled>
                          Select district
                        </option>
                        <option>Bengaluru Rural</option>
                        <option>Bengaluru Urban</option>
                        <option>Ramanagara</option>
                        <option>Mandya</option>
                        <option>Mysuru</option>
                      </select>
                    </Field>

                    <Field label="Taluk">
                      <input placeholder="Enter taluk" />
                    </Field>

                    <Field label="Village">
                      <input placeholder="Enter village" />
                    </Field>

                    <Field label="PIN code">
                      <input
                        inputMode="numeric"
                        placeholder="6-digit PIN code"
                      />
                    </Field>

                    <Field label="Property coordinates">
                      <input placeholder="Latitude, longitude (optional)" />
                    </Field>
                  </div>

                  <div className="form-divider" />

                  <div className="form-section-title">
                    <span>02</span>
                    <div>
                      <b>Land identification</b>
                      <small>
                        Enter details as shown in available land records.
                      </small>
                    </div>
                  </div>

                  <div className="form-grid">
                    <Field label="RTC number">
                      <input placeholder="Enter RTC reference" />
                    </Field>

                    <Field label="Survey number" required>
                      <input required placeholder="e.g. 124/2" />
                    </Field>

                    <Field label="Hissa number">
                      <input placeholder="Enter Hissa number" />
                    </Field>

                    <Field label="Khata number">
                      <input placeholder="If applicable" />
                    </Field>

                    <Field label="Recorded owner name">
                      <input placeholder="As shown in the record" />
                    </Field>

                    <Field label="Own