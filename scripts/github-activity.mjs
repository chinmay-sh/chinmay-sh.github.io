// Refreshes src/github-activity.json (daily GitHub contribution counts, last 365 days).
// Runs before every build; if the fetch fails, the committed snapshot is kept so the build never breaks.
import { writeFile } from 'node:fs/promises'

const USER = 'chinmay-sh'
const OUT = new URL('../src/github-activity.json', import.meta.url)

try {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`, { signal: AbortSignal.timeout(15000) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const { contributions } = await res.json()
  // Third-party response: keep only well-formed days.
  const days = (Array.isArray(contributions) ? contributions : [])
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d?.date))
    .map((d) => ({ date: d.date, count: Math.max(0, Math.floor(Number(d.count)) || 0) }))
  if (days.length < 360) throw new Error(`only ${days.length} days`)
  await writeFile(OUT, JSON.stringify(days) + '\n')
  console.log(`github-activity: ${days.length} days, ${days.reduce((s, d) => s + d.count, 0)} contributions`)
} catch (e) {
  console.warn(`github-activity: kept existing snapshot (${e.message})`)
}
