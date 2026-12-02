"use client";

import { Reveal } from "./Reveal";

const education = [
  {
    institution: "North-West University",
    course: "BSc Honours in Computer Science and Information Technology",
    date: "2026",
    note: "Honours year completed",
  },
  {
    institution: "North-West University",
    course: "Bachelor of Science in Information Technology",
    date: "2023–2025",
    note: "",
  },
  {
    institution: "Sol Plaatje Secondary School",
    course:
      "National Senior Certificate · English, Setswana, Mathematics, Engineering Graphics and Design, IT, Physical Sciences",
    date: "2022",
    note: "",
  },
];

export function EducationSection() {
  return (
    <section
      id="education"
      className="section education"
      aria-labelledby="education-title"
    >
      <div className="page-width">
        <Reveal>
          <h2 className="section-title" id="education-title">
            Learning, building, growing.
          </h2>
          <p className="section-intro">
            A path shaped by curiosity, practice, and a growing interest in
            software.
          </p>
        </Reveal>
        <div className="education__list">
          {education.map((item, index) => (
            <Reveal
              className="education__row"
              key={item.institution + item.date}
              delay={index * 0.06}
              variant="fade"
            >
              <p className="education__date">{item.date}</p>
              <div>
                <h3>{item.institution}</h3>
                <p>{item.course}</p>
                {item.note && <p className="education__note">{item.note}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
