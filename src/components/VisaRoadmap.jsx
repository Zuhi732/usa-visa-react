import {
  ArrowUp,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  CreditCard,
  FileCheck,
  FolderCheck,
  Hourglass,
  MapPin,
  PlaneTakeoff,
  Stethoscope,
} from "lucide-react";
import { useState } from "react";
import "./VisaRoadmap.css";

const ROADMAP_STEPS = [
  {
    step: "Stage 01",
    title: "USCIS Petition Filing (Form I-130)",
    irTime: "10 – 15 Months",
    prefTime: "14 – 36 Months",
    isQueue: false,
    icon: FileCheck,
    desc: "The U.S. citizen or Green Card sponsor files Form I-130 with USCIS to establish the qualifying family relationship and lock in your official Priority Date.",
    checklist: [
      "Form I-130 & I-130A (for spouse cases)",
      "Proof of U.S. Citizenship or Green Card",
      "Marriage / Birth certificates proving relation",
      "USCIS Form I-797C Receipt Notice (NOA1)",
    ],
  },
  {
    step: "Stage 02",
    title: "Priority Date & Monthly Visa Bulletin Queue",
    irTime: "0 Months (No Wait)",
    prefTime: "2 – 17+ Years (Category & Country)",
    isQueue: true,
    icon: Hourglass,
    desc: "Immediate Relatives (IR-1, CR-1, IR-5) skip this queue completely. Family Preference categories (F1, F2A, F2B, F3, F4) must wait until their Priority Date becomes current on the DOS Visa Bulletin.",
    checklist: [
      "USCIS I-797 Approval Notice (NOA2)",
      "Check monthly DOS Visa Bulletin chart",
      'Track "Dates for Filing" vs "Final Action"',
      "Keep petitioner & applicant address updated",
    ],
  },
  {
    step: "Stage 03",
    title: "NVC Case Creation & Government Fee Payment",
    irTime: "3 – 6 Weeks",
    prefTime: "1 – 2 Months (Once Current)",
    isQueue: false,
    icon: CreditCard,
    desc: "USCIS transfers your approved petition to the National Visa Center (NVC). You receive your NVC Case Number & Invoice ID to unlock the online CEAC portal and pay processing fees.",
    checklist: [
      "NVC Welcome Letter (Email/Mail)",
      "Affidavit of Support (I-864) Fee ($120)",
      "Immigrant Visa (DS-260) Fee ($325/person)",
      "CEAC portal login verification",
    ],
  },
  {
    step: "Stage 04",
    title: "DS-260 Application & Civil Documents (DQ)",
    irTime: "2 – 3 Months",
    prefTime: "2 – 4 Months",
    isQueue: false,
    icon: FolderCheck,
    desc: 'Submit the online DS-260 immigrant visa form, financial sponsorship proof (Form I-864), and scanned civil documents until NVC marks your file "Documentarily Qualified (DQ)".',
    checklist: [
      "Online DS-260 confirmation page",
      "Signed Form I-864 & IRS Tax Transcripts",
      "Valid passport biographic page & photos",
      "Police Clearance Certificates & Birth records",
    ],
  },
  {
    step: "Stage 05",
    title: "Medical Exam & U.S. Embassy Interview",
    irTime: "2 – 5 Months",
    prefTime: "2 – 6 Months",
    isQueue: false,
    icon: Stethoscope,
    desc: "NVC schedules your visa interview at the local U.S. Embassy or Consulate. You complete an approved panel-physician medical exam and attend the in-person consular interview.",
    checklist: [
      "Embassy Interview Appointment Letter (IL)",
      "Sealed medical exam & vaccination record",
      "Original civil documents brought to interview",
      "Biometrics / fingerprint registration",
    ],
  },
  {
    step: "Stage 06",
    title: "Visa Stamp, U.S. Entry & Physical Green Card",
    irTime: "1 – 3 Months Post-Arrival",
    prefTime: "1 – 3 Months Post-Arrival",
    isQueue: false,
    icon: PlaneTakeoff,
    desc: "Once approved, your passport is returned with the immigrant visa foil. Pay the USCIS Immigrant Fee online, enter the U.S. before visa expiration, and receive your physical Green Card by mail.",
    checklist: [
      "Passport with Immigrant Visa stamp",
      "Pay $235 USCIS Immigrant Fee online",
      "CBP admission stamp at U.S. Port of Entry",
      "Physical Green Card & SSN mailed to U.S. address",
    ],
  },
];

export default function VisaRoadmap() {
  const [track, setTrack] = useState("ir"); // 'ir' or 'pref'
  const [openStep, setOpenStep] = useState(0);

  return (
    <>
      <section id="roadmap" className="roadmap-section">
        <div className="container">
          <div className="section-heading-box">
            <span className="section-eyebrow">
              <MapPin size={14} />
              <span>End-to-End Process</span>
            </span>
            <h2 className="section-title">Step-by-Step Family Visa Roadmap</h2>
            <p className="section-desc">
              Understand exactly what happens after each stage, required
              documents, and realistic 2026 processing durations from petition
              to Green Card.
            </p>
          </div>

          {/* Toggle between Immediate Relative vs Family Preference timelines */}
          <div className="roadmap-mode-switch">
            <button
              type="button"
              className={`mode-pill-btn ${track === "ir" ? "active" : ""}`}
              onClick={() => setTrack("ir")}
            >
              Immediate Relative Track (IR-1, CR-1, IR-5)
            </button>
            <button
              type="button"
              className={`mode-pill-btn ${track === "pref" ? "active" : ""}`}
              onClick={() => setTrack("pref")}
            >
              Family Preference Track (F1, F2A, F2B, F3, F4)
            </button>
          </div>

          <div className="timeline-wrapper">
            {ROADMAP_STEPS.map((item, idx) => {
              const IconComponent = item.icon;
              const isExpanded = openStep === idx;
              const durationText = track === "ir" ? item.irTime : item.prefTime;

              return (
                <div key={item.step} className="timeline-step-item">
                  <div className="step-node-circle">
                    <IconComponent size={22} />
                  </div>

                  <div className="step-card">
                    <div className="step-header-row">
                      <div>
                        <span className="step-number-tag">{item.step}</span>
                        <h3 className="step-title">{item.title}</h3>
                      </div>

                      <span
                        className={`step-duration-badge ${
                          item.isQueue && track === "pref" ? "is-queue" : ""
                        }`}
                      >
                        <Clock size={14} />
                        <span>{durationText}</span>
                      </span>
                    </div>

                    <p className="step-desc">{item.desc}</p>

                    <button
                      type="button"
                      className="step-checklist-toggle"
                      onClick={() => setOpenStep(isExpanded ? -1 : idx)}
                    >
                      <span>
                        {isExpanded
                          ? "Hide Required Checklist"
                          : "View Required Documents"}
                      </span>
                      {isExpanded ? (
                        <ChevronUp size={15} />
                      ) : (
                        <ChevronDown size={15} />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="step-checklist-box">
                        {item.checklist.map((doc) => (
                          <div key={doc} className="checklist-item">
                            <CheckCircle2
                              size={15}
                              color="#16a34a"
                              style={{ flexShrink: 0, marginTop: "2px" }}
                            />
                            <span>{doc}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "1.05rem",
              }}
            >
              VisaPath<span style={{ color: "var(--primary)" }}>USA</span> —
              Family Immigration Timeline Hub
            </strong>
            <p className="footer-note" style={{ marginTop: "0.35rem" }}>
              Disclaimer: Wait-time estimates reflect 2026 USCIS &amp; U.S.
              Department of State Visa Bulletin trends for informational
              planning only and do not constitute legal advice.
            </p>
          </div>

          <a href="#categories" className="back-top-btn">
            <ArrowUp size={15} />
            <span>Back to 3D Ring</span>
          </a>
        </div>
      </footer>
    </>
  );
}
