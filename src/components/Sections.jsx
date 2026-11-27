import { useState } from 'react'
import { experience, skills, about, certificates, profile } from '../data'
import { Button, Container, External, H2, Label, useClock } from './ui'

export function Experience() {
  return (
    <section id="experience" className="py-[clamp(56px,8vw,112px)]">
      <Container>
        <Label>Experience</Label>
        <H2 className="mb-9">Seven years, eight teams</H2>
        <ol className="border-t border-zinc-200 dark:border-zinc-800">
          {experience.map((j) => (
            <li
              key={j.when + j.company}
              className="grid gap-1.5 border-b border-zinc-200 py-[26px] min-[641px]:grid-cols-[200px_1fr] min-[641px]:gap-6 dark:border-zinc-800"
            >
              <span className="whitespace-nowrap text-[15px] font-semibold text-zinc-500 dark:text-zinc-400">{j.when}</span>
              <div>
                <h3 className="text-[21px] font-extrabold tracking-tight">
                  {j.title} <span className="font-semibold text-zinc-500 dark:text-zinc-400">· {j.company}</span>
                </h3>
                <p className="mt-2 max-w-[72ch] text-zinc-500 dark:text-zinc-400">{j.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="bg-zinc-50 py-[clamp(56px,8vw,112px)] dark:bg-night-2">
      <Container className="grid gap-[clamp(28px,5vw,72px)] min-[861px]:grid-cols-2">
        <div>
          <Label>Toolkit</Label>
          <H2>What I work with</H2>
          <div className="mt-7 grid gap-[18px]">
            {skills.map((s) => (
              <div key={s.group} className="grid grid-cols-[120px_1fr] gap-4 border-b border-zinc-200 pb-[18px] dark:border-zinc-800">
                <b className="text-[15px]">{s.group}</b>
                <span className="text-zinc-500 dark:text-zinc-400">{s.items}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <Label>About</Label>
          <H2 className="mb-6">Quiet, focused, thorough</H2>
          {about.map((para, i) => (
            <p key={i} className="mb-4 text-lg">
              {para}
            </p>
          ))}
          {certificates.map((c) => (
            <External
              key={c.url}
              href={c.url}
              className="mt-6 flex items-center justify-between gap-4 rounded-[18px] border border-zinc-200 bg-white px-[22px] py-5 hover:border-accent dark:border-zinc-800 dark:bg-night-card"
            >
              <div>
                <b>{c.name}</b>
                <small className="block text-zinc-500 dark:text-zinc-400">{c.issuer}</small>
              </div>
              <span>View ↗</span>
            </External>
          ))}
        </div>
      </Container>
    </section>
  )
}

export function Contact() {
  const time = useClock(profile.timezone)
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (e) {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="bg-ink py-[clamp(56px,8vw,112px)] text-white dark:bg-white dark:text-ink">
      <Container>
        <p className="mb-3.5 text-sm font-semibold opacity-70">Contact</p>
        <h2 className="text-balance text-[clamp(40px,6.4vw,84px)] font-extrabold leading-[1.02] tracking-[-0.035em]">
          Let's build something people rely on.
        </h2>
        <p className="mb-9 mt-5 max-w-[62ch] text-lg opacity-75">
          I'm open to senior full-stack and frontend roles with international teams, either remote or with relocation. The best way to reach me is email.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={copy}
            className="inline-flex min-h-12 cursor-pointer items-center rounded-full border-[1.5px] border-white bg-white px-[22px] font-bold text-ink transition hover:-translate-y-0.5 dark:border-ink dark:bg-ink dark:text-white"
          >
            {copied ? 'Email copied ✓' : `${profile.email} — copy`}
          </button>
          <Button variant="outline" href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="!border-white !text-white dark:!border-ink dark:!text-ink">
            LinkedIn ↗
          </Button>
          <Button variant="outline" href={profile.github} target="_blank" rel="noopener noreferrer" className="!border-white !text-white dark:!border-ink dark:!text-ink">
            GitHub ↗
          </Button>
        </div>
        <div className="mt-14 grid gap-5 border-t border-white/20 pt-7 min-[701px]:grid-cols-3 dark:border-ink/15">
          <div>
            <small className="block text-sm opacity-60">Email</small>
            <a href={`mailto:${profile.email}`} className="text-lg font-bold">
              {profile.email}
            </a>
          </div>
          <div>
            <small className="block text-sm opacity-60">Phone / WhatsApp</small>
            <b className="text-lg">{profile.phone}</b>
          </div>
          <div>
            <small className="block text-sm opacity-60">Local time in Lagos</small>
            <b className="text-lg">{time} WAT</b>
          </div>
        </div>
      </Container>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-7 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
      <Container className="flex flex-wrap justify-between gap-3">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{profile.location} · Built with React, Vite and Tailwind CSS</span>
      </Container>
    </footer>
  )
}
