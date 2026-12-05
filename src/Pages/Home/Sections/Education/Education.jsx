// Education.jsx
import './Education.css'

const CURSUS = [
  {
    year: "2026 — Present", // ou "2026 — 2027" selon ta préférence
    title: "Bachelor of Excellence in Software Engineering — Third Year",
    place: "Faculty of Sciences, Agadir (FSA)",
    desc: "Specializing in software architecture, full-stack development, distributed systems, and agile project management.",
  },
  {
    year: "2025 — 2026",
    title: "DEUG in Computer Science — Second Year",
    place: "Faculty of Sciences Semlalia, Marrakech (FSSM)",
    desc: "Completed core coursework in algorithms, data structures, operating systems, databases, and object-oriented programming.",
  },
  {
    year: "2024 — 2025",
    title:
      "First Year University — MIP (Mathematics, Computer Science, Physics)",
    place: "Faculty of Sciences Semlalia, Marrakech (FSSM)",
    desc: "Built strong analytical foundations in calculus, linear algebra, physics, and introductory programming.",
  },
  {
    year: "2023 — 2024",
    title: "High School Diploma (Baccalauréat)",
    place: "Wahat Ezzaitoune 2",
    desc: "Developed a strong foundation in mathematics, physics, logical reasoning, and problem-solving.",
  },
];

function Education() {
  return (
    <section className="education">
      <div className="section-head">
        <p className="section-eyebrow">Education</p>
        <h2>Grounded in fundamentals, built through practice</h2>
      </div>

      <div className="education-timeline">
        {CURSUS.map(entry => (
          <div className="education-entry" key={entry.title}>
            <span className="education-year">{entry.year}</span>
            <div className="education-body">
              <h3>{entry.title}</h3>
              <p className="education-place">{entry.place}</p>
              <p>{entry.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Education