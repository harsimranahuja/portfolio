import React from "react";
import { Briefcase, Calendar } from "lucide-react";
import { timeline } from "../data";
import "./Timeline.css";

export default function Timeline() {
  return (
    <section className="timeline-section" id="experience">
      <div className="container">
        <div className="section-title">
          <h2>Experience</h2>
          <p>
            A brief timeline of my education and professional background.
          </p>
        </div>

        <div className="timeline-container">
          {timeline.map((item, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-badge glass-panel">
                <Briefcase size={16} className="badge-icon" />
              </div>
              
              <div className="timeline-card glass-panel">
                <div className="timeline-header">
                  <span className="timeline-year">
                    <Calendar size={12} />
                    {item.year}
                  </span>
                  <h3 className="timeline-role">{item.role}</h3>
                  <span className="timeline-company">{item.company}</span>
                </div>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
