import {
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  Info,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { useState } from "react";
import { VISA_CATEGORIES } from "../data/visaData";
import "./WaitTimePredictor.css";

const OFFICIAL_PORTALS = [
  {
    title: "USCIS Case Processing Times",
    desc: "Check official Form I-130 average processing months by specific USCIS Service Center.",
    url: "https://egov.uscis.gov/processing-times/",
    tag: "USCIS.GOV",
    icon: Clock,
  },
  {
    title: "Monthly DOS Visa Bulletin",
    desc: "View current 2026 Final Action Dates & Dates for Filing for F1, F2A, F2B, F3, and F4.",
    url: "https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html",
    tag: "STATE.GOV",
    icon: Calendar,
  },
  {
    title: "CEAC Visa Status Tracker",
    desc: "Track your NVC case status, DS-260 immigrant visa application, and embassy interview readiness.",
    url: "https://ceac.state.gov/CEACStatTracker/Status.aspx",
    tag: "CEAC.STATE.GOV",
    icon: ShieldCheck,
  },
  {
    title: "USCIS Case Status Online",
    desc: "Enter your 13-character USCIS receipt number (e.g., IOE, EAC, WAC) for live petition updates.",
    url: "https://egov.uscis.gov/",
    tag: "USCIS.GOV",
    icon: CheckCircle2,
  },
  {
    title: "NVC Processing Timeframes",
    desc: "See the exact dates of cases the National Visa Center is currently creating and reviewing.",
    url: "https://travel.state.gov/content/travel/en/us-visas/immigrate/nvc-timeframes.html",
    tag: "STATE.GOV",
    icon: FileText,
  },
  {
    title: "U.S. Embassy & Consulate Finder",
    desc: "Locate your local U.S. Embassy (e.g., Dhaka, Mumbai, Manila) for medical & interview instructions.",
    url: "https://www.usembassy.gov/",
    tag: "USEMBASSY.GOV",
    icon: Building2,
  },
];

function formatDuration(months) {
  if (months <= 0) return "Current / Ready Now";
  if (months < 24) {
    return `${months} Month${months === 1 ? "" : "s"}`;
  }
  const yrs = Math.floor(months / 12);
  const remMos = months % 12;
  if (remMos === 0) return `${yrs} Years`;
  return `${yrs} Yr${yrs > 1 ? "s" : ""} ${remMos} Mo${remMos > 1 ? "s" : ""}`;
}

export default function WaitTimePredictor({
  selectedCategory,
  onSelectCategory,
}) {
  const [country, setCountry] = useState("ROW");
  const [filedYear, setFiledYear] = useState(2026);
  const [processType, setProcessType] = useState("consular");

  const activeCat =
    VISA_CATEGORIES.find((c) => c.id === selectedCategory) ||
    VISA_CATEGORIES[0];

  const [baseMin, baseMax] =
    activeCat.baseMonths[country] || activeCat.baseMonths.ROW;

  // Adjust slightly for Adjustment of Status (inside US) vs Consular Processing (abroad)
  const routeOffset = processType === "aos" ? -2 : 0;
  const totalMin = Math.max(10, baseMin + routeOffset);
  const totalMax = Math.max(13, baseMax + routeOffset);

  const currentYear = 2026;
  const elapsedMonths = Math.max(0, (currentYear - filedYear) * 12);

  const remMin = Math.max(2, totalMin - elapsedMonths);
  const remMax = Math.max(4, totalMax - elapsedMonths);

  const estYearStart = currentYear + Math.floor(remMin / 12);
  const estYearEnd = currentYear + Math.ceil(remMax / 12);

  // Proportional breakdown for visual progress bar
  const avgTotal = (totalMin + totalMax) / 2;
  const uscisMonths = activeCat.group === "Immediate Relative" ? 11 : 16;
  const nvcMonths = processType === "consular" ? 5 : 2;
  const bulletinMonths = Math.max(0, avgTotal - uscisMonths - nvcMonths);

  const uscisPct = Math.round((uscisMonths / avgTotal) * 100);
  const bulletinPct = Math.round((bulletinMonths / avgTotal) * 100);
  const nvcPct = Math.max(8, 100 - uscisPct - bulletinPct);

  return (
    <>
      {/* Wait-Time Predictor Section */}
      <section id="predictor" className="predictor-section">
        <div className="container">
          <div className="section-heading-box">
            <span className="section-eyebrow">
              <SlidersHorizontal size={14} />
              <span>2026 Timeline Estimator</span>
            </span>
            <h2 className="section-title">
              Smart Family Visa Wait-Time Predictor
            </h2>
            <p className="section-desc">
              Select your visa category, country of birth, and filing year to
              estimate total processing duration based on 2026 USCIS &amp; Visa
              Bulletin trends.
            </p>
          </div>

          <div className="predictor-grid">
            {/* Left Input Form */}
            <div className="predictor-card">
              <h3 className="predictor-card-title">
                <Globe size={19} color="#1d4ed8" />
                <span>Configure Your Case Details</span>
              </h3>

              <div className="form-group">
                <label className="form-label" htmlFor="visa-cat-select">
                  1. Family Visa Category
                </label>
                <select
                  id="visa-cat-select"
                  className="form-select"
                  value={activeCat.id}
                  onChange={(e) => onSelectCategory(e.target.value)}
                >
                  {VISA_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.code} — {cat.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="two-col-inputs">
                <div className="form-group">
                  <label className="form-label" htmlFor="country-select">
                    2. Country of Chargeability
                  </label>
                  <select
                    id="country-select"
                    className="form-select"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  >
                    <option value="ROW">
                      All Other Countries (incl. Bangladesh)
                    </option>
                    <option value="INDIA">India</option>
                    <option value="MEXICO">Mexico</option>
                    <option value="PHILIPPINES">Philippines</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="year-select">
                    3. I-130 Filing Year
                  </label>
                  <select
                    id="year-select"
                    className="form-select"
                    value={filedYear}
                    onChange={(e) => setFiledYear(Number(e.target.value))}
                  >
                    <option value={2026}>2026 (Filing Now)</option>
                    <option value={2025}>2025 (1 Yr Elapsed)</option>
                    <option value={2024}>2024 (2 Yrs Elapsed)</option>
                    <option value={2022}>2022 (4 Yrs Elapsed)</option>
                    <option value={2019}>2019 (7 Yrs Elapsed)</option>
                    <option value={2015}>2015 (11 Yrs Elapsed)</option>
                    <option value={2010}>2010 (16 Yrs Elapsed)</option>
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <span className="form-label">
                  4. Applicant Location &amp; Path
                </span>
                <div className="toggle-group">
                  <button
                    type="button"
                    className={`toggle-btn ${processType === "consular" ? "active" : ""}`}
                    onClick={() => setProcessType("consular")}
                  >
                    Outside U.S. (Consular / NVC)
                  </button>
                  <button
                    type="button"
                    className={`toggle-btn ${processType === "aos" ? "active" : ""}`}
                    onClick={() => setProcessType("aos")}
                  >
                    Inside U.S. (Adjustment I-485)
                  </button>
                </div>
              </div>
            </div>

            {/* Right Prediction Output */}
            <div className="result-card">
              <div>
                <div className="result-top-meta">
                  <span className="result-cat-tag">
                    {activeCat.code} • {activeCat.group}
                  </span>
                  <span className="result-window-pill">
                    Est. Completion:{" "}
                    {estYearStart === estYearEnd
                      ? estYearStart
                      : `${estYearStart} – ${estYearEnd}`}
                  </span>
                </div>

                <div className="result-main-box">
                  <div className="result-big-label">
                    {filedYear < 2026
                      ? "Estimated Remaining Wait From 2026"
                      : "Estimated Total Wait (2026 Filing)"}
                  </div>
                  <div className="result-big-time">
                    {formatDuration(remMin)} – {formatDuration(remMax)}
                  </div>
                  <p className="result-sub-note">
                    Sponsor: <strong>{activeCat.sponsor}</strong> • Required
                    Forms: <strong>{activeCat.form}</strong>
                  </p>
                </div>

                {/* Stage Breakdown Bar */}
                <div className="breakdown-box">
                  <div className="breakdown-header">
                    <span>Estimated Phase Distribution</span>
                    <span>
                      Total Baseline: {formatDuration(totalMin)} –{" "}
                      {formatDuration(totalMax)}
                    </span>
                  </div>
                  <div className="progress-bar-track">
                    <div
                      className="bar-seg-uscis"
                      style={{ width: `${uscisPct}%` }}
                      title="Stage 1: USCIS I-130 Review"
                    />
                    {bulletinMonths > 0 && (
                      <div
                        className="bar-seg-bulletin"
                        style={{ width: `${bulletinPct}%` }}
                        title="Stage 2: Visa Bulletin Priority Queue"
                      />
                    )}
                    <div
                      className="bar-seg-nvc"
                      style={{ width: `${nvcPct}%` }}
                      title="Stage 3: NVC & Embassy Interview"
                    />
                  </div>
                  <div className="legend-row">
                    <span className="legend-item">
                      <span
                        className="legend-dot"
                        style={{ background: "#2563eb" }}
                      />
                      USCIS I-130 (~{uscisMonths} mos)
                    </span>
                    {bulletinMonths > 0 && (
                      <span className="legend-item">
                        <span
                          className="legend-dot"
                          style={{ background: "#f59e0b" }}
                        />
                        Visa Bulletin Queue (~{Math.round(bulletinMonths)} mos)
                      </span>
                    )}
                    <span className="legend-item">
                      <span
                        className="legend-dot"
                        style={{ background: "#10b981" }}
                      />
                      NVC &amp; Interview (~{nvcMonths} mos)
                    </span>
                  </div>
                </div>
              </div>

              <div className="bulletin-alert-box">
                <Info size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <strong>2026 Bulletin Status:</strong>{" "}
                  {activeCat.bulletinNote}. Always verify your exact Priority
                  Date against the official DOS Visa Bulletin below.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Links Hub */}
      <section id="portals" className="portals-section">
        <div className="container">
          <div className="section-heading-box">
            <span className="section-eyebrow">
              <ExternalLink size={14} />
              <span>Direct Government Tools</span>
            </span>
            <h2 className="section-title">
              Official U.S. Visa &amp; Timeline Portals
            </h2>
            <p className="section-desc">
              Quick one-click access to official USCIS, National Visa Center
              (NVC), and Department of State verification tools.
            </p>
          </div>

          <div className="portals-grid">
            {OFFICIAL_PORTALS.map((portal) => {
              const IconComponent = portal.icon;
              return (
                <a
                  key={portal.title}
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portal-card"
                >
                  <div>
                    <div className="portal-top">
                      <span className="portal-icon-box">
                        <IconComponent size={20} />
                      </span>
                      <span className="portal-gov-badge">{portal.tag}</span>
                    </div>
                    <h3 className="portal-title">{portal.title}</h3>
                    <p className="portal-desc">{portal.desc}</p>
                  </div>

                  <span className="portal-link-footer">
                    <span>Open Official Portal</span>
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
