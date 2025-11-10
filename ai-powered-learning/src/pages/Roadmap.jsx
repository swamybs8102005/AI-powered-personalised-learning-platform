import { useNavigate } from 'react-router-dom'
import logoMark from '../assets/vidyayathra-mark.svg'

const roadmapModules = [
  {
    id: 'module-1',
    title: 'Data Structures and Algorithms',
    description: 'Master core data structures and algorithmic thinking for scalable solutions.',
    time: 'Est. Time: 5h',
    badge: 'Required',
    x: 50,
    y: 6,
    width: 32,
    height: 14,
  },
  {
    id: 'module-2',
    title: 'Programming Fundamentals',
    description: 'Strengthen syntax, design patterns, and debugging strategies across languages.',
    time: 'Est. Time: 5h',
    badge: 'Required',
    x: 44,
    y: 20,
    width: 32,
    height: 14,
  },
  {
    id: 'module-3',
    title: 'Advanced System Design',
    description: 'Architect resilient systems with scalability, latency, and reliability in mind.',
    time: 'Est. Time: 5h',
    badge: 'Required',
    x: 54,
    y: 34,
    width: 32,
    height: 14,
  },
  {
    id: 'module-4',
    title: 'Database Management',
    description: 'Model relational and NoSQL databases with indexing, transactions, and tuning.',
    time: 'Est. Time: 5h',
    badge: 'Required',
    x: 46,
    y: 48,
    width: 32,
    height: 14,
  },
  {
    id: 'module-5',
    title: 'DevOps & Continuous Integration',
    description: 'Automate pipelines, configure environments, and monitor deployments continuously.',
    time: 'Est. Time: 5h',
    badge: 'Required',
    x: 54,
    y: 62,
    width: 32,
    height: 14,
  },
  {
    id: 'module-6',
    title: 'Software Testing & QA',
    description: 'Design unit, integration, and end-to-end suites to guarantee software quality.',
    time: 'Est. Time: 5h',
    badge: 'Required',
    x: 45,
    y: 76,
    width: 32,
    height: 14,
  },
  {
    id: 'module-7',
    title: 'Cloud Computing & Deployment',
    description: 'Leverage cloud services, IaC, and orchestration for global-ready releases.',
    time: 'Est. Time: 5h',
    badge: 'Required',
    x: 53,
    y: 90,
    width: 32,
    height: 14,
  },
]

const roadmapConnectors = roadmapModules.slice(0, -1).map((module, index) => ({
  from: module.id,
  to: roadmapModules[index + 1].id,
}))

const getModule = (id) => roadmapModules.find((module) => module.id === id)

const buildPath = (fromId, toId) => {
  const from = getModule(fromId)
  const to = getModule(toId)

  if (!from || !to) return null

  const startX = from.x + from.width / 2
  const startY = from.y + from.height
  const endX = to.x + to.width / 2
  const endY = to.y
  const midY = startY + (endY - startY) * 0.45

  return `M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`
}

const generateAICourseDetails = (userProfile) => {
  const topics = userProfile.preferredTopics || []
  const goal = userProfile.learningGoal || 'your learning goals'
  const level = userProfile.experienceLevel || 'intermediate'

  // Generate course name based on selected topics
  let courseName = 'Full-Stack Engineering Mastery Path'
  if (topics.length > 0) {
    if (topics.includes('Web Development')) {
      courseName = 'Complete Web Development Mastery Program'
    } else if (topics.includes('Data Science')) {
      courseName = 'Data Science & Analytics Comprehensive Course'
    } else if (topics.includes('AI Engineering')) {
      courseName = 'AI Engineering & Machine Learning Bootcamp'
    } else if (topics.includes('Cloud Computing')) {
      courseName = 'Cloud Computing & DevOps Professional Track'
    } else {
      courseName = `${topics[0]} Mastery Program`
    }
  }

  // Generate course description
  const description = `This comprehensive ${level.toLowerCase()} course is designed to help you achieve: ${goal}. Through a structured learning path covering ${topics.length > 0 ? topics.join(', ') : 'essential topics'}, you'll build practical skills and real-world expertise. The curriculum progresses from foundational concepts to advanced implementations, ensuring you develop both theoretical understanding and hands-on experience. By the end of this program, you'll be equipped with the knowledge and confidence to tackle complex challenges in your chosen field.`

  return { courseName, description }
}

const examplePreferences = {
  currentKnowledge: 'I know basic Python programming, HTML, CSS, and have some experience with JavaScript. I understand fundamental programming concepts like variables, functions, and loops.',
  experienceLevel: 'Intermediate',
  learningGoal: 'I want to become a full-stack web developer capable of building modern web applications with React, Node.js, and databases.',
  timeCommitment: '6-10 hours/week',
  preferredTopics: ['Web Development', 'Data Science', 'Cloud Computing'],
}

function Roadmap() {
  const navigate = useNavigate()
  const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}')
  
  // Use example data if no user profile exists
  const displayProfile = Object.keys(userProfile).length > 0 ? userProfile : examplePreferences
  const { courseName, description } = generateAICourseDetails(displayProfile)

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0b0c10] text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18)_0%,rgba(17,17,17,0)_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(37,99,235,0.2)_0%,rgba(17,17,17,0)_65%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-800/60 p-2 shadow-md backdrop-blur">
              <img src={logoMark} alt="Vidyayathra mark" className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight text-white">Vidyayathra</p>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Your Learning Roadmap</p>
            </div>
          </div>
          <nav className="flex items-center gap-4">
            <button
              onClick={() => {
                localStorage.removeItem('userProfile')
                navigate('/')
              }}
              className="rounded-full border border-slate-700/80 bg-slate-800/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-300 transition hover:bg-slate-700/60"
            >
              Sign Out
            </button>
          </nav>
        </header>

        <div className="mt-8 rounded-2xl border border-slate-700/80 bg-slate-800/40 p-6 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-semibold text-white">Your Personalized Roadmap</h1>
              {displayProfile.learningGoal && (
                <p className="mt-2 text-sm text-slate-300">
                  Goal: <span className="font-medium">{displayProfile.learningGoal}</span>
                </p>
              )}
            </div>
            {Object.keys(userProfile).length === 0 && (
              <span className="rounded-full border border-amber-400/40 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-amber-300">
                Example
              </span>
            )}
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-700/80 bg-slate-800/40 p-8 backdrop-blur">
          <h2 className="mb-6 font-display text-xl font-semibold text-white">Your Profile & Preferences</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {displayProfile.currentKnowledge && (
              <div className="rounded-xl border border-slate-600/80 bg-slate-900/60 p-5">
                <div className="mb-2 flex items-center gap-2">
                  <svg className="h-4 w-4 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-[0.35em]">Current Knowledge</label>
                </div>
                <p className="text-sm leading-relaxed text-slate-200">{displayProfile.currentKnowledge}</p>
              </div>
            )}

            {displayProfile.experienceLevel && (
              <div className="rounded-xl border border-slate-600/80 bg-slate-900/60 p-5">
                <div className="mb-2 flex items-center gap-2">
                  <svg className="h-4 w-4 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-[0.35em]">Experience Level</label>
                </div>
                <p className="text-lg font-semibold text-white">{displayProfile.experienceLevel}</p>
              </div>
            )}

            {displayProfile.learningGoal && (
              <div className="rounded-xl border border-slate-600/80 bg-slate-900/60 p-5">
                <div className="mb-2 flex items-center gap-2">
                  <svg className="h-4 w-4 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-[0.35em]">Learning Goal</label>
                </div>
                <p className="text-sm leading-relaxed text-slate-200">{displayProfile.learningGoal}</p>
              </div>
            )}

            {displayProfile.timeCommitment && (
              <div className="rounded-xl border border-slate-600/80 bg-slate-900/60 p-5">
                <div className="mb-2 flex items-center gap-2">
                  <svg className="h-4 w-4 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-[0.35em]">Time Commitment</label>
                </div>
                <p className="text-lg font-semibold text-white">{displayProfile.timeCommitment}</p>
              </div>
            )}
          </div>

          {displayProfile.preferredTopics && displayProfile.preferredTopics.length > 0 && (
            <div className="mt-6 rounded-xl border border-slate-600/80 bg-slate-900/60 p-5">
              <div className="mb-4 flex items-center gap-2">
                <svg className="h-4 w-4 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-[0.35em]">Selected Topics</label>
              </div>
              <div className="flex flex-wrap gap-3">
                {displayProfile.preferredTopics.map((topic, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-300"
                  >
                    <span className="inline-flex h-2 w-2 rounded-full bg-sky-400" />
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <section className="mt-8 rounded-2xl border border-slate-700/80 bg-slate-800/40 p-8 backdrop-blur">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-white">AI-Suggested Course</h2>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300">
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              AI Generated
            </span>
          </div>
          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-400 uppercase tracking-[0.35em]">
                Course Name
              </label>
              <p className="rounded-xl border border-slate-600/80 bg-slate-900/60 px-4 py-3 text-lg font-semibold text-white">
                {courseName}
              </p>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-400 uppercase tracking-[0.35em]">
                Course Description
              </label>
              <p className="rounded-xl border border-slate-600/80 bg-slate-900/60 px-4 py-4 text-sm leading-relaxed text-slate-300">
                {description}
              </p>
            </div>
          </div>
        </section>

        <section className="relative mt-8 w-full rounded-[44px] border border-slate-800/80 bg-[#111318] p-10 shadow-[0_60px_140px_-60px_rgba(29,78,216,0.65)]">
          <div className="relative overflow-hidden rounded-[30px] border border-slate-800/80 bg-[#0f1218]">
            <div className="canvas-grid absolute inset-0 opacity-60" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.15)_0%,transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.12)_0%,transparent_70%)]" />

            <div className="relative h-[1080px] w-full">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 110" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="flow-line" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#60a5fa" />
                    <stop offset="1" stopColor="#38bdf8" />
                  </linearGradient>
                  <marker
                    id="arrow-head"
                    markerWidth="6"
                    markerHeight="6"
                    refX="5"
                    refY="3"
                    orient="auto"
                    markerUnits="strokeWidth"
                  >
                    <path d="M0,0 L6,3 L0,6 Z" fill="#60a5fa" />
                  </marker>
                </defs>
                {roadmapConnectors.map(({ from, to }) => {
                  const path = buildPath(from, to)
                  if (!path) return null
                  return (
                    <path
                      key={`${from}-${to}`}
                      d={path}
                      fill="none"
                      stroke="url(#flow-line)"
                      strokeWidth="0.9"
                      markerEnd="url(#arrow-head)"
                      opacity="0.9"
                    />
                  )
                })}
              </svg>

              {roadmapModules.map((module) => (
                <div
                  key={module.id}
                  className="card-glow absolute flex flex-col gap-4 rounded-[26px] border border-[#1d2a44] bg-[#131720]/95 px-6 py-6 shadow-neon backdrop-blur-xl"
                  style={{
                    left: `${module.x}%`,
                    top: `${module.y}%`,
                    width: `${module.width}%`,
                    transform: 'translateX(-50%)',
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-white">{module.title}</h3>
                    <span className="rounded-full border border-sky-400/40 bg-sky-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-sky-300">
                      {module.badge}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300">{module.description}</p>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                    <span className="flex items-center gap-2">
                      <span className="inline-flex h-2 w-2 rounded-full bg-sky-400" />
                      {module.time}
                    </span>
                    <span className="uppercase tracking-[0.35em] text-slate-500">Core</span>
                  </div>
                </div>
              ))}

              <div className="absolute bottom-8 left-8 grid gap-3 rounded-2xl border border-slate-700/70 bg-[#11151d]/90 p-3 shadow-[0_20px_60px_-30px_rgba(37,99,235,0.55)] backdrop-blur">
                {['+', '−', '↻'].map((symbol) => (
                  <button
                    key={symbol}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-[#141a24] text-base font-semibold text-slate-300 transition hover:border-sky-400/60 hover:text-white"
                  >
                    {symbol}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Roadmap

