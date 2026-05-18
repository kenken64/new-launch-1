import React, { useState } from "react";
import {
  ArrowRight,
  BedDouble,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Landmark,
  Leaf,
  Mail,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  TrainFront,
  Waves,
  X,
} from "lucide-react";

const photos = {
  hero:
    "https://images.unsplash.com/photo-1743638082396-7639524b323f?auto=format&fit=crop&ixlib=rb-4.1.0&q=80&w=2400",
  pool:
    "https://images.unsplash.com/photo-1776361964513-86fba5039617?auto=format&fit=crop&ixlib=rb-4.1.0&q=80&w=1600",
  lounge:
    "https://images.unsplash.com/photo-1776362658611-2067c9ded1d1?auto=format&fit=crop&ixlib=rb-4.1.0&q=80&w=1600",
  lobby:
    "https://images.unsplash.com/photo-1776361984994-089a9df800f6?auto=format&fit=crop&ixlib=rb-4.1.0&q=80&w=1600",
};

const navItems = ["Residences", "Amenities", "Location", "Plans"];
const registerUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSf73U9mGU8HwnBsEAx3RWVyt9SYBh2IRXv8QqyqL3FO7ERFGQ/viewform";

const stats = [
  { value: "398", label: "private residences" },
  { value: "2-5BR", label: "premium layouts" },
  { value: "2029", label: "target completion" },
];

const residences = [
  {
    type: "2 Bedroom",
    size: "678 - 743 sq ft",
    price: "From $1.58M",
    use: "City-fringe starter home with a full-width living room and flexible study wall.",
  },
  {
    type: "3 Bedroom",
    size: "958 - 1,087 sq ft",
    price: "From $2.26M",
    use: "Family-ready plan with private bedroom wing, helper nook, and open dining.",
  },
  {
    type: "4 Bedroom Premium",
    size: "1,313 - 1,496 sq ft",
    price: "From $3.18M",
    use: "Corner residence with dual-aspect windows, dry kitchen island, and ensuite junior suite.",
  },
  {
    type: "Penthouse",
    size: "2,411 sq ft",
    price: "By invitation",
    use: "Limited sky home with private lift lobby, entertainment deck, and skyline terrace.",
  },
];

const amenities = [
  {
    title: "Skyline Pool",
    detail: "A 50 m lap pool, sunset cabanas, and shallow social deck above the city canopy.",
    icon: Waves,
  },
  {
    title: "Wellness Club",
    detail: "Recovery suite, Pilates room, outdoor fitness lawn, and quiet spa garden.",
    icon: Sparkles,
  },
  {
    title: "Garden Office",
    detail: "Bookable work pods, meeting lounge, parcel lockers, and barista pantry.",
    icon: Leaf,
  },
  {
    title: "Smart Arrival",
    detail: "License-plate access, concierge counter, cold storage, and private drop-off court.",
    icon: ShieldCheck,
  },
];

const timeline = [
  "Showflat opens Q3 2026",
  "VIP preview weekend",
  "Booking day allocation",
  "Estimated TOP in 2029",
];

const plans = [
  { label: "Urban", rooms: "2BR", area: "678 sq ft", stack: "Stack 06", aspect: "Morning light" },
  { label: "Garden", rooms: "3BR", area: "1,087 sq ft", stack: "Stack 12", aspect: "Pool view" },
  { label: "Signature", rooms: "4BR", area: "1,496 sq ft", stack: "Stack 18", aspect: "Corner view" },
];

const gallery = [
  { src: photos.pool, label: "Rooftop Pool" },
  { src: photos.lounge, label: "Residents' Lounge" },
  { src: photos.lobby, label: "Arrival Lobby" },
];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePlan, setActivePlan] = useState(1);
  const [activeGallery, setActiveGallery] = useState(0);

  const activePlanDetails = plans[activePlan];
  const galleryPhoto = gallery[activeGallery];

  const nextGallery = () => setActiveGallery((current) => (current + 1) % gallery.length);
  const previousGallery = () =>
    setActiveGallery((current) => (current - 1 + gallery.length) % gallery.length);

  return (
    <div className="site-shell">
      <header className="nav">
        <a className="brand" href="#top" aria-label="Aurelia Residences home">
          <span className="brand-mark">AR</span>
          <span>
            <strong>Aurelia Residences</strong>
            <small>New Launch 2026</small>
          </span>
        </a>

        <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                scrollToSection(item.toLowerCase());
                setMenuOpen(false);
              }}
            >
              {item}
            </button>
          ))}
          <a
            className="nav-cta"
            href={registerUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            <Mail size={17} />
            Register
          </a>
        </nav>

        <button
          className="icon-button menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main id="top">
        <section className="hero" aria-label="Aurelia Residences launch preview">
          <img src={photos.hero} alt="Rooftop pool overlooking a modern city skyline" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">District 9 city-fringe freehold condominium</p>
            <h1>Aurelia Residences</h1>
            <p className="hero-copy">
              A private new launch address shaped around skyline water, garden workspaces, and
              generous homes minutes from the central business district.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href={registerUrl} target="_blank" rel="noreferrer">
                <Mail size={18} />
                Register Interest
              </a>
              <button
                type="button"
                className="secondary-action"
                onClick={() => scrollToSection("plans")}
              >
                View Plans
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>

        <section className="quick-view" aria-label="Launch highlights">
          {stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </section>

        <section className="section intro-section" id="residences">
          <div className="section-heading">
            <p className="eyebrow">Residences</p>
            <h2>Composed homes for city routines and quiet evenings.</h2>
          </div>
          <div className="residence-grid">
            {residences.map((home) => (
              <article className="residence-card" key={home.type}>
                <span>{home.type}</span>
                <h3>{home.size}</h3>
                <p>{home.use}</p>
                <strong>{home.price}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="feature-band" id="amenities">
          <div className="feature-copy">
            <p className="eyebrow">Amenities</p>
            <h2>Resort calm, planned for daily use.</h2>
            <p>
              The amenity deck is arranged as a practical club level: water, wellness, work, and
              arrival services all within one connected landscape.
            </p>
          </div>
          <div className="amenity-grid">
            {amenities.map(({ title, detail, icon: Icon }) => (
              <article className="amenity-card" key={title}>
                <Icon size={24} />
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery-section" aria-label="Development gallery">
          <div className="gallery-frame">
            <img src={galleryPhoto.src} alt={galleryPhoto.label} />
            <div className="gallery-controls">
              <button
                type="button"
                className="icon-button"
                aria-label="Previous gallery image"
                onClick={previousGallery}
              >
                <ChevronLeft size={22} />
              </button>
              <span>{galleryPhoto.label}</span>
              <button
                type="button"
                className="icon-button"
                aria-label="Next gallery image"
                onClick={nextGallery}
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>
        </section>

        <section className="section location-section" id="location">
          <div className="section-heading">
            <p className="eyebrow">Location</p>
            <h2>Connected to work, schools, retail, and weekend green.</h2>
          </div>
          <div className="location-layout">
            <div className="map-panel" aria-label="Illustrative location map">
              <div className="map-grid" />
              <span className="pin pin-home">
                <Building2 size={20} />
              </span>
              <span className="pin pin-train">
                <TrainFront size={20} />
              </span>
              <span className="pin pin-park">
                <Leaf size={20} />
              </span>
              <span className="pin pin-market">
                <Landmark size={20} />
              </span>
            </div>
            <div className="connectivity-list">
              {[
                ["3 min", "Walk to the future MRT interchange", TrainFront],
                ["5 min", "Drive to Orchard shopping belt", MapPin],
                ["8 min", "Cycle to the river park connector", Leaf],
                ["12 min", "Reach the CBD by direct train", Clock3],
              ].map(([time, text, Icon]) => (
                <div className="connectivity-item" key={text}>
                  <Icon size={22} />
                  <div>
                    <strong>{time}</strong>
                    <span>{text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="plans-section" id="plans">
          <div className="section-heading">
            <p className="eyebrow">Plans</p>
            <h2>Launch stacks selected for liveability, light, and view.</h2>
          </div>
          <div className="plans-layout">
            <div className="plan-tabs" role="tablist" aria-label="Residence plan selector">
              {plans.map((plan, index) => (
                <button
                  key={plan.label}
                  type="button"
                  role="tab"
                  aria-selected={activePlan === index}
                  className={activePlan === index ? "is-active" : ""}
                  onClick={() => setActivePlan(index)}
                >
                  <BedDouble size={18} />
                  {plan.label}
                </button>
              ))}
            </div>
            <div className="plan-preview">
              <div className="floorplate" aria-hidden="true">
                <span className="room room-living">Living</span>
                <span className="room room-master">Master</span>
                <span className="room room-suite">Suite</span>
                <span className="room room-kitchen">Kitchen</span>
                <span className="room room-balcony">Balcony</span>
              </div>
              <div className="plan-details">
                <h3>{activePlanDetails.label} Collection</h3>
                <dl>
                  <div>
                    <dt>Type</dt>
                    <dd>{activePlanDetails.rooms}</dd>
                  </div>
                  <div>
                    <dt>Area</dt>
                    <dd>{activePlanDetails.area}</dd>
                  </div>
                  <div>
                    <dt>Stack</dt>
                    <dd>{activePlanDetails.stack}</dd>
                  </div>
                  <div>
                    <dt>Aspect</dt>
                    <dd>{activePlanDetails.aspect}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="launch-section">
          <div>
            <p className="eyebrow">Launch Window</p>
            <h2>Preview registration is now open.</h2>
            <p>
              Early registrants receive floor plans, balloting updates, and private appointment
              slots before public booking begins.
            </p>
          </div>
          <ol className="timeline">
            {timeline.map((item) => (
              <li key={item}>
                <Check size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ol>
          <a className="primary-action" href={registerUrl} target="_blank" rel="noreferrer">
            <Mail size={18} />
            Request Preview Pack
          </a>
        </section>
      </main>

      <footer className="footer">
        <span>Aurelia Residences</span>
        <span>Artist impressions and indicative launch information for SPA demonstration.</span>
      </footer>

    </div>
  );
}

export default App;
