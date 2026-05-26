import React, { useState, useEffect, useRef } from "react";
import { 
  ChevronLeft, ChevronRight, RotateCw, Globe, ExternalLink, 
  CheckCircle2, Star, GitFork, Code 
} from "lucide-react";
import { GithubIcon } from "./icons";
import { projects } from "../data";
import "./ProjectSlider.css";

export default function ProjectSlider({ activeProjectId, setActiveProjectId }) {
  // Find current index based on activeProjectId prop
  const currentIndex = projects.findIndex(p => p.id === activeProjectId);
  const activeIndex = currentIndex !== -1 ? currentIndex : 0;
  const activeProject = projects[activeIndex];

  const [isIframeLoaded, setIsIframeLoaded] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  const viewportRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });

  // Listen to the actual container size to calculate scale factors
  useEffect(() => {
    if (!viewportRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setDimensions({
          width: entry.contentRect.width || 800,
          height: entry.contentRect.height || 500
        });
      }
    });

    resizeObserver.observe(viewportRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // When active project changes, reset loading state
  useEffect(() => {
    setIsIframeLoaded(false);
  }, [activeProjectId]);

  const handlePrev = () => {
    const prevIndex = (activeIndex - 1 + projects.length) % projects.length;
    setActiveProjectId(projects[prevIndex].id);
  };

  const handleNext = () => {
    const nextIndex = (activeIndex + 1) % projects.length;
    setActiveProjectId(projects[nextIndex].id);
  };

  const handleRefresh = () => {
    setIframeKey(prev => prev + 1);
    setIsIframeLoaded(false);
  };

  if (!activeProject) return null;

  // Target a standard high-resolution window width (1280px) to display the project's desktop layout
  const targetWidth = 1280;
  const scale = dimensions.width / targetWidth;

  const iframeStyle = {
    width: `${targetWidth}px`,
    height: `${dimensions.height / scale}px`,
    transform: `scale(${scale})`,
    transformOrigin: "top left",
    border: "none",
    position: "absolute",
    top: 0,
    left: 0,
  };

  return (
    <section className="showcase-slider-section" id="showcase">
      <div className="container">
        <div className="section-title text-center">
          <h2>Live Project Showcase</h2>
          <p>
            Slide through my primary applications. Interact with their live deploys directly within the viewport.
          </p>
        </div>

        <div className="slider-wrapper glass-panel">
          {/* Navigation Arrows */}
          <button 
            className="slider-arrow arrow-left" 
            onClick={handlePrev} 
            aria-label="Previous Project"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            className="slider-arrow arrow-right" 
            onClick={handleNext} 
            aria-label="Next Project"
          >
            <ChevronRight size={24} />
          </button>

          {/* Active Project Slide Content */}
          <div className="slide-content fullscreen-mode">
            {/* Top Details Header Row */}
            <div className="slide-header-pane">
              <div className="header-left">
                <div className="slide-tech-tags">
                  {activeProject.tech.map((t, idx) => (
                    <span key={idx} className="slide-tech-badge">{t}</span>
                  ))}
                </div>
                <h3 className="slide-project-title">{activeProject.title}</h3>
                <p className="slide-project-tagline">{activeProject.tagline}</p>
                <p className="slide-project-desc">{activeProject.longDescription || activeProject.description}</p>
                
                {/* Compact inline features list */}
                {activeProject.features && activeProject.features.length > 0 && (
                  <div className="slide-features-section">
                    <ul className="slide-features-list-inline">
                      {activeProject.features.slice(0, 3).map((feat, idx) => (
                        <li key={idx}>
                          <CheckCircle2 size={12} className="feature-icon" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="header-right">
                {/* Metrics Grid */}
                <div className="slide-metrics-grid">
                  <div className="metric-card">
                    <Star size={14} className="metric-icon star" />
                    <div className="metric-val">{activeProject.stats.stars}</div>
                    <div className="metric-lbl">Stars</div>
                  </div>
                  <div className="metric-card">
                    <GitFork size={14} className="metric-icon fork" />
                    <div className="metric-val">{activeProject.stats.forks}</div>
                    <div className="metric-lbl">Forks</div>
                  </div>
                  <div className="metric-card">
                    <Code size={14} className="metric-icon code" />
                    <div className="metric-val">{activeProject.stats.linesOfCode}</div>
                    <div className="metric-lbl">Lines</div>
                  </div>
                </div>

                <div className="slide-actions">
                  <a 
                    href={activeProject.vercelUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-primary"
                  >
                    <ExternalLink size={16} /> Open Live Site
                  </a>
                  <a 
                    href={activeProject.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-secondary"
                  >
                    <GithubIcon size={16} /> View Code
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Preview Frame Row */}
            <div className="slide-preview-pane-full">
              <div className="browser-frame">
                {/* Browser Title Bar */}
                <div className="browser-bar">
                  <div className="browser-window-dots">
                    <span className="dot red"></span>
                    <span className="dot yellow"></span>
                    <span className="dot green"></span>
                  </div>
                  <div className="browser-address-bar">
                    <Globe size={12} className="globe-icon" />
                    <span className="address-text">{activeProject.vercelUrl}</span>
                  </div>
                  <button 
                    className="browser-refresh-btn" 
                    onClick={handleRefresh} 
                    title="Reload site"
                  >
                    <RotateCw size={12} />
                  </button>
                </div>

                {/* Browser Body / Iframe */}
                <div className="browser-viewport" ref={viewportRef}>
                  {!isIframeLoaded && (
                    <div className="iframe-loader">
                      <span className="spinner"></span>
                      <p>Loading live application preview...</p>
                    </div>
                  )}
                  <iframe
                    key={`${activeProject.id}-${iframeKey}`}
                    src={activeProject.vercelUrl}
                    title={`Live demo of ${activeProject.title}`}
                    className="preview-iframe"
                    onLoad={() => setIsIframeLoaded(true)}
                    style={iframeStyle}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="slider-dots">
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                className={`dot-btn ${activeIndex === idx ? "active" : ""}`}
                onClick={() => setActiveProjectId(proj.id)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
