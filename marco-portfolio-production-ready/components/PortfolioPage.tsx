'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { caseStudies, categories, gallery, EMAIL_URL, HEADSHOT_URL, LINKEDIN_URL, RESUME_URL, type CaseStudy } from '@/data/portfolio';

function PillButton({ children, solid = false, href }: { children: React.ReactNode; solid?: boolean; href?: string }) {
  const className = solid
    ? 'rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:opacity-90'
    : 'rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10';

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return <button className={className}>{children}</button>;
}

function SectionCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-[2rem] border border-white/10 bg-white/5 ${className}`}>{children}</div>;
}

export default function PortfolioPage() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy>(caseStudies[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openCaseStudy = (study: CaseStudy) => {
    setSelectedCaseStudy(study);
    setIsModalOpen(true);
  };

  const closeCaseStudy = () => setIsModalOpen(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCaseStudy();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeStudy = useMemo(() => selectedCaseStudy ?? caseStudies[0], [selectedCaseStudy]);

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
            <div className="text-base font-semibold">Portfolio</div>
          </div>
          <nav className="hidden gap-6 text-sm text-white/70 md:flex">
            <a href="#work" className="transition hover:text-white">Work</a>
            <a href="#leadership" className="transition hover:text-white">Leadership</a>
            <a href="#credentials" className="transition hover:text-white">Credentials</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      <main className="relative">
        <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-14 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pt-20">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/60">
              Executive-meets-creative portfolio
            </div>

            <div className="space-y-5">
              <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
                Leading marketing that moves <span className="text-white/70">audiences and business.</span>
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/70 md:text-xl">
                Commercial growth and marketing leader with large-scale experience across streaming, broadcast, digital, live events, retail, and major brand ecosystems across Mexico, LATAM, and the US.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <PillButton href="#work" solid>View Case Studies</PillButton>
              <PillButton href={RESUME_URL}>Download Resume</PillButton>
              <PillButton href={LINKEDIN_URL}>Connect on LinkedIn</PillButton>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ['300-person', 'multiplatform marketing organization'],
                ['Mexico, LATAM, US', 'cross-market leadership'],
                ['Subscriptions, retention, monetization', 'business-connected campaigns'],
                ['AI-enabled transformation', 'governance and scale']
              ].map(([stat, label]) => (
                <div key={stat} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <div className="text-lg font-semibold">{stat}</div>
                  <div className="mt-1 text-sm text-white/60">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-fuchsia-500/20 via-cyan-500/10 to-emerald-500/10 blur-2xl" />
            <div className="relative grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl md:grid-cols-[0.72fr_1.28fr]">
              <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                <div className="text-xs uppercase tracking-[0.2em] text-white/55">Headshot / personal brand</div>
                <div className="mt-4 flex flex-col items-center text-center">
                  <div className="relative h-44 w-44 overflow-hidden rounded-full border border-dashed border-white/15 bg-gradient-to-br from-white/8 to-white/[0.02]">
                    <Image src={HEADSHOT_URL} alt="Marco headshot" fill className="object-cover" unoptimized />
                  </div>
                  <div className="mt-5 text-xl font-semibold">Marco Kidwell</div>
                  <div className="mt-1 text-sm text-white/65">Commercial Growth and Marketing Leader</div>
                  <div className="mt-4 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                    Executive + Creative + Commercial
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-fuchsia-600/25 via-rose-500/15 to-orange-400/15 p-5">
                <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/60">
                  <span>Flagship launch</span>
                  <span>Interactive preview</span>
                </div>
                <div className="rounded-[1.25rem] border border-white/10 bg-black/20 p-6">
                  <div className="mb-8 flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-[0.25em] text-white/55">Case Study</div>
                      <div className="mt-2 max-w-xs text-3xl font-semibold leading-tight">La Casa de los Famosos México</div>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/70">
                      Executive + Creative
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <div className="text-2xl font-semibold">56%</div>
                      <div className="mt-1 text-xs text-white/60">total streaming hours</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <div className="text-2xl font-semibold">107%</div>
                      <div className="mt-1 text-xs text-white/60">above subscription target</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <div className="text-2xl font-semibold">200%</div>
                      <div className="mt-1 text-xs text-white/60">sales growth</div>
                    </div>
                  </div>
                  <div className="mt-4 relative h-40 rounded-[1.25rem] border border-dashed border-white/15 bg-gradient-to-tr from-white/5 to-white/[0.02] overflow-hidden">
                    <Image src={caseStudies[0].heroImage ?? '/case-study-placeholder.svg'} alt={`${caseStudies[0].title} visual`} fill className="object-cover opacity-80" unoptimized />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link href={`/work/${caseStudies[0].id}`} className="rounded-full bg-white px-4 py-2.5 text-sm font-medium text-black transition hover:opacity-90">
                      Open Case Study Page
                    </Link>
                    <button
                      onClick={() => openCaseStudy(caseStudies[0])}
                      className="rounded-full border border-white/10 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
                    >
                      Quick Preview
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
            {[
              ['300+', 'team leadership at scale'],
              ['55,000+', 'assets delivered annually'],
              ['100+', 'AI rollout participants'],
              ['25%', 'revenue growth at Dentsu'],
              ['17%', 'group revenue from 3 new accounts'],
              ['15+ years', 'agency and in-house leadership']
            ].map(([metric, label]) => (
              <div key={metric} className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm">
                <div className="text-2xl font-semibold tracking-tight">{metric}</div>
                <div className="mt-2 text-sm leading-6 text-white/60">{label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-white/50">Positioning</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">Executive strategy with creative credibility</h2>
            </div>
            <SectionCard className="p-8 leading-8 text-white/70">
              I’m a commercial growth and marketing leader with 15+ years across agency and in-house environments, known for building momentum around major launches, guiding high-visibility campaigns, and connecting creative execution to business performance. My background spans retail, consumer, media, automotive, telecommunications, and entertainment, with leadership experience across Mexico, LATAM, and the US. I’ve led cross-functional teams at scale, helped organizations evolve the way they operate, and driven work tied directly to audience growth, subscriptions, monetization, and brand expansion.
            </SectionCard>
          </div>
        </section>

        <section id="work" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-white/50">Featured work</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Case studies built around business outcomes</h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-white/60">
              The portfolio should lead with 3 strong business stories, not an overwhelming wall of projects. Each one should show context, judgment, cross-functional leadership, and measurable impact.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <article
                key={study.id}
                className={`overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br ${study.color} p-[1px]`}
              >
                <div className="flex h-full flex-col rounded-[2rem] bg-[#0F1119]/95 p-6 backdrop-blur-sm">
                  <div className="mb-5 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/45">
                    <span>{study.eyebrow}</span>
                    <span className={`h-2.5 w-2.5 rounded-full ${study.accent}`} />
                  </div>
                  <div className="relative mb-5 h-48 overflow-hidden rounded-[1.5rem] border border-dashed border-white/15 bg-gradient-to-br from-white/8 to-white/[0.02]">
                    <Image src={study.heroImage ?? '/case-study-placeholder.svg'} alt={`${study.title} visual`} fill className="object-cover opacity-80" unoptimized />
                  </div>
                  <h3 className="text-2xl font-semibold leading-tight">{study.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">{study.subtitle}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {study.metrics.map((metric) => (
                      <span key={metric} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/75">
                        {metric}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href={`/work/${study.id}`} className="rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10">
                      Open Case Study Page
                    </Link>
                    <button
                      onClick={() => openCaseStudy(study)}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                    >
                      Quick Preview
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <SectionCard className="p-6 md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-white/50">Live featured preview</div>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight">{activeStudy.title}</h3>
                <p className="mt-3 max-w-xl text-base leading-8 text-white/70">{activeStudy.subtitle}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={`/work/${activeStudy.id}`} className="rounded-full bg-white px-4 py-2.5 text-sm font-medium text-black transition hover:opacity-90">
                  Open Case Study Page
                </Link>
                <button
                  onClick={() => openCaseStudy(activeStudy)}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Quick Preview
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    ['Company', activeStudy.company],
                    ['Role', activeStudy.role],
                    ['Markets', activeStudy.markets],
                    ['Team scope', activeStudy.teamScope],
                    ['Key value', activeStudy.keyValue],
                    ['Business goal', activeStudy.businessGoal]
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-white/45">{label}</div>
                      <div className="mt-2 text-sm font-medium leading-6 text-white/90">{value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`overflow-hidden rounded-[1.8rem] border border-white/10 bg-gradient-to-br ${activeStudy.color} p-5`}>
                <div className="h-full rounded-[1.4rem] border border-white/10 bg-black/20 p-4">
                  <div className="grid h-full grid-rows-[auto_1fr] gap-4">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/50">
                      <span>{activeStudy.visualLabel}</span>
                      <span>Case study preview</span>
                    </div>
                    <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
                      <div className="relative rounded-[1.3rem] border border-dashed border-white/15 bg-gradient-to-br from-white/6 to-white/[0.02] overflow-hidden">
                        <Image src={activeStudy.heroImage ?? '/case-study-placeholder.svg'} alt={`${activeStudy.title} preview`} fill className="object-cover opacity-80" />
                      </div>
                      <div className="grid gap-4">
                        {activeStudy.workstreams.map((item) => (
                          <div key={item} className="rounded-[1.2rem] border border-white/10 bg-white/10 p-4 text-sm text-white/75">
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {activeStudy.metrics.map((metric) => (
                <div key={metric} className="rounded-[1.4rem] border border-white/10 bg-black/20 p-5">
                  <div className="text-lg font-semibold">{metric}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              {[
                ['Business context', activeStudy.context],
                ['Strategic challenge', activeStudy.challenge],
                ['What I led', activeStudy.leadership],
                ['Why it matters', activeStudy.outcome]
              ].map(([title, copy]) => (
                <div key={title} className="rounded-[1.5rem] border border-white/10 bg-black/20 p-6">
                  <div className="text-xs uppercase tracking-[0.25em] text-white/45">{title}</div>
                  <p className="mt-3 text-sm leading-7 text-white/70">{copy}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-white/50">Additional work</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Curated visual gallery</h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-white/60">
              This section should feel curated, not crowded. It supports the featured case studies without turning the site into a creative dump.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {gallery.map((item, index) => (
              <div key={item} className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/5 p-4">
                <div className={`h-52 rounded-[1.35rem] border border-dashed border-white/15 bg-gradient-to-br ${index % 3 === 0 ? 'from-fuchsia-600/20 via-rose-500/10 to-orange-500/10' : index % 3 === 1 ? 'from-cyan-600/20 via-sky-500/10 to-indigo-500/10' : 'from-emerald-600/20 via-lime-500/10 to-yellow-400/10'}`} />
                <div className="mt-4 text-sm font-medium text-white/85">{item}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="leadership" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-white/50">Leadership style</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">How I lead</h2>
            </div>
            <SectionCard className="p-8">
              <p className="text-base leading-8 text-white/70">
                My leadership style blends high standards, collaboration, and calm execution. I’m known for guiding teams through complexity without relying on ego or hierarchy, and for helping organizations move faster by creating clarity across functions, priorities, and decision-making. My work often sits at the intersection of creativity, operations, commercialization, and change.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Executive judgment', 'Creative credibility', 'Cross-functional clarity', 'Commercial mindset', 'Change leadership'].map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/75">
                    {tag}
                  </span>
                ))}
              </div>
            </SectionCard>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <SectionCard className="p-8">
              <div className="text-xs uppercase tracking-[0.25em] text-white/50">Category experience</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Work across major brand ecosystems</h2>
              <div className="mt-6 grid gap-3">
                {categories.map((item) => (
                  <div key={item} className="rounded-[1.3rem] border border-white/10 bg-black/20 p-4 text-sm text-white/75">
                    {item}
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard className="p-8" >
              <div id="credentials" className="text-xs uppercase tracking-[0.25em] text-white/50">Credentials</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Resume and recognition</h2>
              <div className="mt-6 space-y-4 text-sm leading-7 text-white/70">
                <p>Recognition includes Cannes Lions, Effie Awards, IAB Mixx, IAB Jury participation, and advisory work with Effie Council.</p>
                <p>Portfolio should include a simple resume access point without interrupting the visual flow of the site.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <PillButton solid>Download Resume</PillButton>
                <PillButton>View LinkedIn</PillButton>
              </div>
            </SectionCard>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 pb-24 pt-8 lg:px-8">
          <div className="overflow-hidden rounded-[2.2rem] border border-white/10 bg-gradient-to-br from-white/7 to-white/[0.03] p-8 md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-white/50">Contact</div>
                <h2 className="mt-3 text-4xl font-semibold tracking-tight">Built for leadership opportunities across marketing, growth, platform, and commercialization.</h2>
                <p className="mt-4 max-w-3xl text-base leading-8 text-white/70">
                  This portfolio is built to make my range immediately clear: executive operator, creative marketer, cross-functional leader, and business-minded builder.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <PillButton solid>Email Me</PillButton>
                <PillButton href={LINKEDIN_URL}>Connect on LinkedIn</PillButton>
              </div>
            </div>
          </div>
        </section>
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 py-8 backdrop-blur-md">
          <div className="max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-[2rem] border border-white/10 bg-[#0F1119] shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0F1119]/90 px-6 py-4 backdrop-blur-xl md:px-8">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-white/45">Case Study</div>
                <div className="mt-1 text-2xl font-semibold">{selectedCaseStudy.title}</div>
              </div>
              <button
                onClick={closeCaseStudy}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 transition hover:bg-white/10"
              >
                Close
              </button>
            </div>

            <div className="p-6 md:p-8">
              <div className={`overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br ${selectedCaseStudy.color} p-5`}>
                <div className="grid gap-8 rounded-[1.6rem] border border-white/10 bg-black/20 p-5 md:grid-cols-[1fr_0.9fr] md:p-6">
                  <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-white/45">{selectedCaseStudy.eyebrow}</div>
                    <h3 className="mt-3 text-4xl font-semibold leading-tight tracking-tight">{selectedCaseStudy.title}</h3>
                    <p className="mt-4 max-w-2xl text-base leading-8 text-white/75">{selectedCaseStudy.subtitle}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {selectedCaseStudy.metrics.map((metric) => (
                        <span key={metric} className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs text-white/80">
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="relative overflow-hidden rounded-[1.5rem] border border-dashed border-white/15 bg-gradient-to-br from-white/6 to-white/[0.02]">
                    <Image src={selectedCaseStudy.heroImage ?? '/case-study-placeholder.svg'} alt={`${selectedCaseStudy.title} detail`} fill className="object-cover opacity-80" />
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {[
                  ['Company', selectedCaseStudy.company],
                  ['Role', selectedCaseStudy.role],
                  ['Markets', selectedCaseStudy.markets],
                  ['Team scope', selectedCaseStudy.teamScope]
                ].map(([label, value]) => (
                  <div key={label} className="rounded-[1.4rem] border border-white/10 bg-white/5 p-5">
                    <div className="text-xs uppercase tracking-[0.2em] text-white/45">{label}</div>
                    <div className="mt-2 text-sm font-medium leading-6 text-white/90">{value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-4 lg:grid-cols-2">
                {[
                  ['Business goal', selectedCaseStudy.businessGoal],
                  ['Business context', selectedCaseStudy.context],
                  ['Strategic challenge', selectedCaseStudy.challenge],
                  ['What I led', selectedCaseStudy.leadership]
                ].map(([title, copy]) => (
                  <div key={title} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                    <div className="text-xs uppercase tracking-[0.25em] text-white/45">{title}</div>
                    <p className="mt-3 text-sm leading-7 text-white/70">{copy}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[1.8rem] border border-white/10 bg-white/5 p-6 md:p-8">
                <div className="text-xs uppercase tracking-[0.25em] text-white/45">Workstreams</div>
                <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                  {selectedCaseStudy.workstreams.map((item) => (
                    <div key={item} className="rounded-[1.2rem] border border-white/10 bg-black/20 p-4 text-sm text-white/75">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 rounded-[1.8rem] border border-white/10 bg-white/5 p-6 md:p-8">
                <div className="text-xs uppercase tracking-[0.25em] text-white/45">Why it matters</div>
                <p className="mt-4 text-base leading-8 text-white/75">{selectedCaseStudy.outcome}</p>
              </div>

              {selectedCaseStudy.sourceLinks && selectedCaseStudy.sourceLinks.length > 0 && (
                <div className="mt-8 rounded-[1.8rem] border border-white/10 bg-white/5 p-6 md:p-8">
                  <div className="text-xs uppercase tracking-[0.25em] text-white/45">Source materials</div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {selectedCaseStudy.sourceLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-white/80 transition hover:bg-white/10"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
