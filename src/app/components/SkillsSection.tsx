"use client";

import { Reveal } from "./Reveal";

const skillCategories = [
  {
    title: "Programming",
    skills: ["Python", "C++", "Java", "C# (WinForms)", "MATLAB"],
  },
  {
    title: "Frameworks & data",
    skills: [".NET Framework", "SQL (Oracle)", "Microsoft Office Suite"],
  },
  {
    title: "Engineering foundations",
    skills: [
      "Engineering Graphics and Design",
      "Information Technology",
      "Physical Sciences",
    ],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="page-width">
        <Reveal>
          <h2 className="section-title" id="skills-title">
            Tools I think with.
          </h2>
          <p className="section-intro">
            Technologies and foundations used across my studies and projects.
          </p>
        </Reveal>
        <div className="skills__grid">
          {skillCategories.map((category, index) => (
            <Reveal
              className="skills__group"
              key={category.title}
              delay={index * 0.06}
            >
              <h3>{category.title}</h3>
              <ul>
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
