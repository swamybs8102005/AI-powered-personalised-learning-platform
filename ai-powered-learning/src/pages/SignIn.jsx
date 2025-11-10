import { useNavigate } from 'react-router-dom'
import logoMark from '../assets/vidyayathra-mark.svg'

function SignIn() {
  const navigate = useNavigate()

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

          <button className="hidden items-center gap-2 rounded-full border border-white/60 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-500 shadow-card backdrop-blur lg:flex">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#f97316] to-[#facc15] shadow-[0_0_12px_rgba(249,115,22,0.55)]" />
            Light Mode
          </button>
        </header>

        <main className="mt-12 flex flex-1 items-center justify-center">
          <div className="relative w-full max-w-md">
            <div className="absolute -top-24 right-10 hidden h-24 w-24 rounded-full bg-gradient-to-br from-[#ffe3c2] to-[#ffc285] opacity-70 blur-2xl lg:block" />
            <div className="relative overflow-hidden rounded-[32px] border border-white/60 bg-white/80 p-10 shadow-card backdrop-blur-xl">
              <div className="absolute inset-y-0 right-0 w-[160px] bg-gradient-to-b from-transparent via-[#fff1df]/70 to-transparent opacity-60" />
              <div className="relative">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff8c49] to-[#ff6b3d] text-white shadow-glow">
                  <span className="font-display text-2xl font-semibold">VY</span>
                </div>
                <h2 className="mt-6 text-center font-display text-3xl font-semibold text-slate-900">Sign in to Vidyayathra</h2>
                <p className="mt-3 text-center text-sm text-slate-500">
                  Access the roadmap crafted for your learning journey
                </p>

                <button className="mt-10 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white/90 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-white">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                    <path
                      d="M21.6 12.227c0-.642-.058-1.26-.166-1.853H12v3.506h5.382a4.6 4.6 0 0 1-2 3.016v2.51h3.226c1.888-1.738 2.972-4.299 2.972-7.18Z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 22c2.7 0 4.964-.894 6.618-2.594l-3.226-2.509c-.896.602-2.046.956-3.392.956-2.609 0-4.82-1.763-5.61-4.13H3.03v2.588A9.996 9.996 0 0 0 12 22Z"
                      fill="#34A853"
                    />
                    <path
                      d="M6.39 13.723A5.99 5.99 0 0 1 6.08 12c0-.599.103-1.181.309-1.723V7.689H3.03A9.996 9.996 0 0 0 2 12c0 1.607.384 3.126 1.03 4.311l3.36-2.588Z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 6.255c1.467 0 2.784.504 3.822 1.492l2.867-2.867C16.961 2.986 14.7 2 12 2 8.23 2 4.969 4.19 3.03 7.689L6.39 10.3C7.18 7.934 9.39 6.255 12 6.255Z"
                      fill="#EA4335"
                    />
                  </svg>
                  Continue with Google
                </button>

                <div className="mt-8 flex items-center gap-4">
                  <span className="card-divider h-px flex-1" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-400">
                    Or continue with email
                  </span>
                  <span className="card-divider h-px flex-1" />
                </div>

                <form className="mt-8 space-y-5" onSubmit={(e) => {
                  e.preventDefault()
                  navigate('/onboarding')
                }}>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                      Email
                    </label>
                    <input type="email" placeholder="your.email@example.com" className="input-field" required />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                      <span>Password</span>
                      <a className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f97316] hover:text-[#fb923c]" href="#">
                        Forgot?
                      </a>
                    </label>
                    <input type="password" placeholder="••••••••" className="input-field" required />
                  </div>

                  <button
                    type="submit"
                    className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#ff9554] via-[#ff7b3d] to-[#ff5f37] text-sm font-semibold text-white shadow-glow transition hover:scale-[1.015] focus:outline-none"
                  >
                    Sign In
                  </button>
                </form>

                <p className="mt-6 text-center text-xs text-slate-500">
                  Don&apos;t have an account?{' '}
                  <a href="#" className="font-semibold text-[#f97316] hover:text-[#fb923c]">
                    Sign up
                  </a>
                </p>
                <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-400">
                  By continuing, you agree to our{' '}
                  <a href="#" className="font-medium text-[#f97316] hover:text-[#fb923c]">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="font-medium text-[#f97316] hover:text-[#fb923c]">
                    Privacy Policy
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default SignIn

