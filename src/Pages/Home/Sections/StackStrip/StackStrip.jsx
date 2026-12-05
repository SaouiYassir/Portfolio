// StackStrip.jsx
import './StackStrip.css'

const STACK = [
  { name: "React", icon: "bi-code-square" },
  { name: "React Router", icon: "bi-signpost-split" },
  { name: "Vite", icon: "bi-lightning-charge" },
  { name: "CSS3", icon: "bi-filetype-css" },
  { name: "WordPress", icon: "bi-wordpress" },
  { name: "JavaScript", icon: "bi-filetype-js" },
  { name: "TypeScript", icon: "bi-filetype-tsx" },
  { name: "Node.js / Express", icon: "bi-server" },
  { name: "PHP / Laravel", icon: "bi-filetype-php" },
  { name: "SQL / MySQL", icon: "bi-database" },
  { name: "Git / GitHub", icon: "bi-github" },
  { name: "Docker", icon: "bi-box-seam" },
];

function StackStrip() {
  return (
    <section className="stack-strip">
      <p className="stack-label">Tools I build with</p>
      <div className="stack-row">
        {STACK.map(item => (
          <div className="stack-pill" key={item.name}>
            <i className={`bi ${item.icon}`}></i>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default StackStrip