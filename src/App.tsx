import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths = {
  check: 'M5 12l4 4L19 6', logo: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM7.5 12l3 3 6-6',
  home: 'm3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm6 11v-7h6v7',
  tasks: 'M9 5H5v16h14V5h-4M9 3h6v4H9zm0 10 2 2 4-4', plus: 'M12 5v14M5 12h14',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2',
  right: 'M4 12h15m-6-6 6 6-6 6', back: 'M20 12H5m6-6-6 6 6 6', chevron: 'm9 18 6-6-6-6',
  calendar: 'M8 3v4m8-4v4M4 10h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z',
  eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  search: 'm21 21-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  math: 'M3 20h18L3 3v17Zm4-3h7l-7-7v7Z', physics: 'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 15h8',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18', book: 'M12 5v15m0-15C9 3 5 3 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-7-1-10 1Z',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0',
  moon: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z', info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10v1',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  exit: 'M10 4H4v16h6m-1-8h12m-4-4 4 4-4 4',
} as const
type Glyph = keyof typeof paths
function Icon({ name, size = 20 }: { name: Glyph; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name]} /></svg>
}

const subjects = { Mathematics: 'math', Physics: 'physics', 'Computer Science': 'code', English: 'book' } as const
type Subject = keyof typeof subjects
const priorities = ['Low', 'Medium', 'High'] as const
type Priority = typeof priorities[number]
type Screen = 'splash' | 'login' | 'register' | 'home' | 'tasks' | 'add' | 'details' | 'profile'
type Task = { id: number; title: string; subject: Subject; description: string; due: string; priority: Priority; completed: boolean }
const localDate = (offset = 0) => {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
const readableDate = (value: string) => new Date(`${value}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
const initialTasks = (): Task[] => [
  { id: 1, title: 'Complete Mathematics Assignment', subject: 'Mathematics', due: localDate(1), priority: 'High', completed: false, description: 'Solve exercises 4.1 to 4.6 on integration and submit before class.' },
  { id: 2, title: 'Read Chapter 5 – Physics', subject: 'Physics', due: localDate(3), priority: 'Medium', completed: false, description: 'Read Chapter 5 on Newton’s laws and note the key formulas.' },
  { id: 3, title: 'Prepare Computer Science Notes', subject: 'Computer Science', due: localDate(5), priority: 'Medium', completed: false, description: 'Summarise arrays, stacks and queues with one example each.' },
  { id: 4, title: 'Revise English Grammar', subject: 'English', due: localDate(-1), priority: 'Low', completed: true, description: 'Revise tenses and articles using the practice worksheet.' },
]
const blankTask = (): Task => ({ id: 0, title: '', subject: 'Mathematics', description: '', due: localDate(), priority: 'Medium', completed: false })
const primary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-lilac disabled:text-brand'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-lilac px-5 py-3 text-sm font-semibold text-brand hover:bg-[#e5e1ff]'
const danger = 'inline-flex min-h-12 items-center justify-center rounded-xl border border-[#edb7bf] px-5 py-3 text-sm font-semibold text-[#a62e46] hover:bg-[#fff1f3]'
const link = 'inline-flex min-h-11 items-center gap-1 font-semibold text-brand hover:underline'
const field = 'min-h-12 w-full min-w-0 rounded-xl border border-line bg-canvas px-3.5 py-3 text-sm text-ink placeholder:text-muted focus:border-brand'
const panel = 'rounded-2xl border border-line bg-white shadow-[0_3px_12px_#29255306]'
const tags = { High: 'bg-[#fce9ee] text-[#9d2945]', Medium: 'bg-[#fff0e2] text-[#8a481b]', Low: 'bg-[#e5f5ec] text-[#207047]' }

function Brand({ inverse = false }: { inverse?: boolean }) {
  return <div className={`inline-flex items-center gap-3 text-xl font-bold tracking-[-0.04em] ${inverse ? 'text-white' : 'text-ink'}`}><span className={`grid size-10 place-items-center rounded-xl ${inverse ? 'bg-white text-brand' : 'bg-brand text-white'}`}><Icon name="logo" size={24} /></span>Dailytrack</div>
}

function StudyArt() {
  return <svg aria-hidden="true" viewBox="0 0 530 450" className="w-full overflow-visible" fill="none">
    <defs>
      <linearGradient id="sheet" x1="174" y1="52" x2="362" y2="363" gradientUnits="userSpaceOnUse"><stop stopColor="white" /><stop offset="1" stopColor="#EEECFF" /></linearGradient>
      <linearGradient id="orbit" x1="60" y1="82" x2="421" y2="379" gradientUnits="userSpaceOnUse"><stop stopColor="#DED8FF" /><stop offset="1" stopColor="#A396FF" stopOpacity=".15" /></linearGradient>
      <filter id="paper-shadow" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="18" stdDeviation="19" floodColor="#231465" floodOpacity=".35" /></filter>
    </defs>
    <circle cx="270" cy="221" r="181" fill="#A592FF" fillOpacity=".19" /><circle cx="270" cy="221" r="180.5" stroke="#DDD5FF" strokeOpacity=".45" />
    <circle cx="270" cy="221" r="151" stroke="#DDD5FF" strokeOpacity=".38" strokeDasharray="3 7" />
    <ellipse cx="263" cy="235" rx="245" ry="111" transform="rotate(-23 263 235)" stroke="url(#orbit)" />
    <path d="M90 102v30m-15-15h30M452 281v34m-17-17h34" stroke="#E2DBFF" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="112" cy="343" r="5" fill="#CABEFD" /><circle cx="435" cy="122" r="4" fill="#F4DDFF" /><circle cx="165" cy="47" r="4" fill="#BAAAFD" /><circle cx="365" cy="393" r="5" fill="#D6CAFF" />
    <rect x="170" y="75" width="210" height="281" rx="25" transform="rotate(12 170 75)" fill="#A99AFF" stroke="#D9D0FF" />
    <g transform="rotate(-9 265 221)" filter="url(#paper-shadow)">
      <rect x="155" y="76" width="220" height="288" rx="24" fill="url(#sheet)" />
      <path d="M155 100c0-13 11-24 24-24h172c13 0 24 11 24 24v54H155z" fill="#DEDAFF" />
      <path d="M196 69v25m137-25v25" stroke="#7161EB" strokeWidth="8" strokeLinecap="round" />
      <rect x="181" y="112" width="115" height="10" rx="5" fill="#5344D2" /><rect x="181" y="132" width="64" height="5" rx="2.5" fill="#9388eb" />
      {[0, 1, 2].map((item) => <g key={item} transform={`translate(0 ${item * 52})`}>
        <rect x="178" y="171" width="173" height="42" rx="10" fill={item === 0 ? '#E8E5FF' : 'white'} />
        <rect x="188" y="182" width="20" height="20" rx="6" fill={item === 0 ? '#6555e8' : '#eeebff'} />
        {item === 0 && <path d="m193 192 3 3 7-7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
        <rect x="218" y="184" width={item === 1 ? 99 : 82} height="6" rx="3" fill="#77709e" /><rect x="218" y="196" width="47" height="4" rx="2" fill="#b0a9cd" />
      </g>)}
      <rect x="179" y="336" width="74" height="6" rx="3" fill="#c5bcff" />
    </g>
    <g transform="rotate(11 397 153)" filter="url(#paper-shadow)"><rect x="365" y="120" width="72" height="66" rx="19" fill="#d9f8e9" /><circle cx="401" cy="153" r="17" stroke="#28785a" strokeWidth="2.5" /><path d="m393 153 5 5 10-11" stroke="#28785a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>
    <g transform="rotate(12 134 302)" filter="url(#paper-shadow)"><rect x="104" y="273" width="62" height="62" rx="17" fill="#FFF0D9" /><path d="M135 287v34m-17-17h34m-29-12 24 24m0-24-24 24" stroke="#B36529" strokeWidth="2.5" strokeLinecap="round" /></g>
  </svg>
}

function Hero({ splash = false }: { splash?: boolean }) {
  return <div className={`relative isolate flex flex-col overflow-hidden bg-[linear-gradient(145deg,#4c38c7_0%,#5945da_56%,#6a54e5_100%)] text-white ${splash ? 'min-h-[310px] px-6 pt-7 sm:min-h-[390px] lg:min-h-[648px] lg:px-10 lg:pt-9' : 'hidden p-9 lg:flex'}`}>
    <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-36 -z-10 size-100 rounded-full border border-white/20 bg-white/5" />
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-62 -left-40 -z-10 size-120 rounded-full border border-white/20 bg-white/5" />
    <Brand inverse />
    <div className={`mx-auto flex w-full flex-1 items-center justify-center ${splash ? 'max-w-[435px] lg:max-w-[520px]' : 'max-w-[390px]'}`}><StudyArt /></div>
    <div className={`items-center justify-between gap-4 border-t border-white/35 py-5 text-sm text-white ${splash ? 'hidden lg:flex' : 'flex'}`}><span className="inline-flex items-center gap-2"><Icon name="book" size={17} /> Your study companion</span><span>Dailytrack</span></div>
  </div>
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block space-y-1.5 text-sm font-medium">{label}{children}</label>
}

function PageTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return <header className="mb-6 flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><h1 tabIndex={-1} className="text-2xl font-bold tracking-[-0.04em] sm:text-[32px]">{title}</h1>{subtitle && <p className="mt-1 text-sm leading-relaxed text-muted">{subtitle}</p>}</div>{action}</header>
}

function SubjectIcon({ subject }: { subject: Subject }) {
  return <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lilac text-brand"><Icon name={subjects[subject]} /></span>
}

function Badge({ children, color }: { children: ReactNode; color: string }) {
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${color}`}>{children}</span>
}

function TaskCard({ task, onOpen, compact = false }: { task: Task; onOpen: () => void; compact?: boolean }) {
  return <button onClick={onOpen} className={`${panel} flex w-full min-w-0 items-center gap-3 p-3.5 text-left hover:border-brand/50 sm:p-4`}>
    <SubjectIcon subject={task.subject} />
    <div className="min-w-0 flex-1">
      <p className={`break-words text-sm font-semibold ${task.completed ? 'text-muted line-through' : ''}`}>{task.title}</p>
      <p className="mt-1 text-sm text-muted">{!compact && <>{task.subject} <span aria-hidden="true">·</span> </>}Due {readableDate(task.due)}</p>
      {!compact && <div className="mt-2 flex flex-wrap gap-1.5"><Badge color={tags[task.priority]}>{task.priority}</Badge><Badge color={task.completed ? tags.Low : 'bg-canvas text-muted'}>{task.completed && <Icon name="check" size={13} />}{task.completed ? 'Completed' : 'Pending'}</Badge></div>}
    </div>
    {compact ? <Badge color={tags[task.priority]}>{task.priority}</Badge> : <Icon name="chevron" size={17} />}
  </button>
}

const navigation = [
  { screen: 'home', title: 'Home', icon: 'home' },
  { screen: 'tasks', title: 'My Tasks', icon: 'tasks' },
  { screen: 'add', title: 'Add Task', icon: 'plus' },
  { screen: 'profile', title: 'Profile', icon: 'user' },
] as const

function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return <dialog ref={ref} aria-labelledby="modal-title" onCancel={(event) => { event.preventDefault(); close() }} className="m-auto w-[calc(100%-2rem)] max-w-[430px] rounded-2xl border border-line bg-white p-6 text-ink shadow-2xl backdrop:bg-[#20243a]/55">
    <h2 className="mb-3 text-xl font-bold" id="modal-title">{title}</h2>{children}
  </dialog>
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash')
  const [tasks, setTasks] = useState(initialTasks)
  const [profile, setProfile] = useState({ name: 'Aarav Patel', email: 'aarav@dailytrack.app' })
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'All' | 'Pending' | 'Completed'>('All')
  const [selected, setSelected] = useState<number | null>(null)
  const [previous, setPrevious] = useState<Screen>('tasks')
  const [detailBack, setDetailBack] = useState<Screen>('tasks')
  const [draft, setDraft] = useState(blankTask)
  const [modal, setModal] = useState<'delete' | 'editProfile' | 'notifications' | 'theme' | 'about' | 'forgot' | null>(null)
  const [dark, setDark] = useState(false)
  const [reminders, setReminders] = useState(true)
  const [alerts, setAlerts] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const main = useRef<HTMLElement>(null)
  const focused = useRef(false)
  const current = tasks.find((task) => task.id === selected)
  const completed = tasks.filter((task) => task.completed).length
  const deadlines = tasks.filter((task) => !task.completed).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 2)
  const displayed = tasks.filter((task) => (filter === 'All' || task.completed === (filter === 'Completed')) && `${task.title} ${task.subject}`.toLowerCase().includes(query.trim().toLowerCase()))

  useEffect(() => {
    if (!focused.current) { focused.current = true; return }
    window.scrollTo(0, 0)
    main.current?.querySelector('h1')?.focus({ preventScroll: true })
  }, [screen])

  function go(next: Screen) { setError(''); setShowPassword(false); setScreen(next) }
  function newTask() { if (screen !== 'add') { setPrevious(screen); setDraft(blankTask()); go('add') } }
  function openTask(task: Task) { setSelected(task.id); setDetailBack(screen); go('details') }
  function saveTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.title.trim()) { setError('Enter a task title.'); return }
    const task = { ...draft, title: draft.title.trim(), id: draft.id || Date.now() }
    setTasks((old) => draft.id ? old.map((item) => item.id === task.id ? task : item) : [...old, task])
    setFilter('All'); setQuery('')
    go(draft.id ? 'details' : 'tasks')
  }
  function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    if (screen === 'register' && values.get('password') !== values.get('confirm')) { setError('The passwords don’t match.'); return }
    const email = String(values.get('email'))
    const name = String(values.get('name') ?? '').trim()
    if (screen === 'register' && !name) { setError('Enter your full name.'); return }
    if (screen === 'register') setProfile({ name, email })
    else if (email !== 'student@dailytrack.app') setProfile((old) => ({ ...old, email }))
    go('home')
  }

  if (screen === 'splash' || screen === 'login' || screen === 'register') {
    const splash = screen === 'splash'
    const register = screen === 'register'
    return <main ref={main} className="flex min-h-dvh items-center justify-center bg-[#f0eefb] sm:p-6 lg:p-10">
      <div className={`grid w-full overflow-hidden bg-white sm:rounded-[28px] sm:border sm:border-line sm:shadow-[0_24px_75px_#30256520] ${splash ? 'max-w-[550px] lg:max-w-[1120px] lg:grid-cols-[1.08fr_1fr]' : 'max-w-[520px] lg:min-h-[670px] lg:max-w-[1000px] lg:grid-cols-[.94fr_1.06fr]'}`}>
        <Hero splash={splash} />
        <div className={`flex flex-col justify-center ${splash ? 'px-6 py-9 sm:px-10 lg:px-[clamp(2.5rem,5vw,5.25rem)]' : 'px-6 py-9 sm:px-12 lg:px-14'}`}>
          {splash ? <>
            <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-lilac px-3.5 py-2 text-xs font-semibold tracking-[0.12em] text-brand uppercase"><span className="size-1.5 rounded-full bg-brand" /> Study planner</span>
            <h1 tabIndex={-1} className="text-[clamp(2rem,4.8vw,3.65rem)] leading-[1.13] font-bold tracking-[-0.065em] text-ink">Organize your study.<br className="hidden lg:block" /> <span className="text-brand">Achieve your goals.</span></h1>
            <p className="mt-5 max-w-[350px] text-sm leading-7 text-muted sm:text-base">Keep track of assignments, plan your study sessions, and stay ahead of every deadline.</p>
            <button className={`${primary} mt-8 w-full justify-between px-5 sm:max-w-[350px]`} onClick={() => go('login')}>Get Started <Icon name="right" size={18} /></button>
            <div className="mt-5 flex flex-wrap items-center gap-x-2 text-sm text-muted">Already have an account? <button className={link} onClick={() => go('login')}>Login</button></div>
          </> : <>
            <div className="mb-5"><Brand /></div>
            <PageTitle title={register ? 'Create Your Account' : 'Welcome Back!'} subtitle={register ? 'Start organizing your study routine today.' : 'Continue your learning journey with Dailytrack.'} />
            <form key={screen} onSubmit={authenticate} className="grid gap-3.5">
              {register && <Field label="Full name"><input className={field} name="name" autoComplete="name" defaultValue="Aarav Patel" required /></Field>}
              <Field label="Email address"><input className={field} name="email" autoComplete="email" type="email" defaultValue={register ? 'aarav@dailytrack.app' : 'student@dailytrack.app'} required /></Field>
              <label htmlFor="password" className="-mb-2 text-sm font-medium">Password</label>
              <div className="relative"><input id="password" className={`${field} pr-13`} name="password" autoComplete={register ? 'new-password' : 'current-password'} type={showPassword ? 'text' : 'password'} defaultValue="password123" required /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-xl text-muted"><Icon name="eye" /></button></div>
              {register ? <Field label="Confirm password"><input className={field} name="confirm" autoComplete="new-password" type="password" defaultValue="password123" required /></Field> : <button type="button" className={`${link} -my-2 justify-self-end text-sm`} onClick={() => setModal('forgot')}>Forgot Password?</button>}
              {error && <p role="alert" className="text-sm text-[#a62e46]">{error}</p>}
              <button className={`${primary} mt-1`} type="submit">{register ? 'Register' : 'Login'} <Icon name="right" size={18} /></button>
            </form>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 text-center text-sm text-muted">{register ? 'Already have an account?' : 'Don’t have an account?'} <button className={link} onClick={() => go(register ? 'login' : 'register')}>{register ? 'Login' : 'Create New Account'}</button></div>
            <p className="mt-2 text-center text-sm text-muted">Prototype only. No account is created or verified.</p>
          </>}
        </div>
      </div>
      {modal === 'forgot' && <Modal title="Forgot Password?" close={() => setModal(null)}><p className="mb-5 text-sm leading-relaxed text-muted">This prototype doesn’t send reset emails. Use the prefilled demo details to continue.</p><button autoFocus className={primary} onClick={() => setModal(null)}>Back to Login</button></Modal>}
    </main>
  }

  return <div className={`min-h-dvh bg-canvas text-ink ${dark ? '[--color-white:#222139] [--color-canvas:#19182c] [--color-ink:#f2efff] [--color-muted:#c9c4e2] [--color-brand:#4635bd] [--color-brand-dark:#38279f] [--color-line:#3b3954] [&_.text-brand]:text-[#c8bdff] [&_.bg-lilac]:bg-[#342961] [&_.bg-white]:bg-[#222139] [&_.bg-brand]:text-[#fff]' : ''}`}>
    <div className="mx-auto flex min-h-dvh max-w-[1520px]">
      <aside className="hidden w-[235px] shrink-0 flex-col border-r border-line bg-white p-5 lg:flex"><Brand /><p className="mt-2 mb-9 text-sm text-muted">Study planner</p>
        <nav aria-label="Main navigation" className="grid gap-2">{navigation.map((item) => <button key={item.screen} aria-current={screen === item.screen ? 'page' : undefined} onClick={() => item.screen === 'add' ? newTask() : go(item.screen)} className={`flex min-h-12 items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold ${screen === item.screen ? 'bg-lilac text-brand' : 'text-muted hover:bg-canvas'}`}><Icon name={item.icon} />{item.title}</button>)}</nav>
        <p className="mt-auto pt-8 text-sm text-muted">Local prototype</p>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 border-b border-line bg-white px-4 py-3 sm:px-7 lg:hidden"><Brand /><button className="grid size-11 place-items-center rounded-full bg-lilac text-brand" aria-label="Open profile" onClick={() => go('profile')}><Icon name="user" /></button></div>
        <main ref={main} className="mx-auto w-full max-w-[1100px] flex-1 px-4 pt-6 pb-26 sm:px-8 sm:pt-9 lg:px-10 lg:pb-10">
          {screen === 'home' && <>
            <PageTitle title={`Hello, ${profile.name === 'Aarav Patel' ? 'Student' : profile.name.split(' ')[0]}!`} subtitle="Ready to achieve your goals today?" action={<button className={primary} onClick={newTask}><Icon name="plus" /> Add Task</button>} />
            <p className="mb-4 flex items-center gap-2 text-sm font-medium text-brand"><Icon name="calendar" size={18} />{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">{[{ label: 'Total Tasks', count: tasks.length, color: 'bg-[#eae6ff] text-[#4837b2]', icon: 'tasks' }, { label: 'Completed', count: completed, color: tags.Low, icon: 'check' }, { label: 'Pending', count: tasks.length - completed, color: tags.Medium, icon: 'clock' }].map((stat) => <div key={stat.label} className={`${stat.color} rounded-2xl p-2.5 sm:p-5`}><div className="mb-1 flex items-center justify-between gap-1"><span className="text-2xl font-bold sm:text-3xl">{stat.count}</span><span className="hidden sm:inline"><Icon name={stat.icon as Glyph} /></span></div><p className="text-sm font-medium">{stat.label}</p></div>)}</div>
            <div className="mt-6 grid gap-5 xl:grid-cols-2">
              <section className={`${panel} p-4 sm:p-5`}><h2 className="mb-4 flex min-h-11 items-center text-lg font-semibold">Today’s Schedule</h2><div className="space-y-2.5">{([{ title: 'Mathematics revision', subject: 'Mathematics', time: '4:00 PM – 5:00 PM' }, { title: 'Computer Science lab notes', subject: 'Computer Science', time: '6:30 PM – 7:30 PM' }] as const).map((item) => <div key={item.title} className="flex items-center gap-3 rounded-xl bg-canvas p-3"><SubjectIcon subject={item.subject} /><div><p className="text-sm font-semibold">{item.title}</p><p className="mt-1 text-sm text-muted">{item.time}</p></div></div>)}</div></section>
              <section className={`${panel} p-4 sm:p-5`}><div className="mb-4 flex flex-wrap items-center justify-between gap-x-2"><h2 className="text-lg font-semibold">Upcoming Deadlines</h2><button className={`${link} text-sm`} onClick={() => go('tasks')}>View All <Icon name="chevron" size={16} /></button></div><div className="space-y-2.5">{deadlines.length ? deadlines.map((task) => <TaskCard key={task.id} task={task} compact onOpen={() => openTask(task)} />) : <p className="text-sm text-muted">No pending deadlines.</p>}</div></section>
            </div>
          </>}
          {screen === 'tasks' && <>
            <PageTitle title="My Tasks" subtitle="Manage your daily study activities." action={<button className={primary} onClick={newTask}><Icon name="plus" /> Add Task</button>} />
            <div className="relative max-w-[460px]"><span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted"><Icon name="search" /></span><input type="search" aria-label="Search tasks" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks" className={`${field} bg-white pl-11`} /></div>
            <div aria-label="Filter tasks" role="group" className="my-4 flex flex-wrap gap-2">{(['All', 'Pending', 'Completed'] as const).map((item) => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)} className={`min-h-11 rounded-full px-3.5 text-sm font-semibold ${filter === item ? 'bg-brand text-white' : 'border border-line bg-white text-muted hover:bg-lilac'}`}>{item}</button>)}</div>
            <p aria-live="polite" className="mb-2 text-sm text-muted">{displayed.length} {displayed.length === 1 ? 'task' : 'tasks'}</p>
            <div className="grid gap-3 md:grid-cols-2">{displayed.map((task) => <TaskCard task={task} key={task.id} onOpen={() => openTask(task)} />)}</div>
            {!displayed.length && <div className={`${panel} p-6 text-sm text-muted`}>No matching tasks. Try a different search or filter, or add a new task.</div>}
          </>}
          {screen === 'add' && <div className="max-w-[690px]">
            <button className={`${link} mb-3 text-sm`} onClick={() => go(previous)}><Icon name="back" /> Back</button>
            <PageTitle title={draft.id ? 'Edit Task' : 'Add New Task'} subtitle={draft.id ? 'Update your study task.' : 'Create a new study task.'} />
            <form className={`${panel} grid gap-4 p-4 sm:p-6`} onSubmit={saveTask}>
              <Field label="Task title"><input className={field} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="e.g. Finish Chemistry lab report" required /></Field>
              <Field label="Subject"><select className={field} value={draft.subject} onChange={(event) => setDraft({ ...draft, subject: event.target.value as Subject })}>{Object.keys(subjects).map((subject) => <option key={subject}>{subject}</option>)}</select></Field>
              <Field label="Description"><textarea rows={3} className={field} value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} placeholder="What needs to be done?" /></Field>
              <Field label="Due date"><input type="date" className={field} value={draft.due} onChange={(event) => setDraft({ ...draft, due: event.target.value })} required /></Field>
              <fieldset><legend className="mb-1.5 text-sm font-medium">Priority</legend><div className="grid grid-cols-3 gap-2">{priorities.map((priority) => <label key={priority} className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-1 text-sm font-semibold focus-within:outline-2 focus-within:outline-offset-2 ${draft.priority === priority ? 'border-brand bg-lilac text-brand' : 'border-line text-muted'}`}><input className="sr-only" type="radio" name="priority" checked={draft.priority === priority} onChange={() => setDraft({ ...draft, priority })} />{priority}</label>)}</div></fieldset>
              {error && <p role="alert" className="text-sm text-[#a62e46]">{error}</p>}
              <div className="mt-1 grid gap-2 sm:grid-cols-2"><button type="submit" className={primary}>Save Task</button><button type="button" className={secondary} onClick={() => go(previous)}>Cancel</button></div>
            </form>
          </div>}
          {screen === 'details' && current && <div className="max-w-[690px]">
            <button className={`${link} mb-3 text-sm`} onClick={() => go(detailBack)}><Icon name="back" /> Back</button><PageTitle title="Task Details" />
            <section className={`${panel} p-4 sm:p-6`}><h2 className="mb-4 break-words text-xl font-semibold">{current.title}</h2>
              <div className="flex items-center gap-3 rounded-xl bg-canvas p-3"><SubjectIcon subject={current.subject} /><div><p className="text-sm text-muted">Subject</p><p className="text-sm font-semibold">{current.subject}</p></div></div>
              <dl className="my-5 space-y-3 text-sm">
                <div><dt className="mb-1 text-muted">Description</dt><dd className="whitespace-pre-wrap break-words">{current.description || 'No description added.'}</dd></div>
                <div className="flex items-center justify-between gap-2 border-t border-line pt-3"><dt className="flex items-center gap-2 text-muted"><Icon name="calendar" size={17} /> Due date</dt><dd className="font-semibold">{readableDate(current.due)}</dd></div>
                <div className="flex items-center justify-between gap-2 border-t border-line pt-3"><dt className="text-muted">Priority</dt><dd><Badge color={tags[current.priority]}>{current.priority}</Badge></dd></div>
                <div className="flex items-center justify-between gap-2 border-t border-line pt-3"><dt className="text-muted">Status</dt><dd aria-live="polite"><Badge color={current.completed ? tags.Low : tags.Medium}>{current.completed ? 'Completed' : 'Pending'}</Badge></dd></div>
              </dl>
              <div className="grid gap-2 sm:grid-cols-2"><button disabled={current.completed} className={`${primary} sm:col-span-2`} onClick={() => setTasks((old) => old.map((task) => task.id === current.id ? { ...task, completed: true } : task))}><Icon name="check" />{current.completed ? 'Completed' : 'Mark as Completed'}</button><button className={secondary} onClick={() => { setDraft(current); setPrevious('details'); go('add') }}>Edit Task</button><button className={danger} onClick={() => setModal('delete')}>Delete Task</button></div>
            </section>
          </div>}
          {screen === 'profile' && <div className="max-w-[690px]">
            <PageTitle title="My Profile" />
            <section className={`${panel} mb-4 flex flex-col items-center px-4 py-6 text-center`}><span className="grid size-20 place-items-center rounded-full bg-lilac text-brand"><Icon name="user" size={38} /></span><h2 className="mt-3 max-w-full break-words text-lg font-semibold">{profile.name}</h2><p className="max-w-full break-all text-sm text-muted">{profile.email}</p><button className={`${secondary} mt-4`} onClick={() => setModal('editProfile')}>Edit Profile</button></section>
            <div className={`${panel} mb-4 divide-y divide-line px-3`}>{([{ id: 'notifications', label: 'Notification Settings', icon: 'bell' }, { id: 'theme', label: 'Theme Settings', icon: 'moon' }, { id: 'about', label: 'About Dailytrack', icon: 'info' }] as const).map((item) => <button key={item.id} onClick={() => setModal(item.id)} className="flex min-h-14 w-full items-center gap-3 px-2 text-left text-sm font-medium hover:bg-canvas"><span className="text-brand"><Icon name={item.icon} /></span><span className="flex-1">{item.label}</span><Icon name="chevron" size={17} /></button>)}</div>
            <button className={`${danger} w-full gap-2`} onClick={() => go('login')}><Icon name="exit" /> Logout</button>
          </div>}
        </main>
      </div>
    </div>
    <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-4 border-t border-line bg-white px-1 pt-1 pb-[max(.25rem,env(safe-area-inset-bottom))] lg:hidden">
      {navigation.map((item) => <button key={item.screen} aria-current={screen === item.screen ? 'page' : undefined} onClick={() => { if (item.screen !== screen) item.screen === 'add' ? newTask() : go(item.screen) }} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-center text-sm font-medium ${screen === item.screen ? 'bg-lilac text-brand' : 'text-muted'}`}><Icon name={item.icon} size={18} />{item.title}</button>)}
    </nav>
    {modal === 'delete' && current && <Modal title="Delete this task?" close={() => setModal(null)}><p className="mb-5 text-sm text-muted">This action can’t be undone.</p><div className="grid grid-cols-2 gap-2"><button autoFocus className={secondary} onClick={() => setModal(null)}>Cancel</button><button className={danger} onClick={() => { setTasks((old) => old.filter((task) => task.id !== current.id)); setModal(null); go('tasks') }}>Delete Task</button></div></Modal>}
    {modal === 'editProfile' && <Modal title="Edit Profile" close={() => setModal(null)}><form className="grid gap-3" onSubmit={(event) => { event.preventDefault(); const values = new FormData(event.currentTarget); const name = String(values.get('name')).trim(); if (name) { setProfile({ name, email: String(values.get('email')) }); setModal(null) } }}><Field label="Full name"><input autoFocus required className={field} name="name" defaultValue={profile.name} pattern=".*\S.*" /></Field><Field label="Email address"><input required className={field} name="email" type="email" defaultValue={profile.email} /></Field><div className="mt-2 grid grid-cols-2 gap-2"><button type="button" className={secondary} onClick={() => setModal(null)}>Cancel</button><button className={primary}>Save Profile</button></div></form></Modal>}
    {modal === 'notifications' && <Modal title="Notification Settings" close={() => setModal(null)}><p className="mb-3 text-sm text-muted">These preferences apply to this session. The prototype doesn’t send notifications.</p><div className="mb-4 grid gap-2">{[{ name: 'Daily reminders at 7:00 PM', checked: reminders, set: setReminders }, { name: 'Deadline alerts 1 day before', checked: alerts, set: setAlerts }].map((item) => <label className="flex min-h-11 items-center gap-3 text-sm" key={item.name}><input type="checkbox" checked={item.checked} onChange={(event) => item.set(event.target.checked)} className="size-5 accent-brand" />{item.name}</label>)}</div><button className={primary} onClick={() => setModal(null)}>Done</button></Modal>}
    {modal === 'theme' && <Modal title="Theme Settings" close={() => setModal(null)}><div role="group" aria-label="Color theme" className="mb-4 grid grid-cols-2 gap-2">{['Light', 'Dark'].map((theme) => <button key={theme} aria-pressed={dark === (theme === 'Dark')} className={dark === (theme === 'Dark') ? primary : secondary} onClick={() => setDark(theme === 'Dark')}>{theme}</button>)}</div><button className={primary} onClick={() => setModal(null)}>Done</button></Modal>}
    {modal === 'about' && <Modal title="About Dailytrack" close={() => setModal(null)}><p className="mb-5 text-sm leading-relaxed text-muted">Dailytrack v1.0 brings study tasks, assignments, and exams together in one place. Changes in this prototype reset when you reload.</p><button autoFocus className={primary} onClick={() => setModal(null)}>Done</button></Modal>}
  </div>
}
