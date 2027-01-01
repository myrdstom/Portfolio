const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

// Dates in the data files are "YYYY-MM"; an `end` of null means "still there".
const parseMonth = (date) => {
  const [year, month] = date.split("-").map(Number)
  return { year, month: month - 1 }
}

const toMonthIndex = (date) => {
  const { year, month } = parseMonth(date)
  return year * 12 + month
}

const formatMonth = (date) => {
  const { year, month } = parseMonth(date)
  return `${MONTHS[month]} ${year}`
}

export const formatPeriod = ({ start, end }) =>
  `${formatMonth(start)} to ${end ? formatMonth(end) : "present"}`

export const getTimeline = (jobs, today = new Date()) => {
  const firstYear = Math.min(...jobs.map(({ start }) => parseMonth(start).year))
  const lastYear = today.getFullYear()
  const start = firstYear * 12
  const end = lastYear * 12 + today.getMonth() + 1
  const total = end - start

  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => ({
    year: firstYear + i,
    left: ((i * 12) / total) * 100,
  }))

  return { start, end, total, years }
}

// Position of a job on the timeline, as percentages of its width.
export const getSpan = (job, { start, end, total }) => {
  const jobStart = toMonthIndex(job.start)
  const jobEnd = job.end ? toMonthIndex(job.end) + 1 : end

  return {
    left: ((jobStart - start) / total) * 100,
    width: ((jobEnd - jobStart) / total) * 100,
  }
}
