import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logoMark from '../assets/vidyayathra-mark.svg'

function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    currentKnowledge: '',
    learningGoal: '',
    experienceLevel: '',
    timeCommitment: '',
    preferredTopics: [],
  })

  const experienceLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert']
  const timeOptions = ['1-2 hours/week', '3-5 hours/week', '6-10 hours/week', '10+ hours/week']
  const topicOptions = [
    'Web Development',
    'Data Science',
    'AI Engineering',
    'Cybersecurity',
    'Mobile Development',
    'Cloud Computing',
    'DevOps',
    'Machine Learning',
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
    } else {
      // Save to localStorage or send to API
      localStorage.setItem('userProfile', JSON.stringify(formData))
      navigate('/roadmap')
    }
  }

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleTopicToggle = (topic) => {
    setFormData((prev) => ({
      ...prev,
      preferredTopics: prev.preferredTopics.includes(topic)
        ? prev.preferredTopics.filter((t) => t !== topic)
        : [...prev.preferredTopics, topic],
    }))
  }

  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-48 -left-32 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-[#ffe6c6] via-[#ffd1a6] to-[#ffb070] opacity-70 blur-3xl" />
        <div className="absolute -bottom-48 right-[-140px] h-[540px] w-[540px] rounded-full bg-gradient-to-br from-[#ffeccf] via-[#ffd298] to-[#ff8d4d] opacity-40 blur-3xl" />
        <div className="absolute inset-0 bg-subtle-grid opacity-60" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 py-10 lg:px-8">
        <header className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/70 bg-white/90 p-2 shadow-md backdrop-blur">
            <img src={logoMark} alt="Vidyayathra mark" className="h-full w-full object-contain" />
          </div>
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-slate-900">Vidyayathra</p>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">AI Learning Journeys</p>
          </div>
        </header>

        <main className="mt-12 flex flex-1 items-center justify-center">
          <div className="w-full max-w-2xl">
            <div className="mb-8">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Step {step} of 3</span>
                <span>{Math.round((step / 3) * 100)}%</span>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-[#ff9554] to-[#ff6b3d] transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-[32px] border border-white/60 bg-white/80 p-10 shadow-card backdrop-blur-xl">
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-3xl font-semibold text-slate-900">Tell us about your current knowledge</h2>
                    <p className="mt-2 text-slate-600">Help us understand where you're starting from.</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        What do you currently know? (e.g., "I know basic Python and HTML")
                      </label>
                      <textarea
                        value={formData.currentKnowledge}
                        onChange={(e) => handleInputChange('currentKnowledge', e.target.value)}
                        placeholder="Describe your current skills and knowledge..."
                        className="input-field min-h-[120px] resize-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">Experience Level</label>
                      <div className="grid grid-cols-2 gap-3">
                        {experienceLevels.map((level) => (
                          <button
                            key={level}
                            type="button"
                            onClick={() => handleInputChange('experienceLevel', level)}
                            className={`rounded-xl border p-4 text-sm font-semibold transition ${
                              formData.experienceLevel === level
                                ? 'border-[#f97316] bg-[#fff2e5] text-[#f97316]'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-3xl font-semibold text-slate-900">What do you want to achieve?</h2>
                    <p className="mt-2 text-slate-600">Describe your learning goals and aspirations.</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        What do you want to learn? (e.g., "I want to become a full-stack developer")
                      </label>
                      <textarea
                        value={formData.learningGoal}
                        onChange={(e) => handleInputChange('learningGoal', e.target.value)}
                        placeholder="Describe your learning goals..."
                        className="input-field min-h-[120px] resize-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">Time Commitment</label>
                      <div className="grid grid-cols-2 gap-3">
                        {timeOptions.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => handleInputChange('timeCommitment', time)}
                            className={`rounded-xl border p-4 text-sm font-semibold transition ${
                              formData.timeCommitment === time
                                ? 'border-[#f97316] bg-[#fff2e5] text-[#f97316]'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-3xl font-semibold text-slate-900">Select your interests</h2>
                    <p className="mt-2 text-slate-600">Choose topics you're interested in learning.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {topicOptions.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => handleTopicToggle(topic)}
                        className={`rounded-xl border p-4 text-sm font-semibold transition ${
                          formData.preferredTopics.includes(topic)
                            ? 'border-[#f97316] bg-[#fff2e5] text-[#f97316]'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex items-center justify-between">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  className="ml-auto flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff9554] via-[#ff7b3d] to-[#ff5f37] px-8 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02]"
                >
                  {step === 3 ? 'Generate Roadmap' : 'Continue'}
                  <span>→</span>
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Onboarding

