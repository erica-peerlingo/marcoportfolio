import Image from 'next/image';
import Link from 'next/link';
import { type CaseStudy, LINKEDIN_URL, RESUME_URL } from '@/data/portfolio';

export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
  return (
    <div className="min-h-screen bg-[#0A0B10] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-fuchsia-600/10 blur-3xl" />
        <div className="absolute top-[35%] left-[10%] h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-[8%] h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0A0B10]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div>
            <div className="text-sm uppercase tracking-[0.25em] text-white/50">Marco Kidwell</div>
            <div className="text-base font-semibold">Case Study</div>
          </div>
          <nav className="flex gap-3 text-sm">
            <Link href="/" className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-white/80 transition hover:bg-white/10">
              Back to Portfolio
            </Link>
            <a href={RESUME_URL} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-white/80 transition hover:bg-white/10">
              Resume
            </a>
            <a href={LINKEDIN_URL} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-white/80 transition hover:bg-white/10">
              LinkedIn
            </a>
          </nav>
        </div>
      </header>

      <main className="relative mx-auto max-w-7xl px-6 pb-24 pt-12 lg:px-8 lg:pt-16">
        <section className={`overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br ${study.color} p-5`}>
          <div className="grid gap-8 rounded-[1.6rem] border border-white/10 bg-black/20 p-5 md:grid-cols-[1fr_0.95fr] md:p-6">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-white/45">{study.eyebrow}</div>
              <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">{study.title}</h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/75">{study.subtitle}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {study.metrics.map((metric) => (
                  <span key={metric} className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs text-white/80">
                    {metric}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative min-h-[280px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/20">
              <Image src={study.heroImage ?? '/case-study-placeholder.svg'} alt={`${study.title} visual`} fill className="object-cover" unoptimized />
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Company', study.company],
            ['Role', study.role],
            ['Markets', study.markets],
            ['Team scope', study.teamScope],
            ['Key value', study.keyValue],
            ['Business goal', study.businessGoal]
          ].map(([label, value]) => (
            <div key={label} className="rounded-[1.4rem] border border-white/10 bg-white/5 p-5 xl:col-span-2">
              <div className="text-xs uppercase tracking-[0.2em] text-white/45">{label}</div>
              <div className="mt-2 text-sm font-medium leading-6 text-white/90">{value}</div>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-4 lg:grid-cols-2">
          {[
            ['Business context', study.context],
            ['Strategic challenge', study.challenge],
            ['What I led', study.leadership],
            ['Why it matters', study.outcome]
          ].map(([title, copy]) => (
            <div key={title} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
              <div className="text-xs uppercase tracking-[0.25em] text-white/45">{title}</div>
              <p className="mt-3 text-sm leading-7 text-white/70">{copy}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 rounded-[1.8rem] border border-white/10 bg-white/5 p-6 md:p-8">
          <div className="text-xs uppercase tracking-[0.25em] text-white/45">Workstreams</div>
          <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {study.workstreams.map((item) => (
              <div key={item} className="rounded-[1.2rem] border border-white/10 bg-black/20 p-4 text-sm text-white/75">
                {item}
              </div>
            ))}
          </div>
        </section>

        {!!study.sourceLinks?.length && (
          <section className="mt-8 rounded-[1.8rem] border border-white/10 bg-white/5 p-6 md:p-8">
            <div className="text-xs uppercase tracking-[0.25em] text-white/45">Source materials</div>
            <div className="mt-5 flex flex-wrap gap-3">
              {study.sourceLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:opacity-90">
            Back to Portfolio
          </Link>
          <a href={RESUME_URL} className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10">
            Download Resume
          </a>
        </section>
      </main>
    </div>
  );
}
