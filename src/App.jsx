import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProjectSlider from "./components/ProjectSlider";
import ProjectCard from "./components/ProjectCard";
import SkillsDashboard from "./components/SkillsDashboard";
import Timeline from "./components/Timeline";
import { Terminal as TermIcon } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./components/icons";
import { developerInfo } from "./data";
import "./App.css";

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState("zyro");

  useEffect(() => {
    // Ensure the page starts completely at the top when loaded
    window.scrollTo(0, 0);
  }, []);

  const handleLaunchShowcase = (projectId) => {
    setActiveProjectId(projectId);
    // Smooth scroll to project showcase slider section
    const element = document.getElementById("showcase");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="portfolio-app">
      {/* Navigation Header */}
      <Header />

      {/* Main Content Layout */}
      <main>
        {/* Compact Elegant Typographical Intro Section */}
        <Hero />

        {/* Live Project Showcase Slider Section */}
        <ProjectSlider 
          activeProjectId={activeProjectId} 
          setActiveProjectId={setActiveProjectId} 
        />

        {/* Project Archive Grid Showcase */}
        <ProjectCard onLaunchSandbox={handleLaunchShowcase} />

        {/* Skills Metrics Visualizer */}
        <SkillsDashboard />

        {/* Career Journey Chronology */}
        <Timeline />
      </main>

      {/* Modern Minimalist Footer */}
      <footer className="footer-glass">
        <div className="container footer-container">
          <div className="footer-identity">
            <a href="#" className="footer-logo">
              <TermIcon size={18} className="logo-icon" />
              <span>Harsimran<span className="logo-dot">.</span></span>
            </a>
            <p>© {new Date().getFullYear()} {developerInfo.name}. All rights reserved.</p>
          </div>
          
          <div className="footer-social-links">
            <a href={developerInfo.github} target="_blank" rel="noopener noreferrer" title="GitHub profile">
              <GithubIcon size={18} />
            </a>
            <a href={developerInfo.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn profile">
              <LinkedinIcon size={18} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
