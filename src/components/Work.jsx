import { useMemo, useState } from 'react'
import { currentRole, projects, earlier, story } from '../data'
import { Container, External, H2, Label } from './ui'

function CurrentRole() {
  return (
    <section id="work" className="py-[clamp(56px,8vw,112px)]">
      <Container>
        <Label>Current role</Label>
        <H2 className="mb-9">{currentRole.company}</H2>
        <div className="grid gap-[clamp(24px,4vw,56px)] rounded-[28px] bg-ink p-[clamp(28px,4vw,56px)] text-white min-[861px]:grid-cols-[1fr_1.3fr] dark:bg-white dark:text-ink">
          <div>
            <p className="mb-2 text-sm font-semibold opacity-70">{currentRole.meta}</p>
            <h3 className="mb-3.5 text-balance text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.05] tracking-tight">
              {currentRole.title}
            </h3>
            <p className="text-lg opacity-75">{currentRole.text}</p>
          </div>
          <div className="grid gap-3.5 min-[521px]:grid-cols-2">
            {currentRole.apps.map((a) => (
              <div key={a.name} className="rounded-[18px] border border-white/20 p-5 dark:border-ink/15">
                <b className="mb-1.5 block text-[17px]">{a.name}</b>
                <p className="text-[15px] opacity-75">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

function ProjectCard({ p }) {
  const live = p.status === 'live'
  return (
    <article className="flex flex-col gap-3.5 rounded-3xl border border-zinc-200 bg-white p-[26px] transition hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_16px_40px_-20px_rgba(10,20,40,.3)] dark:border-zinc-800 dark:bg-night-card">
      <div className="flex items-center justify-between gap-2.5 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
        <span>{p.category}</span>
        <span
          className={`whitespace-nowrap rounded-full border px-3 py-0.5 ${
            live ? 'border-green-600/40 text-green-600' : 'border-amber-700/40 text-amber-700 dark:text-amber-500'
          }`}
        >
          {live ? 'Live' : 'Pre-launch'}
        </span>
      </div>
      <h3 className="text-[21px] font-extrabold tracking-tight">
        <External href={p.apps[0].url} className="hover:text-accent dark:hover:text-accent-dark">
          {p.name}
        </External>
      </h3>
      <p className="text-[15.5px] text-zinc-500 dark:text-zinc-400">{p.description}</p>
      <p className="text-sm font-semibold">{p.role}</p>
      <div className="flex flex-wrap gap-1.5 text-[13px] font-semibold">
        {p.stack.map((s) => (
          <span key={s} className="rounded-lg bg-zinc-100 px-2.5 py-0.5 text-zinc-500 dark:bg-night-2 dark:text-zinc-400">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-auto flex flex-wrap gap-2 pt-1.5">
        {p.apps.map((a) => (
          <External
            key={a.url}
            href={a.url}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-zinc-100 px-3.5 text-sm font-bold transition hover:bg-accent hover:text-white dark:bg-night-2 dark:hover:bg-accent-dark dark:hover:text-ink"
          >
            {a.label} <span aria-hidden>↗</span>
          </External>
        ))}
      </div>
    </article>
  )
}

function Projects() {
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [])
  const [active, setActive] = useState('All')
  const shown = projects.filter((p) => active === 'All' || p.category === active)

  return (
    <section id="products" className="bg-zinc-50 py-[clamp(56px,8vw,112px)] dark:bg-night-2">
      <Container>
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <Label>Selected products</Label>
            <H2>Shipped for clients and teams</H2>
            <p className="mt-3.5 max-w-[62ch] text-lg text-zinc-500 dark:text-zinc-400">
              Every button opens the live app. Most of these I built end to end, often as the only engineer.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={active === c}
                onClick={() => setActive(c)}
                className={`min-h-11 cursor-pointer rounded-full border-[1.5px] px-[18px] text-[15px] font-semibold ${
                  active === c
                    ? 'border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-ink'
                    : 'border-zinc-200 bg-white dark:border-zinc-700 dark:bg-night-card'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,360px),1fr))] gap-5">
          {shown.map((p) => (
            <ProjectCard key={p.name} p={p} />
          ))}
        </div>

        <h3 className="mt-16 text-[28px] font-extrabold tracking-tight">Earlier work and side builds</h3>
        <div className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(min(100%,260px),1fr))] gap-3">
          {earlier.map((e) =>
            e.url ? (
              <External
                key={e.name}
                href={e.url}
                className="block rounded-2xl border border-zinc-200 bg-white px-[18px] py-4 hover:border-accent dark:border-zinc-800 dark:bg-night-card"
              >
                <b className="block">{e.name} ↗</b>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">{e.note}</span>
              </External>
            ) : (
              <div key={e.name} className="rounded-2xl border border-zinc-200 bg-white px-[18px] py-4 dark:border-zinc-800 dark:bg-night-card">
                <b className="block">{e.name}</b>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">{e.note}</span>
              </div>
            )
          )}
        </div>
        <p className="mt-9 max-w-[70ch] border-l-[3px] border-accent py-1 pl-5 text-lg dark:border-accent-dark">{story}</p>
      </Container>
    </section>
  )
}

export default function Work() {
  return (
    <>
      <CurrentRole />
      <Projects />
    </>
  )
}
