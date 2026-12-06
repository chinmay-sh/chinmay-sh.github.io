import { Suspense, lazy, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  Activity, ArrowRight, Clock, Rocket, ShieldCheck, Zap, ArrowUpRight, Menu, X, AudioLines, BrainCircuit, Cloud, Code2, Copy, FileText, Hash, Mail, Phone, Workflow,
} from 'lucide-react'
import { toast } from 'sonner'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Toaster } from '@/components/ui/sonner'
import { cn } from '@/lib/utils'
import AnimatedContent from '@/components/AnimatedContent'
import BlurText from '@/components/BlurText'
import CountUp from '@/components/CountUp'
import Crosshair from '@/components/Crosshair'
import DecryptedText from '@/components/DecryptedText'
import FlipCard from '@/components/FlipCard'
import GlassIcons from '@/components/GlassIcons'
import RotatingText from '@/components/RotatingText'
import ShinyText from '@/components/ShinyText'
import StarBorder from '@/components/StarBorder'
import TrueFocus from '@/components/TrueFocus'
import ActionSearchBar, { type CommandItem } from '@/components/kokonutui/action-search-bar'
import ActivityTerrain from '@/components/kokonutui/activity-terrain'
import AppleActivityCard, { type ActivityData } from '@/components/kokonutui/apple-activity-card'
import BackgroundPaths from '@/components/kokonutui/background-paths'
import CarouselCards from '@/components/kokonutui/carousel-cards'
import WidgetGrid, { type WidgetGridItem } from '@/components/kokonutui/bento-grid'
import MetricCard from '@/components/kokonutui/metric-card'
import SplitFlapText from '@/components/kokonutui/split-flap-text'
import {
  EMAIL, GITHUB, LINKEDIN, PHONE, PHONE_LABEL, education, experience, filters, nav,
  pipeline, projects, resumeHref, skills, stats, type Category,
} from '@/data'
import activity from '@/github-activity.json'

const load = {
  Dither: () => import('@/components/Dither'),
  Ferrofluid: () => import('@/components/Ferrofluid'),
  Lightning: () => import('@/components/Lightning'),
  ReflectiveCard: () => import('@/components/ReflectiveCard'),
  SoftAurora: () => import('@/components/SoftAurora'),
}
const Dither = lazy(load.Dither)
const Ferrofluid = lazy(load.Ferrofluid)
const Lightning = lazy(load.Lightning)
const ReflectiveCard = lazy(load.ReflectiveCard)
const SoftAurora = lazy(load.SoftAurora)
const CORAL = '#ff6363'
const SKY = '#63a1ff'
const MINT = '#59d499'
const VIOLET = '#a78bfa'
const AMBER = '#ffb347'

const copy = (text: string) =>
  navigator.clipboard
    .writeText(text)
    .then(() => toast.success(`Copied ${text}`))
    .catch(() => toast.error(`Couldn't copy. It's ${text}`))

const paletteItems: CommandItem[] = [
  ...nav.map((n) => ({ id: `nav:${n.id}`, label: n.label, group: 'Jump to', icon: <Hash /> })),
  { id: 'call', label: 'Call my live voice agent', group: 'Actions', icon: <Phone />, keywords: ['phone', 'dial', PHONE_LABEL] },
  { id: 'copy-email', label: 'Copy email address', group: 'Actions', icon: <Copy />, keywords: [EMAIL] },
  {
    id: 'resume', label: 'Request a resume', group: 'Actions', icon: <FileText />,
    children: [
      { id: 'resume:AI Systems ', label: 'AI systems resume', icon: <FileText /> },
      { id: 'resume:DevOps ', label: 'DevOps / cloud resume', icon: <FileText /> },
    ],
  },
  ...projects.map((p) => ({ id: `nav:projects#${p.title}`, label: p.title, group: 'Projects', icon: <ArrowRight />, keywords: p.tags })),
  { id: 'github', label: 'GitHub', group: 'Links', href: GITHUB, icon: <ArrowUpRight /> },
  { id: 'linkedin', label: 'LinkedIn', group: 'Links', href: LINKEDIN, icon: <ArrowUpRight /> },
]

function runCommand(item: CommandItem) {
  if (item.href) window.open(item.href, '_blank', 'noopener')
  else if (item.id.startsWith('nav:')) document.getElementById(item.id.slice(4).split('#')[0])?.scrollIntoView()
  else if (item.id === 'call') location.href = `tel:${PHONE}`
  else if (item.id === 'copy-email') return copy(EMAIL)
  else if (item.id.startsWith('resume:')) location.href = resumeHref(item.id.slice(7))
}

/** Blurs and fades content in as it scrolls into view and out as it leaves, so sections hand off instead of cutting. */
function ScrollFade({ children, className, blur = 8 }: { children: ReactNode; className?: string; blur?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start 55%'] })
  const { scrollYProgress: exit } = useScroll({ target: ref, offset: ['end 45%', 'end start'] })
  const shown = useTransform(() => Math.min(enter.get(), 1 - exit.get()))
  const filter = useTransform(shown, (v) => (v > 0.99 || !blur ? 'none' : `blur(${(1 - v) * blur}px)`))
  const scale = useTransform(shown, [0, 1], [0.97, 1])
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { opacity: shown, filter, scale: blur ? scale : 1 }}>
      {children}
    </motion.div>
  )
}

/** Mounts a WebGL background once its section comes within ~1.5 screens, then keeps it. Each one pauses itself when offscreen, and keeping it avoids rebuilding shaders on every scroll-back. */
function Backdrop({ children, className, fade = true }: { children: ReactNode; className?: string; fade?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      setOn(true)
      io.disconnect()
    }, { rootMargin: '150% 0px' })
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} aria-hidden="true" className={cn('absolute inset-0 -z-10', className)}>
      <ScrollFade blur={0} className="absolute inset-0">
        {on && <Suspense>{children}</Suspense>}
        {/* blend into neighbouring sections */}
        {fade && <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--background),transparent_25%,transparent_75%,var(--background))]" />}
      </ScrollFade>
    </div>
  )
}

function Section({ id, eyebrow, title, sub, accent, bg, children, className }: {
  id: string; eyebrow: string; title: string; sub: string; accent: string; bg?: ReactNode; children: ReactNode; className?: string
}) {
  return (
    <section id={id} className={cn('relative isolate overflow-hidden', className)} style={{ '--accent': accent } as CSSProperties}>
      {bg && <Backdrop>{bg}</Backdrop>}
      <ScrollFade className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
            <DecryptedText text={eyebrow} animateOn="view" sequential speed={35} />
          </p>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            <BlurText text={title} animateBy="words" delay={70} />
          </h2>
          <p className="mt-5 text-pretty text-lg text-muted-foreground">{sub}</p>
        </div>
        {children}
      </ScrollFade>
    </section>
  )
}

const Dot = () => <span className="mt-2 size-1 shrink-0 rounded-full bg-[var(--accent)]" />

function Nav() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const n of [{ id: 'top' }, ...nav]) {
      const el = document.getElementById(n.id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])

  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <nav aria-label="Main" className="relative mx-auto flex max-w-5xl items-center gap-2 rounded-full border bg-background/60 py-1.5 pr-1.5 pl-4 shadow-2xl shadow-black/40 backdrop-blur-md">
        <a href="#top" className="flex shrink-0 items-center gap-2 font-mono text-sm" aria-label="Chinmay Sharma, home">
          <span className="size-2.5 rotate-45 rounded-[3px] bg-coral shadow-[0_0_12px_#ff6363]" />
          <span>chinmay.sh</span>
        </a>
        <ul className="mx-auto hidden min-w-0 md:flex">
          {nav.map((n) => (
            <li key={n.id} className="relative">
              <a
                href={`#${n.id}`}
                className="relative block rounded-full px-3 py-1.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:text-foreground"
                aria-current={active === n.id}
              >
                {active === n.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-accent" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />
                )}
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <Button size="sm" className="ml-auto shrink-0 rounded-full md:ml-0" asChild>
          <a href="#connect"><Mail /> Contact</a>
        </Button>
        <Button
          size="icon" variant="ghost" className="size-8 shrink-0 rounded-full md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
        {open && (
          <ul id="mobile-nav" className="absolute inset-x-0 top-full mt-2 grid gap-1 rounded-3xl border bg-background/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-md md:hidden">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === n.id}
                  className="block rounded-2xl px-4 py-3 text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:bg-accent aria-[current=true]:text-foreground"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-svh items-center overflow-hidden">
      <Backdrop fade={false}>
        <Lightning color={SKY} bolts={2} spread={0.6} intensity={0.8} opacity={0.55} dpr={1} />
      </Backdrop>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-1/3 bg-gradient-to-b from-transparent to-background" />

      <ScrollFade className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 pt-32 pb-20 text-center">
        <Badge variant="outline" className="mb-8 gap-2 rounded-full border-mint/30 bg-background/80 px-3 py-1 font-mono text-[11px]">
          <span className="size-1.5 animate-pulse rounded-full bg-mint" />
          <ShinyText text="Open to AI systems & infrastructure roles" color="#9c9c9d" shineColor="#ffffff" speed={3} />
        </Badge>

        <h1 className="sr-only">Chinmay Sharma, AI systems engineer</h1>
        <div aria-hidden="true" className="text-5xl tracking-tight sm:text-7xl md:text-8xl">
          <TrueFocus sentence="Chinmay Sharma" borderColor={CORAL} glowColor="rgba(255,99,99,0.6)" blurAmount={5} animationDuration={0.6} pauseBetweenAnimations={1.6} />
        </div>

        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-2 text-lg text-muted-foreground sm:text-2xl">
          AI systems engineer shipping
          <RotatingText
            texts={['RAG pipelines', 'voice agents', 'Go agent CLIs', 'MCP gateways', 'Kubernetes automation']}
            mainClassName="font-medium text-coral"
            staggerDuration={0.02}
            rotationInterval={2400}
          />
        </p>
        <p className="mt-4 max-w-2xl text-pretty text-muted-foreground">
          MTech at BITS Pilani (AI/ML), 3+ years running production systems. From retrieval to telephony to the cluster it all runs on.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <StarBorder as="a" href="#connect" color={CORAL} radius={999} className="text-sm">
            <Mail className="size-4" /> Contact me
          </StarBorder>
          <Button size="lg" variant="outline" className="h-12 rounded-full bg-background/80 px-6" asChild>
            <a href={`tel:${PHONE}`}><Phone className="text-coral" /> Call my AI voice agent</a>
          </Button>
        </div>

        <ActionSearchBar
          className="mt-10 text-left"
          items={paletteItems}
          onSelect={runCommand}
          shortcut
          label="Search the site"
          placeholder="Search projects, sections, contacts…"
        />
      </ScrollFade>
    </section>
  )
}

// GitHub numbers, all derived from the snapshot that scripts/github-activity.mjs refreshes on every build.
const counts = activity.map((d) => d.count)
const sum = (xs: number[]) => xs.reduce((s, n) => s + n, 0)
const totalContribs = sum(counts)
const weeksActive = Array.from({ length: 52 }, (_, i) => sum(counts.slice(counts.length - (i + 1) * 7, counts.length - i * 7))).filter(Boolean).length
const rings: ActivityData[] = [
  { label: 'ACTIVE DAYS', color: AMBER, colorEnd: '#ffd08a', size: 200, current: counts.filter(Boolean).length, target: counts.length, unit: 'DAYS' },
  { label: 'ACTIVE WEEKS', color: CORAL, colorEnd: '#ff9a9a', size: 156, current: weeksActive, target: 52, unit: 'WKS' },
  // past 100% means a busier month than the one before
  { label: 'LAST 30D VS PRIOR', color: SKY, colorEnd: '#9cc4ff', size: 112, current: sum(counts.slice(-30)), target: Math.max(1, sum(counts.slice(-60, -30))), unit: 'CONTRIB' },
]
const statIcons = [<Clock />, <Rocket />, <ShieldCheck />, <Zap />]
const statWidgets: WidgetGridItem[] = stats.map((s, i) => ({
  id: s.title,
  title: s.title,
  icon: statIcons[i],
  defaultSpan: 3,
  render: (size) => (
    <div className="flex h-full flex-col justify-end">
      <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} className={cn('font-semibold tracking-tight', size === 's' ? 'text-3xl' : 'text-4xl')} />
      {size !== 's' && <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{s.label}</p>}
    </div>
  ),
}))

function Telemetry() {
  return (
    <Section
      id="telemetry" accent={AMBER} eyebrow="01 · Telemetry" title="Shipping, measured."
      sub={`${totalContribs.toLocaleString('en-US')} GitHub contributions in the last year, refreshed daily. Spin the terrain, scrub the chart.`}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ActivityTerrain className="min-w-0 max-w-none lg:col-span-2" data={counts} endDate={activity[activity.length - 1].date} title="GitHub activity" />
        <MetricCard
          className="min-w-0 max-w-none"
          label="GitHub contributions"
          segments={['Contributions']}
          data={activity.map((d) => ({ date: d.date, parts: [d.count] }))}
          events={[]}
          periods={[30, 90, 180]}
          defaultPeriod={90}
          format="number"
        />
        <AppleActivityCard className="w-full min-w-0 max-w-none rounded-3xl border bg-card" title="Last 12 months" titleAs="h3" activities={rings} />
      </div>
      <p className="mt-12 mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">Headline numbers · drag or resize the tiles</p>
      <WidgetGrid items={statWidgets} rowHeight={168} className="max-w-none" />
    </Section>
  )
}

function ProjectSlide({ p, index, total }: { p: (typeof projects)[number]; index: number; total: number }) {
  return (
    <article className="flex h-full flex-col gap-5 rounded-3xl border border-white/10 bg-[#0c0c10]/90 p-6 shadow-[0_30px_80px_-40px_rgba(255,99,99,0.45)] sm:p-7">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-coral">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        <div className="flex gap-1.5">
          {p.featured && <Badge className="font-mono text-[11px]">Featured</Badge>}
          <Badge variant="secondary" className="font-mono text-[11px]">{p.badge}</Badge>
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3>
        <p className="mt-1.5 font-mono text-xs text-muted-foreground">{p.stack}</p>
      </div>
      <p className="text-sm text-pretty text-foreground/80">{p.desc}</p>
      {/* only the centred card shows its bullets; the rail's scroll timeline fades them */}
      <ul className="kokonutui-rail-details space-y-2 text-sm text-muted-foreground">
        {p.bullets.map((b) => <li key={b} className="flex gap-2"><Dot />{b}</li>)}
      </ul>
      <div className="mt-auto flex flex-wrap gap-1.5">
        {p.tags.map((t) => <Badge key={t} variant="outline" className="text-muted-foreground">{t}</Badge>)}
      </div>
      {p.links && (
        <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
          {p.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-background/60 px-3 py-1.5 text-xs font-medium transition-colors hover:border-coral/50 hover:text-coral [&_svg]:size-3.5"
            >
              <Code2 /> {l.label} <ArrowUpRight />
            </a>
          ))}
        </div>
      )}
    </article>
  )
}

function Projects() {
  const [filter, setFilter] = useState<'all' | Category>('all')
  const shown = projects.filter((p) => filter === 'all' || p.cats.includes(filter))
  return (
    <Section
      id="projects" accent={CORAL} eyebrow="02 · Engineered systems" title="Things I've shipped"
      sub="Agents, RAG pipelines, telephony and model research. Flick, drag or use the arrows."
      bg={<Ferrofluid colors={[CORAL, '#7b5cff', '#ff9a6b']} opacity={0.75} mouseInteraction={false} clickPulse={false} dpr={1} />}
    >
      <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)} className="mb-2 overflow-x-auto overflow-y-hidden [scrollbar-width:none]">
        <TabsList className="bg-background/85">
          {filters.map((f) => <TabsTrigger key={f.value} value={f.value}>{f.label}</TabsTrigger>)}
        </TabsList>
      </Tabs>
      {/* remount per filter so the rail starts at the first card */}
      <motion.div key={filter} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}>
        <CarouselCards
          title="Projects"
          heading={false}
          className="px-0 [--rail-card:min(84cqw,25rem)] @md/rail:[--rail-card:24rem] @3xl/rail:[--rail-card:27rem]"
          slides={shown.map((p, i) => ({ id: p.title, content: <ProjectSlide p={p} index={i} total={shown.length} /> }))}
        />
      </motion.div>
    </Section>
  )
}

function VoiceAI() {
  const glass = 'rounded-3xl border border-sky-300/15 bg-[#04132a]/80 p-6 shadow-[0_0_80px_-20px_rgba(99,161,255,0.35)] sm:p-8'
  return (
    <Section
      id="voice-ai" accent={SKY} eyebrow="03 · Real-time telephony" title="An AI agent on a real phone line"
      sub="The phone network wired to low-latency AI: SIP trunking, WebRTC audio and conversation design. It's live. Call it."
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_1fr]">
        <div className={cn(glass, 'flex flex-col justify-between gap-8')}>
          <div className="flex items-center justify-between font-mono text-xs text-sky-200/70">
            <span>Production testline</span>
            <Badge variant="outline" className="gap-1.5 border-mint/30 text-mint"><span className="size-1.5 animate-pulse rounded-full bg-mint" />Online</Badge>
          </div>
          <SplitFlapText
            words={['CALL MY AGENT', '1 240 322 1696', 'LIVE ON SIP']}
            interval={3200}
            className="font-mono text-2xl font-semibold sm:text-4xl"
            tileClassName="bg-[#0b1b33] text-sky-50"
          />
          <div className="flex flex-wrap items-center gap-3">
            <StarBorder as="a" href={`tel:${PHONE}`} color={SKY} radius={999} className="text-sm">
              <Phone className="size-4" /> Dial {PHONE_LABEL}
            </StarBorder>
            <Button size="lg" variant="ghost" className="h-12 rounded-full text-sky-100" onClick={() => copy(PHONE_LABEL)}>
              <Copy /> Copy number
            </Button>
          </div>
          <p className="text-sm text-sky-100/60">
            Hosted on LiveKit with SIP bridging. Tested against messy cadence, background noise, and English / Hindi / Hinglish.
          </p>
        </div>

        <div className={cn(glass, 'flex flex-col gap-6')}>
          <div className="flex justify-between font-mono text-xs text-sky-200/70">
            <span>Audio stream</span><span>&lt; 500 ms roundtrip</span>
          </div>
          <div className="flex h-24 items-center gap-1" aria-hidden="true">
            {Array.from({ length: 40 }, (_, i) => (
              <span
                key={i}
                className="wave-bar h-full flex-1 rounded-full bg-gradient-to-t from-sky/30 to-sky"
                style={{ animationDelay: `${(i * 0.07) % 1.1}s`, animationDuration: `${0.9 + ((i * 7) % 5) / 10}s` }}
              />
            ))}
          </div>
          <AnimatedContent stagger={0.12} distance={24} className="space-y-3">
            {pipeline.map((step, i) => (
              <div key={step} className="flex items-center gap-3 rounded-xl border border-sky-300/10 bg-black/30 p-3 text-sm">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sky/15 font-mono text-xs text-sky">{i + 1}</span>
                {step}
              </div>
            ))}
          </AnimatedContent>
        </div>
      </div>
    </Section>
  )
}

function Experience() {
  const glass = 'rounded-3xl border border-white/10 bg-background/75 p-6 sm:p-8'
  return (
    <Section
      id="experience" accent={MINT} eyebrow="04 · Career" title="Where I've run production"
      sub="Automation, enterprise hardening and cloud reliability, in places where downtime costs money."
      bg={<SoftAurora color1={MINT} color2={SKY} brightness={0.8} speed={0.6} />}
    >
      <ol className="relative space-y-6 border-l border-mint/25 pl-6 sm:pl-10">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <span className="absolute top-8 -left-[29px] size-2.5 rotate-45 rounded-[3px] bg-mint shadow-[0_0_14px_#59d499] sm:-left-[45px]" />
            <AnimatedContent distance={40} blur={6}>
              <div className={cn(glass, 'space-y-4')}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-2xl font-semibold">{job.role}</h3>
                    <p className="text-sm text-muted-foreground">{job.company} · {job.place}</p>
                  </div>
                  <Badge variant="outline" className="border-mint/30 font-mono text-mint">{job.period}</Badge>
                </div>
                <ul className="space-y-2 text-sm text-foreground/85">
                  {job.bullets.map((b) => <li key={b} className="flex gap-2"><Dot />{b}</li>)}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {job.tags.map((t) => <Badge key={t} variant="secondary">{t}</Badge>)}
                </div>
              </div>
            </AnimatedContent>
          </li>
        ))}
      </ol>

      <h3 id="education" className="mt-24 mb-6 font-mono text-xs tracking-[0.25em] text-mint uppercase">Education</h3>
      <AnimatedContent stagger={0.12} distance={30} className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {education.map((e) => (
          <div key={e.degree} className={cn(glass, 'space-y-2')}>
            <Badge variant="outline" className="border-mint/30 font-mono text-mint">{e.period}</Badge>
            <p className="pt-2 text-xl font-semibold">{e.degree}</p>
            <p className="text-mint">{e.school}</p>
            <p className="text-sm text-muted-foreground">{e.note}</p>
          </div>
        ))}
      </AnimatedContent>
    </Section>
  )
}

const skillIcons = [<BrainCircuit />, <AudioLines />, <Cloud />, <Code2 />, <Workflow />, <Activity />]
const skillColors = ['#a78bfa', SKY, '#38bdf8', CORAL, MINT, '#f59e0b']

function Skills() {
  const [flipped, setFlipped] = useState<boolean[]>(() => skills.map(() => false))
  const setOne = (i: number, v: boolean) => setFlipped((f) => f.map((x, j) => (j === i ? v : x)))
  return (
    <Section
      id="skills" accent={VIOLET} eyebrow="05 · Toolkit" title="The stack behind it"
      sub="Six areas I work across. Tap an icon or a card to flip it and see the tools."
      bg={<BackgroundPaths className="h-full min-h-0 dark:bg-transparent dark:text-violet-400/70" count={36} angle={12}>{null}</BackgroundPaths>}
    >
      <div className="mb-12 hidden justify-center sm:flex">
        <GlassIcons
          items={skills.map((s, i) => ({ icon: skillIcons[i], label: s.title.split(' ')[0], color: skillColors[i], onClick: () => setOne(i, !flipped[i]) }))}
          columns={6}
          labels="always"
          className="max-w-full"
        />
      </div>
      <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <FlipCard
            key={s.title}
            width={340}
            height={240}
            radius={24}
            background="#0f0f14"
            flipped={flipped[i]}
            onFlipChange={(v) => setOne(i, v)}
            ariaLabel={`${s.title}: flip to see tools`}
            front={
              <div className="flex h-full flex-col justify-between p-6" style={{ '--c': skillColors[i] } as CSSProperties}>
                <span className="grid size-12 place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--c)_18%,transparent)] text-[var(--c)] [&_svg]:size-6">{skillIcons[i]}</span>
                <div>
                  <p className="text-2xl font-semibold">{s.title}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">{s.items.length} tools · tap to flip</p>
                </div>
              </div>
            }
            back={
              <div className="flex h-full flex-wrap content-center gap-1.5 p-5">
                {s.items.map((t) => <Badge key={t} variant="secondary" style={{ color: skillColors[i] }}>{t}</Badge>)}
              </div>
            }
          />
        ))}
      </div>
    </Section>
  )
}

function Connect() {
  const ref = useRef<HTMLElement>(null)
  const links = [
    { title: 'Copy email', tag: 'EMAIL', sub: EMAIL, icon: <Copy />, onClick: () => copy(EMAIL) },
    { title: 'Request resume', tag: 'RESUME', sub: 'AI systems or DevOps track', icon: <Mail />, href: resumeHref() },
    { title: 'GitHub', tag: 'GITHUB', sub: 'github.com/chinmay-sh', icon: <ArrowUpRight />, href: GITHUB },
    { title: 'LinkedIn', tag: 'LINKEDIN', sub: 'linkedin.com/in/chinmay001', icon: <ArrowUpRight />, href: LINKEDIN },
  ]
  return (
    <section id="connect" ref={ref} className="relative isolate overflow-hidden">
      <Crosshair containerRef={ref} color={CORAL} opacity={0.5} />
      <Backdrop className="relative z-0 h-[60svh] min-h-[380px]">
        <Dither waveColor={CORAL} backgroundColor="#07080a" colorNum={4} pixelSize={3} waveSpeed={0.04} intro={false} dpr={1} />
        <p className="absolute inset-0 grid place-items-center text-center text-7xl leading-[0.9] font-extrabold tracking-tight sm:text-9xl">LET'S<br />BUILD.</p>
      </Backdrop>

      <ScrollFade className="relative mx-auto -mt-16 grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-28 sm:px-6 lg:grid-cols-[auto_1fr]">
        <div className="flex justify-center">
          <Suspense fallback={<div className="h-[460px] w-[320px] rounded-3xl border bg-card" />}>
          <ReflectiveCard
            name="Chinmay Sharma"
            role="AI Systems Engineer"
            badge="BITS Pilani · MTech"
            status="Open to opportunities"
            statusColor={MINT}
            idLabel="Voice agent"
            idValue={PHONE_LABEL}
            tint={CORAL}
            width={320}
            height={460}
          />
          </Suspense>
        </div>
        <div>
          <p className="mb-3 font-mono text-xs tracking-[0.25em] text-coral uppercase">06 · Direct channel</p>
          <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Need someone who can take it from idea to production? Let's talk.
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {links.map((l) => {
              const body = (
                <>
                  <span className="flex items-center justify-between font-medium">{l.title}<span className="text-muted-foreground transition-colors group-hover:text-coral [&_svg]:size-4">{l.icon}</span></span>
                  <span className="truncate font-mono text-xs text-muted-foreground">{l.sub}</span>
                </>
              )
              const cls = 'group flex flex-col justify-between gap-6 rounded-2xl border bg-card/90 p-5 text-left transition hover:-translate-y-0.5 hover:border-coral/40 active:scale-[0.98]'
              return l.href ? (
                <a key={l.title} data-crosshair-label={l.tag} href={l.href} className={cls} {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{body}</a>
              ) : (
                <button key={l.title} data-crosshair-label={l.tag} type="button" onClick={l.onClick} className={cls}>{body}</button>
              )
            })}
          </div>
        </div>
      </ScrollFade>
    </section>
  )
}

export default function App() {
  // Download every heavy chunk once the page is idle, so later sections don't wait on the network.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1200))
    idle(() => Object.values(load).forEach((l) => l()))
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Telemetry />
        <Projects />
        <VoiceAI />
        <Experience />
        <Skills />
        <Connect />
      </main>
      <footer className="border-t px-4 py-8 text-center font-mono text-xs text-muted-foreground">
        © {new Date().getFullYear()} Chinmay Sharma · Press ⌘K to search
      </footer>
      <Toaster theme="dark" position="bottom-center" />
    </>
  )
}
