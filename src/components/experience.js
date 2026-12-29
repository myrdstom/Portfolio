import React, { useState } from "react"
import employers from "../data/employers"
import { formatPeriod, getSpan, getTimeline } from "../utils/timeline"

const timeline = getTimeline(employers)

const RoleBar = ({ job, isSelected, onSelect }) => {
  const { left, width } = getSpan(job, timeline)
  // Bars that run to today have no room after them, so their label goes before.
  const labelStyle = job.end
    ? { left: `${left + width}%` }
    : { right: `${100 - left}%` }

  return (
    <li className={`tone-${job.id}`}>
      <button
        type="button"
        className="career__row"
        aria-pressed={isSelected}
        onClick={onSelect}
      >
        <span
          className="career__bar"
          style={{ left: `${left}%`, width: `${width}%` }}
        />
        <span className="career__label" style={labelStyle}>
          {job.employer}
        </span>
      </button>
    </li>
  )
}

const CareerChart = ({ selectedId, onSelect }) => (
  <div className="career">
    <div className="career__years" aria-hidden="true">
      {timeline.years.map(({ year, left }) => (
        <span key={year} style={{ left: `${left}%` }}>
          {year}
        </span>
      ))}
    </div>
    <ul className="career__rows">
      {employers.map((job) => (
        <RoleBar
          key={job.id}
          job={job}
          isSelected={job.id === selectedId}
          onSelect={() => onSelect(job.id)}
        />
      ))}
    </ul>
  </div>
)

const RoleDetails = ({ job }) => (
  <article
    className={`role tone-${job.id}`}
    data-testid="role-details"
    aria-live="polite"
  >
    <h3>{job.role}</h3>
    <p className="role__employer">{job.employer}</p>
    <p className="role__period">{formatPeriod(job)}</p>
    <ul>
      {job.workDone.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </article>
)

const ExperiencePage = () => {
  const [selectedId, setSelectedId] = useState(employers[0].id)
  const selectedJob = employers.find(({ id }) => id === selectedId)

  return (
    <section className="experience" id="Experience">
      <div className="experience__chart">
        <h2>Where I've worked</h2>
        <p>Choose a company to see what I did there.</p>
        <CareerChart selectedId={selectedId} onSelect={setSelectedId} />
      </div>
      <RoleDetails job={selectedJob} />
    </section>
  )
}

export default ExperiencePage
