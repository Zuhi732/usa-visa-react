import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MoveHorizontal,
  Sparkles,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { VISA_CATEGORIES } from "../data/visaData";
import "./Hero3DCarousel.css";

export default function Hero3DCarousel({ onSelectCategory }) {
  const total = VISA_CATEGORIES.length;
  const angleStep = 360 / total;

  const [activeIndex, setActiveIndex] = useState(0);
  const [radius, setRadius] = useState(395);

  const stageRef = useRef(null);
  const spinnerRef = useRef(null);
  const cardRefs = useRef([]);

  const currentAngleRef = useRef(0);
  const targetAngleRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartAngleRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const dragDistanceRef = useRef(0);
  const isHoveredRef = useRef(false);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 480) setRadius(235);
      else if (w < 768) setRadius(300);
      else setRadius(405);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  useEffect(() => {
    let rafId;

    const animate = () => {
      if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.015) {
          targetAngleRef.current += velocityRef.current;
          velocityRef.current *= 0.93;
        } else if (!isHoveredRef.current) {
          targetAngleRef.current -= 0.11;
        }
      }

      currentAngleRef.current +=
        (targetAngleRef.current - currentAngleRef.current) * 0.1;

      if (spinnerRef.current) {
        spinnerRef.current.style.transform = `translateZ(-${radius}px) rotateY(${currentAngleRef.current}deg)`;
      }

      let closestIdx = 0;
      let minAbsAngle = 999;

      for (let i = 0; i < total; i++) {
        const baseAngle = i * angleStep;
        let rel = (((baseAngle + currentAngleRef.current) % 360) + 360) % 360;
        if (rel > 180) rel -= 360;

        const absRel = Math.abs(rel);
        if (absRel < minAbsAngle) {
          minAbsAngle = absRel;
          closestIdx = i;
        }

        const cardEl = cardRefs.current[i];
        if (cardEl) {
          const frontness = Math.cos((rel * Math.PI) / 180);
          const scale = 0.85 + Math.max(0, frontness) * 0.21;
          const opacity = 0.42 + ((frontness + 1) / 2) * 0.58;
          cardEl.style.transform = `rotateY(${baseAngle}deg) translateZ(${radius}px) scale(${scale.toFixed(3)})`;
          cardEl.style.opacity = opacity.toFixed(3);
          cardEl.style.zIndex = Math.round((frontness + 1) * 50);
        }
      }

      if (closestIdx !== activeIndexRef.current) {
        activeIndexRef.current = closestIdx;
        setActiveIndex(closestIdx);
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [radius, total, angleStep]);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const handleWheel = (e) => {
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) > 0) {
        e.preventDefault();
        velocityRef.current = 0;
        targetAngleRef.current -= delta * 0.16;
      }
    };

    stageEl.addEventListener("wheel", handleWheel, { passive: false });
    return () => stageEl.removeEventListener("wheel", handleWheel);
  }, []);

  const handlePointerDown = (e) => {
    if (e.target.closest("button")) return;
    isDraggingRef.current = true;
    velocityRef.current = 0;
    dragStartXRef.current = e.clientX;
    lastPointerXRef.current = e.clientX;
    dragStartAngleRef.current = targetAngleRef.current;
    dragDistanceRef.current = 0;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    const stepDelta = e.clientX - lastPointerXRef.current;
    dragDistanceRef.current = Math.abs(dx);
    targetAngleRef.current = dragStartAngleRef.current + dx * 0.34;
    velocityRef.current = stepDelta * 0.25;
    lastPointerXRef.current = e.clientX;
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
  };

  const focusCard = (index) => {
    velocityRef.current = 0;
    const desired = -index * angleStep;
    const current = targetAngleRef.current;
    const diff = ((((desired - current) % 360) + 540) % 360) - 180;
    targetAngleRef.current = current + diff;
  };

  const handleStep = (dir) => {
    const nextIdx = (activeIndex + dir + total) % total;
    focusCard(nextIdx);
  };

  const handleInspectCategory = (cat) => {
    if (onSelectCategory) onSelectCategory(cat.id);
    const el = document.getElementById("predictor");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="categories" className="hero-wrapper">
      <div className="hero-header">
        <div className="hero-pill">
          <Sparkles size={15} />
          <span>2026 U.S. Family-Sponsored Immigration Guide</span>
        </div>
        <h1 className="hero-title">
          Navigate Your <span>U.S. Family Visa</span> Timeline With Clarity
        </h1>
        <p className="hero-subtitle">
          Explore every Immediate Relative &amp; Family Preference category in
          3D, check real-time 2026 wait estimates, and follow your exact
          step-by-step roadmap from Form I-130 to green card.
        </p>
      </div>

      <div
        ref={stageRef}
        className="ring-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          isDraggingRef.current = false;
          isHoveredRef.current = false;
        }}
        onPointerEnter={() => {
          isHoveredRef.current = true;
        }}
      >
        <div className="ring-floor-glow" />
        <div ref={spinnerRef} className="ring-spinner">
          {VISA_CATEGORIES.map((cat, idx) => {
            const isCenter = idx === activeIndex;
            return (
              <article
                key={cat.id}
                ref={(el) => (cardRefs.current[idx] = el)}
                className={`visa-3d-card ${isCenter ? "is-center" : ""}`}
                onClick={() => {
                  if (dragDistanceRef.current < 6) {
                    focusCard(idx);
                  }
                }}
              >
                <div>
                  <div className="card-top-row">
                    <span className="card-code-badge">{cat.code}</span>
                    <span
                      className="card-cap-pill"
                      style={{
                        color: cat.tagColor,
                        backgroundColor: cat.tagBg,
                      }}
                    >
                      {cat.capStatus}
                    </span>
                  </div>

                  <h3 className="card-title">{cat.title}</h3>
                  <p className="card-sponsor">
                    <Users size={14} />
                    <span>{cat.sponsor}</span>
                  </p>
                  <p className="card-summary">{cat.summary}</p>
                </div>

                <div className="card-footer-box">
                  <div>
                    <div className="card-wait-label">2026 Est. Wait</div>
                    <div className="card-wait-value">
                      <Clock size={14} color="#1d4ed8" />
                      <span>{cat.approx2026}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="card-action-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleInspectCategory(cat);
                    }}
                  >
                    <span>Predict</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="ring-controls">
        <div className="ring-nav-bar">
          <button
            type="button"
            className="ring-arrow-btn"
            aria-label="Previous Visa Category"
            onClick={() => handleStep(-1)}
          >
            <ChevronLeft size={18} />
          </button>

          <div className="ring-pills">
            {VISA_CATEGORIES.map((cat, idx) => (
              <button
                key={cat.id}
                type="button"
                className={`ring-pill-btn ${idx === activeIndex ? "active" : ""}`}
                onClick={() => focusCard(idx)}
              >
                {cat.code}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="ring-arrow-btn"
            aria-label="Next Visa Category"
            onClick={() => handleStep(1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <span className="ring-hint">
          <MoveHorizontal size={15} />
          <span>Drag or scroll over the 3D ring to rotate categories</span>
        </span>
      </div>
    </section>
  );
}
