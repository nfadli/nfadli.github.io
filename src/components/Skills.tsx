import { useState } from 'react'
import { profile, type SkillCategory } from '../data/profile'
import './Skills.css'

const categories: SkillCategory[] = ['All', 'AI', 'Frontend', 'Backend', 'Tooling']

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All')

  const visibleSkills =
    activeCategory === 'All'
      ? profile.skills
      : profile.skills.filter((skill) => skill.category === activeCategory)

  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="skills-top">
          <div className="section-header skills-header">
            <span className="section-kicker">01 · Capabilities</span>
            <h2 id="skills-heading" className="section-title">
              Skills &amp; AI Focus
            </h2>
            <p className="section-subtitle">
              A practical stack spanning modern web engineering and applied artificial intelligence.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter skills by category">
            {categories.map((category) => {
              const isActive = category === activeCategory
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={isActive ? 'filter-chip active' : 'filter-chip'}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <ul className="skills-grid">
          {visibleSkills.map((skill) => {
            const isAi = skill.category === 'AI'
            return (
              <li key={skill.name} className={isAi ? 'skill-card skill-card-ai' : 'skill-card'}>
                <div className="skill-card-head">
                  <span className={isAi ? 'skill-tag skill-tag-ai' : 'skill-tag'}>
                    {skill.category}
                  </span>
                  <span className="skill-level">{skill.level}</span>
                </div>
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-detail">{skill.detail}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
