import React from "react";
import { Terminal, Play, ExternalLink, Star } from "lucide-react";
import { GithubIcon } from "./icons";
import { projects } from "../data";
import "./ProjectCard.css";

export default function ProjectCard({ onLaunchSandbox }) {
  return (
    <section className="projects-grid-section" id="projects">
      <div className="container">
        <div className="section-title">
          <h2>Projects</h2>
          <p>
            Browse my repositories. Each project is deployed live and open-sourced on GitHub. Click to view a live preview in the showcase slider above.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((proj) => (
            <div key={proj.id} className="project-grid-card glass-panel">
              <div className="card-top">
                <div className="tech-tags">
                  {proj.tech.slice(0, 3).map((t, idx) => (
                    <span key={idx} className="card-tech-tag">{t}</span>
                  ))}
                </div>
                <div className="card-stars">
                  <Star size={12} fill="#eab308" className="star-icon" />
                  <span>{proj.stats.stars}</span>
                </div>
              </div>

              <h3 className="card-title">{proj.title}</h3>
              <p className="card-desc">{proj.description}</p>

              <div className="card-languages-meter">
                {proj.languages.map((lang, idx) => (
                  <div
                    key={idx}
                    className="lang-segment"
                    style={{
                      width: `${lang.percent}%`,
                      backgroundColor: lang.color
                    }}
                    title={`${lang.name}: ${lang.percent}%`}
                  ></div>
                ))}
              </div>

              <div className="card-actions">
                <button 
                  className="btn btn-primary btn-card-launch"
                  onClick={() => onLaunchSandbox(proj.id)}
                >
                  <Play size={12} fill="currentColor" /> Show Live Preview
                </button>
                <div className="card-links">
                  <a 
                    href={proj.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    title="Source Code"
                    className="link-btn"
                  >
                    <GithubIcon size={16} />
                  </a>
                  <a 
                    href={proj.vercelUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    title="Live Deploy"
                    className="link-btn"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
