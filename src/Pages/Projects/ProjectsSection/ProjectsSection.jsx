import ProjectGrid from '../../../Components/ProjectGrid/ProjectGrid'
import { PROJECTS } from '../../../Data/Projects'
import './ProjectsSection.css'

const data = [
  {label: "academic", num: 4},
  {label: "personal", num: 2},
  {label: "freelance", num: 0}
];

function ProjectsSection() {
  return (
    <section className="projects-page">
      <div className="section-head">
        <p className="section-eyebrow">Selected work</p>
        <h1>Projects that shipped, not just prototypes</h1>
        <p className="projects-stat">{data[0].num} {data[0].label} · {data[1].num} {data[1].label} · {data[2].num} {data[2].label}</p>
      </div>

      <ProjectGrid projects={PROJECTS} />
    </section>
  )
}

export default ProjectsSection