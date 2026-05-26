import React, { useState } from "react";
import { skills } from "../data";
import "./SkillsDashboard.css";

export default function SkillsDashboard() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Frontend", "Backend", "Tools", "Design"];

  const filteredSkills = activeCategory === "All"
    ? skills
    : skills.filter(s => s.category === activeCategory);

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="section-title">
          <h2>Skills</h2>
          <p>
            Core technologies and tools I work with regularly, organized by area.
          </p>
        </div>

        {/* Category Filters */}
        <div className="skills-filter">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill, idx) => (
            <div key={idx} className="skill-tag" style={{ "--skill-accent": skill.color }}>
              <span className="skill-dot" style={{ backgroundColor: skill.color }}></span>
              <span className="skill-name">{skill.name}</span>
              <span className="skill-category-label">{skill.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
