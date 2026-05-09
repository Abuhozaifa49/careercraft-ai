import { NavLink, Outlet } from 'react-router-dom'
import { useState } from 'react'
import { Bot, BriefcaseBusiness, ChevronLeft, ChevronRight, FileQuestion, FileText, Globe2, Home, Image, Menu, MessageSquare, Presentation, Settings, Sparkles, X } from 'lucide-react'

const items = [
  ['Home', '/home', Home],
  ['Resume Builder', '/resume-builder', FileText],
  ['Portfolio', '/portfolio/demo', Globe2],
  ['Assignments', '/assignments', FileQuestion],
  ['PPT Generator', '/ppt-generator', Presentation],
  ['AI Assistant', '/ai-assistant', MessageSquare],
  ['Notes Generator', '/notes-generator', Bot],
  ['Interview Prep', '/interview-prep', Sparkles],
  ['Career Assistant', '/career-assistant', BriefcaseBusiness],
  ['Image Generator', '/image-generator', Image],
  ['Settings', '/settings', Settings],
]

export function DashboardLayout() {
  const [open, setOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className={`page mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:px-8 ${collapsed ? 'lg:grid-cols-[88px_1fr]' : 'lg:grid-cols-[280px_1fr]'}`}>
      <button className="no-print flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white lg:hidden" onClick={() => setOpen(true)}>
        <Menu size={17} /> Open workspace
      </button>
      <Sidebar open={open} close={() => setOpen(false)} collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className="min-w-0">
        <Outlet />
      </main>
    </div>
  )
}

function Sidebar({ open, close, collapsed, setCollapsed }) {
  return (
    <>
      {open && <button aria-label="Close sidebar" className="fixed inset-0 z-40 bg-black/70 lg:hidden" onClick={close} />}
      <aside
  className={`sidebar-scroll no-print fixed inset-y-0 left-0 z-50 flex w-[290px] flex-col border-r border-white/10 bg-[#07101d]/95 p-4 backdrop-blur-2xl transition-all duration-300 lg:sticky lg:top-20 lg:z-auto lg:h-[calc(100vh-6rem)] lg:rounded-[28px] lg:border lg:bg-white/[0.04] ${
    collapsed ? 'lg:w-[92px]' : 'lg:w-[290px]'
  } ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
>
        <div className="mb-4 flex items-center justify-between rounded-xl bg-white/[0.06] p-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-500 text-black">
              <Sparkles size={18} />
            </div>
            <div className={collapsed ? 'lg:hidden' : ''}>
              <p className="text-sm font-semibold">Career Studio</p>
              <p className="text-xs text-slate-400">Premium AI workspace</p>
            </div>
          </div>
          <button className="hidden text-slate-300 lg:block" onClick={() => setCollapsed((value) => !value)} aria-label="Collapse sidebar">
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
          <button className="lg:hidden" onClick={close}><X size={18} /></button>
        </div>
        <nav className="flex max-h-[calc(100vh-7rem)] flex-col gap-2 overflow-y-auto pr-1">
          {items.map(([label, to, Icon]) => (
            <NavLink
              key={to}
              to={to}
              onClick={close}
              title={label}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl border px-3 py-3 text-sm transition ${collapsed ? 'lg:justify-center' : ''} ${
                  isActive
                    ? 'border-cyan-300/30 bg-cyan-300/10 text-cyan-50 shadow-[0_0_30px_rgba(34,211,238,0.12)]'
                    : 'border-transparent text-slate-300 hover:border-white/10 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={17} />
              <span className={collapsed ? 'lg:hidden' : ''}>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}
