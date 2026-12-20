import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiArrowDown } from 'react-icons/fi'
import { categories, projectsData, filterProjects, ARCHIVE_PAGE_SIZE } from '../data/projects'
import ProjectGrid from './ProjectGrid'

export default function ProjectArchive() {
  const [filter, setFilter] = useState('All')
  const [limit, setLimit] = useState(ARCHIVE_PAGE_SIZE)
  const grid = useRef(null)
  const previous = useRef(new Map())
  const filtered = useMemo(() => filterProjects(projectsData, filter), [filter])
  const visible = filtered.slice(0, limit)

  function capturePositions() {
    previous.current = new Map([...grid.current.children].map(element => [
      element.dataset.gridSlug, element.getBoundingClientRect(),
    ]))
    for (const element of grid.current.children) {
      for (const animation of element.getAnimations()) {
        if (animation.id === 'project-layout') animation.cancel()
      }
    }
  }

  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      previous.current.clear()
      return
    }
    for (const element of grid.current.children) {
      const old = previous.current.get(element.dataset.gridSlug)
      if (!old) continue
      const next = element.getBoundingClientRect()
      const x = old.left - next.left
      const y = old.top - next.top
      if (Math.abs(x) + Math.abs(y) < 1) continue
      const animation = element.animate(
        [{ transform: `translate(${x}px, ${y}px)` }, { transform: 'translate(0, 0)' }],
        { duration: 420, easing: 'cubic-bezier(.22, 1, .36, 1)' },
      )
      animation.id = 'project-layout'
    }
    previous.current.clear()
  }, [filter, limit])

  function changeCategory(category) {
    if (category === filter) return
    capturePositions()
    setFilter(category)
    setLimit(ARCHIVE_PAGE_SIZE)
  }

  return <section className="wrap project-archive">
    <Link to="/#projects" className="link"><FiArrowLeft /> Selected Work</Link>
    <h1>All Projects<span>.</span></h1>
    <p className="lead">Explore my software engineering projects, from full-stack applications to AI and cloud automation.</p>
    <div className="archive-toolbar">
      <div className="archive-filters" role="group" aria-label="Filter projects by category">
        {['All', ...categories].map(category =>
          <button key={category} type="button" className="filter-button" aria-pressed={filter === category}
            onClick={() => changeCategory(category)}>{category}</button>
        )}
      </div>
      <p className="archive-count" role="status">{filtered.length === projectsData.length
        ? `${projectsData.length} projects`
        : `${filtered.length} of ${projectsData.length} projects`}</p>
    </div>
    <ProjectGrid projects={visible} gridRef={grid} />
    {visible.length === 0 && <div className="archive-empty"><p>No projects in this category yet.</p>
      <button className="button" onClick={() => changeCategory('All')}>View all projects</button></div>}
    {visible.length > 0 && <div className="archive-pagination">
      <p>Showing {visible.length} of {filtered.length} projects</p>
      {limit < filtered.length && <button className="button primary" onClick={() => {
        capturePositions()
        setLimit(count => count + ARCHIVE_PAGE_SIZE)
      }}>Load More <FiArrowDown className="down" /></button>}
    </div>}
  </section>
}
