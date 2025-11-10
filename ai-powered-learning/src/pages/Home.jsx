import { Link } from 'react-router-dom'
import logoMark from '../assets/vidyayathra-mark.svg'

const heroHighlights = [
  {
    title: 'Personalized Roadmaps',
    description:
      'Tailored learning paths based on your specific goals and current skill level.',
  },
  {
    title: 'AI-Generated Content',
    description: 'Comprehensive modules created with cutting-edge AI technology.',
  },
  {
    title: 'Flexible Learning',
    description: 'Adjust duration and difficulty to match your pace and preferences.',
  },
  {
    title: 'For Self-Starters',
    description: 'Built for proactive learners who want to maximize efficiency.',
  },
  {
    title: 'AI Mentor Guides',
    description: 'Context-aware mentors at every level for personalized guidance.',
  },
]

const journeySteps = [
  {
    step: '01',
    title: 'Define Your Goal',
    description:
      'Describe what you want to learn and your current knowledge level in simple terms.',
    example:
      '"I want to learn machine learning for data analysis. I know basic Python but no ML yet."',
  },
  {
    step: '02',
    title: 'AI Generates Roadmap',
    description:
      'Our AI analyzes your goal and creates a personalized learning pathway with interconnected modules.',
    example: 'Vidyayathra suggests: 25 hours, intermediate difficulty, 15 connected modules.',
  },
  {
    step: '03',
    title: 'Customize Your Path',
    description:
      'Adjust the length, difficulty, and focus areas to match your learning style and time constraints.',
    example: 'Easily adapt from a 1-hour crash course to a 60-hour deep dive.',
  },
  {
    step: '04',
    title: 'Start Learning',
    description:
      'Dive into AI-generated content tailored exactly to your needs and track your progress as you grow.',
    example: 'Complete modules, unlock new insights, and iterate with real-time feedback.',
  },
]

const disciplines = [
  {
    category: 'Tech',
    color: 'from-[#ffb347] to-[#ff6b3d]',
    items: ['Web Development', 'Data Science', 'AI Engineering', 'Cybersecurity'],
  },
  {
    category: 'Business',
    color: 'from-[#86efac] to-[#22c55e]',
    items: ['Investment Strategy', 'Entrepreneurship', 'Digital Marketing'],
  },
  {
    category: 'Creative',
    color: 'from-[#a855f7] to-[#6366f1]',
    items: ['Digital Art Mastery', 'Music Production', 'Creative Writing'],
  },
  {
    category: 'Science & Humanities',
    color: 'from-[#38bdf8] to-[#2563eb]',
    items: ['Molecular Biology', 'Cognitive Psychology', 'Philosophy of Mind'],
  },
  {
    category: 'Skills & Lifestyle',
    color: 'from-[#f97316] to-[#facc15]',
    items: ['Public Speaking', 'Mindfulness & Productivity', 'Wilderness Survival'],
  },
]

const dialSettings = [
  { label: 'Duration', value: '12 hours', range: ['1 hour', '60 hours'] },
  { label: 'Difficulty', value: 'Intermediate', range: ['Beginner', 'Expert'] },
  {
    label: 'Course',
    value: 'Machine Learning Fundamentals',
    range: ['Expand simple topics', 'Condense complex subjects'],
  },
]

const mentors = [
  {
    level: 'Course-Level Mentor',
    description:
      'Provides high-level guidance on progression, motivation, and broad concepts across your roadmap.',
    prompt: '"How does this course connect to my career goals? What should I focus on most?"',
  },
  {
    level: 'Module-Level Mentor',
    description:
      'Clarifies how concepts connect from one module to the next and keeps you confident about the next step.',
    prompt: '"Can you explain how these concepts in this module relate to what I learned previously?"',
  },
  {
    level: 'Lesson-Level Mentor',
    description:
      'Delivers granular assistance inside lessons so you never get stuck on implementation details.',
    prompt: '"I\'m stuck implementing this algorithm. Can you help me debug this specific part?"',
  },
]

function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-48 -left-32 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-[#ffe6c6] via-[#ffd1a6] to-[#ffb070] opacity-70 blur-3xl" />
        <div className="absolute -bottom-48 right-[-140px] h-[540px] w-[540px] rounded-full bg-gradient-to-br from-[#ffeccf] via-[#ffd298] to-[#ff8d4d] opacity-40 blur-3xl" />
        <div className="absolute inset-0 bg-subtle-grid opacity-60" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10 lg:px-8">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/70 bg-white/90 p-2 shadow-md backdrop-blur">
              <img src={logoMark} alt="Vidyayathra mark" className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight text-slate-900">Vidyayathra</p>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">AI Learning Journeys</p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a className="hover:text-slate-900" href="#journey">
              How it works
            </a>
            <a className="hover:text-slate-900" href="#catalog">
              Disciplines
            </a>
            <a className="hover:text-slate-900" href="#mentors">
              Mentors
            </a>
          </nav>

          <Link
            to="/signin"
            className="rounded-full border border-white/60 bg-white/80 px-6 py-2 text-sm font-semibold text-slate-600 shadow-card backdrop-blur transition hover:shadow-lg"
          >
            Get Started
          </Link>
        </header>

        <main className="mt-12 flex-1 space-y-24 pb-16">
          <section className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="badge-gradient inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.4em] text-white">
                Revolutionary AI-Powered Learning
              </span>
              <h1 className="mt-6 max-w-xl font-display text-5xl font-semibold leading-[1.05] text-slate-900 sm:text-6xl">
                Your{' '}
                <span className="bg-gradient-to-r from-[#ff8f4c] via-[#ff7a3c] to-[#f97316] bg-clip-text text-transparent">
                  personalized
                </span>{' '}
                path to mastery
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
                Vidyayathra revolutionizes self-directed learning with AI-generated roadmaps precisely tailored to your goals, skills, and pace. Crafted for ambitious learners who demand structure, efficiency, and total control over their growth.
              </p>

              <ul className="mt-10 grid gap-6 sm:grid-cols-2">
                {heroHighlights.map((item) => (
                  <li key={item.title} className="flex flex-col gap-2 rounded-2xl bg-white/40 p-4 shadow-sm shadow-white/20 backdrop-blur">
                    <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative flex items-center justify-center">
              <Link
                to="/signin"
                className="relative w-full max-w-md overflow-hidden rounded-[32px] border border-white/60 bg-white/80 p-10 shadow-card backdrop-blur-xl transition hover:scale-[1.02]"
              >
                <div className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff8c49] to-[#ff6b3d] text-white shadow-glow">
                    <span className="font-display text-2xl font-semibold">VY</span>
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-semibold text-slate-900">Start Your Journey</h2>
                  <p className="mt-3 text-sm text-slate-500">
                    Sign in to get your personalized learning roadmap
                  </p>
                  <button className="mt-8 flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#ff9554] via-[#ff7b3d] to-[#ff5f37] text-sm font-semibold text-white shadow-glow transition hover:scale-[1.015]">
                    Get Started →
                  </button>
                </div>
              </Link>
            </div>
          </section>

          <section id="journey" className="rounded-[36px] border border-white/70 bg-white/65 p-12 shadow-card backdrop-blur-xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-display text-3xl font-semibold text-slate-900">How Vidyayathra Works</p>
                <p className="mt-3 max-w-2xl text-slate-600">
                  Your personalized learning journey comes together in four simple steps, ensuring you always know what to learn, when, and why it matters.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {journeySteps.map((step) => (
                <article key={step.title} className="group relative overflow-hidden rounded-3xl border border-white/80 bg-white/80 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <span className="badge-gradient absolute right-6 top-6 rounded-full px-4 py-1 text-xs font-semibold text-white">
                    {step.step}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{step.description}</p>
                  <p className="mt-6 rounded-2xl bg-[#fff2e5] p-4 text-sm font-medium text-[#f97316] shadow-inner">
                    {step.example}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section id="catalog" className="space-y-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-display text-3xl font-semibold text-slate-900">Revolutionary Learning Experience</p>
                <p className="mt-2 max-w-3xl text-slate-600">
                  Vidyayathra transforms traditional education through precision-engineered AI roadmaps that evolve as you progress. Choose any focus area and we adapt to your background, preferences, and ambitions.
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {disciplines.map((discipline) => (
                <div key={discipline.category} className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/70 p-6 shadow-card backdrop-blur">
                  <span
                    className={`inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r ${discipline.color} px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-white`}
                  >
                    {discipline.category}
                  </span>
                  <ul className="space-y-2 text-sm font-medium text-slate-600">
                    {discipline.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-[#f97316] to-[#facc15]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[32px] border border-white/70 bg-white/60 p-12 shadow-card backdrop-blur-xl">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="font-display text-3xl font-semibold text-slate-900">Your pace. Your depth. Your perfect learning path.</p>
                <p className="mt-4 text-slate-600">
                  Vidyayathra suggests the ideal roadmap, but you have total control. Expand simple topics into in-depth explorations, condense complex subjects into focused sprints, and modulate difficulty with intuitive controls.
                </p>
              </div>
              <div className="grid gap-4 text-sm text-slate-600">
                {dialSettings.map((dial) => (
                  <div key={dial.label} className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">{dial.label}</p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">{dial.value}</p>
                    <p className="mt-3 text-xs font-medium uppercase tracking-[0.3em] text-[#f97316]">
                      {dial.range[0]} • {dial.range[1]}
                    </p>
                    <div className="mt-4 h-2 w-full rounded-full bg-[#ffe2c8]">
                      <div className="h-2 rounded-full bg-gradient-to-r from-[#ff9554] to-[#ff6b3d]" style={{ width: '72%' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="mentors" className="space-y-10">
            <div className="max-w-xl">
              <p className="font-display text-3xl font-semibold text-slate-900">AI Mentor Chatbots at Every Step</p>
              <p className="mt-3 text-slate-600">
                Never get stuck again. Vidyayathra&apos;s layered mentors understand your learning context and offer precise guidance—from high-level strategy to the moment you need help debugging code.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {mentors.map((mentor) => (
                <div key={mentor.level} className="flex h-full flex-col gap-4 rounded-3xl border border-white/70 bg-white/70 p-6 shadow-card backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#f97316]">{mentor.level}</p>
                  <p className="text-sm leading-relaxed text-slate-600">{mentor.description}</p>
                  <div className="mt-auto rounded-2xl bg-[#fff2e5] p-4 text-sm font-medium text-[#f97316]">
                    {mentor.prompt}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer className="mt-12 border-t border-white/60 pt-8 text-xs text-slate-500">
          <div className="flex flex-col gap-4 text-center sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Vidyayathra Learning. All rights reserved.</p>
            <p>
              Built with care for lifelong learners. Inspired by precise, AI-crafted journeys.
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default Home

