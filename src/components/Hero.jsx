import React from "react";
import { Terminal, Play } from "lucide-react";
import { developerInfo } from "../data";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero-section" id="about">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="hero-name">{developerInfo.name}</span>
            <span className="hero-subtitle">{developerInfo.title}</span>
          </h1>

          <p className="hero-description">
            {developerInfo.bio} I specialize in developing elegant frontends, robust backends, and deploying high-performance web applications using modern tooling.
          </p>

          <div className="hero-actions">
            <a href="#showcase" className="btn btn-primary">
              <Play size={16} fill="currentColor" /> Live Project Showcase
            </a>
            <a href="#projects" className="btn btn-secondary">
              <Terminal size={16} /> All Repositories
            </a>
          </div>

          <div className="hero-stats">
            {/* <div className="stat-item">
              <span className="stat-number">4+</span>
              <span className="stat-label">Years Experience</span>
            </div> */}
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Deploys</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">100+</span>
              <span className="stat-label">GitHub Commits</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
