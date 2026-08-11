import React from "react";
import FadeinSection from "./FadeinSection";
import translations from "./Translations";
import "./About.css";

function About({ language }) {
  const t = translations[language].about;

  const techStack = [
    "Python",
    "Pandas",
    "SQL",
    "PostgreSQL",
    "Power BI",
    "Data Analysis",
    "ML",
    "React",
  ];

  return (
    <div id="about">
      <FadeinSection>
        <div className="section-header">
          <span className="section-title">
            {t.title}
          </span>
        </div>

        <div className="about-content">
          <div className="about-description">
            <p>{t.description}</p>

            <p>{t.skills}</p>

            <ul className="tech-stack">
              {techStack.map((tech, i) => (
                <FadeinSection
                  key={tech}
                  delay={`${i + 1}00ms`}
                >
                  <li>{tech}</li>
                </FadeinSection>
              ))}
            </ul>
          </div>
        </div>
      </FadeinSection>
    </div>
  );
}

export default About;