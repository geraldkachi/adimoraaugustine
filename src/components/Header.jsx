import { useEffect, useState } from 'react'
import { profile } from '../data'
import { Container } from './ui'

const links = [
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['About', '#about'],
  ['Contact', '#contact'],
]

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('aa-theme', dark ? 'dark' : 'light')
    } catch (e) {
      /* storage blocked: theme just won't be remembered */
    }
  }, [dark])

  return (
    <button
      type="button"
      onClick={() => setDark((d) => !d)}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="grid size-11 cursor-pointer place-items-center rounded-full border-[1.5px] border-zinc-200 bg-white text-ink dark:border-zinc-700 dark:bg-night-card dark:text-white max-[820px]:ml-auto"
    >
      {dark ? (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
        </svg>
      )}
    </button>
  )
}

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/85 backdrop-blur-md dark:border-zinc-800 dark:bg-night/85">
      <Container>
        <nav className="flex h-[68px] items-center gap-[22px]" aria-label="Main">
          <a href="#top" className="text-xl font-black tracking-tighter">
            {profile.logo}
            <span className="text-accent dark:text-accent-dark">.</span>
          </a>
          <div className="ml-auto hidden gap-[22px] text-[15px] font-semibold min-[821px]:flex">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="text-zinc-500 hover:text-ink dark:text-zinc-400 dark:hover:text-white">
                {label}
              </a>
            ))}
          </div>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center rounded-full border-[1.5px] border-ink px-4 text-sm font-bold max-[820px]:hidden dark:border-white"
          >
            Résumé
          </a>
          <ThemeToggle />
        </nav>
      </Container>
    </header>
  )
}
