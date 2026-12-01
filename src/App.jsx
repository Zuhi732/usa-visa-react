import { Globe } from "lucide-react";
import { useState } from "react";
import Hero3DCarousel from "./components/Hero3DCarousel";
import VisaRoadmap from "./components/VisaRoadmap";
import WaitTimePredictor from "./components/WaitTimePredictor";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("IR1");

  return (
    <div className="app-wrapper">
      {/* Top Glass Navbar */}
      <header className="navbar">
        <div className="nav-inner">
          <a href="#" className="brand">
            <span className="brand-icon">
              <Globe size={20} />
            </span>
            <span>
              VisaPath<span style={{ color: "var(--primary)" }}>USA</span>
            </span>
          </a>

          <nav className="nav-links">
            <a href="#categories">3D Categories</a>
            <a href="#predictor">Wait Predictor</a>
            <a href="#portals">Official Links</a>
            <a href="#roadmap">Step-by-Step Guide</a>
          </nav>

          <span className="live-badge">
            <span className="live-dot"></span>
            2026 Family Visa Hub
          </span>
        </div>
      </header>

      <main>
        {/* Interactive 3D Circular Ring Carousel */}
        <Hero3DCarousel onSelectCategory={setSelectedCategory} />

        {/* Smart 2026 Wait-Time Predictor & Official Portals */}
        <WaitTimePredictor
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Complete 6-Stage Step-by-Step Visa Roadmap & Footer */}
        <VisaRoadmap />
      </main>
    </div>
  );
}
