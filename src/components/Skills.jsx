import { useEffect, useRef, useState } from 'react'
import '../styles/Skills.css'

const skills = [
  { name: 'React', level: 90, category: 'Frontend' },
  { name: 'JavaScript', level: 88, category: 'Frontend' },
  { name: 'TypeScript', level: 80, category: 'Frontend' },
  { name: 'HTML / CSS', level: 95, category: 'Frontend' },
  { name: 'Node.js', level: 82, category: 'Backend' },
  { name: 'Express.js', level: 78, category: 'Backend' },
  { name: 'MongoDB', level: 75, category: 'Backend' },
  { name: 'PostgreSQL', level: 70, category: 'Backend' },
  { name: 'Git & GitHub', level: 88, category: 'Tools' },
  { name: 'REST APIs', level: 85, category: 'Tools' },
]

const categories = ['All', 'Frontend', 'Backend', 'Tools']

const SkillBar = ({ skill, animate }) => (
  <div className="skill-item">
    <div className="skill-header">
      <span className="skill-name">{skill.name}</span>
      <span className="skill-percent">{skill.level}%</span>
    </div>
    <div className="skill-bar">
      <div
        className="skill-fill"
        style={{ width: animate ? `${skill.level}%` : '0%' }}
      ></div>
    </div>
  </div>
)

const Skills = () => {
  const [active, setActive] = useState('All')
  const [animate, setAnimate] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const filtered = active === 'All' ? skills : skills.filter(s => s.category === active)

  return (
    <section id="skills" className="skills section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">My <span>Skills</span></h2>
        <p className="section-subtitle">Technologies I work with</p>
        <div className="skill-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="skills-grid">
          {filtered.map(skill => (
            <SkillBar key={skill.name} skill={skill} animate={animate} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
