import { EXPERIENCE, type Job } from "@/app/content"
import { TechList } from "./project"
import Settle from "./settle"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/** "Feb 2026" to months since January of `from`. A bare year has no month. */
function month(text: string, from: number) {
  const [, m, y] = text.trim().match(/^(?:(\w{3}) )?(\d{4})$/) ?? []
  if (!y) return null
  return { at: (Number(y) - from) * 12 + (m ? MONTHS.indexOf(m) : 0), exact: Boolean(m) }
}

const years = EXPERIENCE.flatMap((j) => j.period.match(/\d{4}/g) ?? []).map(Number)
const FIRST = Math.min(...years)
const LAST = Math.max(...years)
const YEARS = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i)
const SPAN = YEARS.length * 12

function span(job: Job) {
  const [a, b] = job.period.split(/\s+[—–-]\s+/)
  const start = month(a, FIRST)
  if (!start) return null
  const end = b ? month(b, FIRST) : null
  const to = end ? end.at + 1 : SPAN
  return { left: (start.at / SPAN) * 100, width: ((to - start.at) / SPAN) * 100, open: !end, soft: !start.exact }
}

/** Jobs listed under a shared time axis: each bar covers the months that job lasted */
export default function Experience() {
  return (
    <div>
      <div aria-hidden className="hidden text-[0.9375rem] font-semibold text-soft lg:grid" style={{ gridTemplateColumns: `repeat(${YEARS.length}, 1fr)` }}>
        {YEARS.map((y) => (
          <span key={y} className="border-l border-[#a9aec4] pb-3 pl-2.5 leading-none">
            {y}
          </span>
        ))}
      </div>
      <ol>
        {EXPERIENCE.map((job) => {
          const s = span(job)
          return (
            <li key={`${job.org}-${job.period}`}>
              <div aria-hidden className="relative h-px lg:h-[8px]">
                <span className="absolute inset-x-0 top-1/2 h-px bg-[#b9bdd0]" />
                {s && (
                  <span
                    className="absolute inset-y-0 hidden rounded-full lg:block"
                    style={{
                      left: `${s.left}%`,
                      width: `${s.width}%`,
                      background: job.current ? "#f2a81d" : "#2f56a3",
                      ...(s.soft
                        ? { maskImage: "linear-gradient(90deg, transparent, #000 38%)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 38%)" }
                        : null),
                      ...(s.open ? { borderTopRightRadius: 0, borderBottomRightRadius: 0 } : null),
                    }}
                  />
                )}
              </div>
              <Settle className="grid gap-x-10 gap-y-4 pb-14 pt-6 lg:grid-cols-[1fr_1.7fr_2fr] lg:pb-20 lg:pt-8">
                <div>
                  <p className="font-semibold">{job.period}</p>
                  {job.place && <p className="text-soft">{job.place}</p>}
                </div>
                <div>
                  <h3 className="heading !text-[clamp(1.45rem,1.2rem+0.9vw,2rem)]">{job.role}</h3>
                  <p className="lead mt-1.5 font-medium text-blue">{job.org}</p>
                </div>
                <div className="max-w-[58ch]">
                  <div className="space-y-3">
                    {job.points.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <TechList tech={job.tech} className="mt-5" />
                </div>
              </Settle>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
