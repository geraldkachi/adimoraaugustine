import { profile, stats, clients } from '../data'
import { Button, Container, useClock } from './ui'

export default function Hero() {
  const time = useClock(profile.timezone)

  return (
    <>
      <Container>
        <div className="grid items-center gap-[clamp(28px,5vw,72px)] py-[clamp(40px,6vw,88px)] min-[861px]:grid-cols-[1.25fr_0.9fr]">
          <div>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-white py-1.5 pl-2.5 pr-3.5 text-sm font-semibold dark:border-zinc-800 dark:bg-night-card">
              <span className="size-2.5 rounded-full bg-green-600 shadow-[0_0_0_4px_rgba(22,163,74,.18)]" />
              {profile.status}
            </span>
            <h1 className="my-6 text-balance text-[clamp(42px,6.6vw,86px)] font-extrabold leading-[1.02] tracking-[-0.035em]">
              {profile.headline}
            </h1>
            <p className="mb-8 max-w-[62ch] text-[clamp(17px,1.6vw,20px)] text-zinc-500 dark:text-zinc-400">{profile.intro}</p>
            <div className="flex flex-wrap gap-3">
              <Button href="#work">See my work ↓</Button>
              <Button variant="outline" href={profile.resume} target="_blank" rel="noopener noreferrer">
                Download résumé
              </Button>
            </div>
          </div>

          <figure className="relative m-0 max-[860px]:max-w-[440px]">
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.shortName}`}
              width="560"
              height="680"
              className="block aspect-[4/5] w-full rounded-[28px] object-cover shadow-[0_12px_32px_-18px_rgba(10,20,40,.35)]"
            />
            <figcaption className="absolute inset-x-4 bottom-4 flex justify-between gap-3 rounded-[18px] bg-white p-4 text-sm text-ink shadow-lg dark:bg-night-card dark:text-white">
              <div>
                <b className="block text-base">{profile.name}</b>
                {profile.title}
              </div>
              <div className="text-right">
                <b className="block text-base">{time}</b>
                {profile.timezoneLabel}
              </div>
            </figcaption>
          </figure>
        </div>

        <div className="grid grid-cols-2 border-y border-zinc-200 min-[861px]:grid-cols-4 dark:border-zinc-800">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-6 pr-5 ${i % 2 ? 'border-l border-zinc-200 pl-5 dark:border-zinc-800' : ''} ${
                i > 1 ? 'border-t border-zinc-200 min-[861px]:border-t-0 dark:border-zinc-800' : ''
              } ${i === 2 ? 'min-[861px]:border-l min-[861px]:pl-5' : ''}`}
            >
              <strong className="block text-[clamp(36px,4.5vw,56px)] font-black leading-none tracking-tighter">{s.value}</strong>
              <span className="text-[15px] text-zinc-500 dark:text-zinc-400">{s.label}</span>
            </div>
          ))}
        </div>
      </Container>

      <div className="overflow-hidden border-b border-zinc-200 py-6 dark:border-zinc-800" aria-label="Companies and clients">
        <div className="marquee flex w-max gap-14 text-[22px] font-extrabold text-zinc-400 dark:text-zinc-500">
          {[...clients, ...clients].map((c, i) => (
            <span key={i} className="whitespace-nowrap" aria-hidden={i >= clients.length}>
              {c}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
