import { formatPeriod, getTimeline, getSpan } from "./timeline"

const today = new Date(2026, 5, 15)
const jobs = [
  { start: "2022-10", end: null },
  { start: "2020-01", end: "2020-12" },
]

test("formats finished and current periods", () => {
  expect(formatPeriod(jobs[1])).toBe("Jan 2020 to Dec 2020")
  expect(formatPeriod(jobs[0])).toBe("Oct 2022 to present")
})

test("timeline runs from the first job's year to the current month", () => {
  const timeline = getTimeline(jobs, today)

  expect(timeline.years[0]).toEqual({ year: 2020, left: 0 })
  expect(timeline.years.map(({ year }) => year)).toEqual([
    2020, 2021, 2022, 2023, 2024, 2025, 2026,
  ])
})

test("a finished job covers its share of the timeline, last month included", () => {
  const timeline = getTimeline(jobs, today)
  const span = getSpan(jobs[1], timeline)

  expect(span.left).toBe(0)
  expect(span.width).toBeCloseTo((12 / 78) * 100)
})

test("a current job reaches the end of the timeline", () => {
  const timeline = getTimeline(jobs, today)
  const { left, width } = getSpan(jobs[0], timeline)

  expect(left + width).toBeCloseTo(100)
})
