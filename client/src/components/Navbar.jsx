// import { Link, NavLink, useNavigate } from 'react-router-dom'
// import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react'
// import { useState } from 'react'
// import { Button } from './ui/Button'
// import { useApp } from '../context/AppContext'

// const links = [
//   ['Home', '/#home'],
//   ['Features', '/#features'],
//   ['Pricing', '/#pricing'],
//   // ['FAQ', '/#faq'],
//   ['About', '/#about'],
//   ['FAQ', '/#faq'],
//   ['AI Assistant', '/ai-assistant'],
//   ['Resume Builder', '/resume-builder'],
//   ['Portfolio', '/portfolio/demo'],
// ]

// export function Navbar() {
//   const [open, setOpen] = useState(false)
//   const { user, theme, logout, toggleTheme } = useApp()
//   const navigate = useNavigate()

//   const handleLogout = () => {
//     logout()
//     navigate('/')
//   }

//   return (
//     <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-black/45 backdrop-blur-2xl">
//       <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
//         <Link to={user ? '/home' : '/'} className="flex items-center gap-2 font-semibold">
//           <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-500 text-black">
//             <Sparkles size={18} />
//           </span>
//           <span>CareerCraft AI</span>
//         </Link>
//         <div className="hidden items-center gap-7 md:flex">
//           {links.map(([label, href]) => (
//             href.startsWith('/#') ? (
//               <a key={label} href={href} className="group relative text-sm text-slate-300 transition hover:text-white">
//                 {label}
//                 <span className="absolute -bottom-2 left-0 h-px w-0 bg-gradient-to-r from-cyan-300 to-violet-400 transition-all group-hover:w-full" />
//               </a>
//             ) : (
//               <NavLink key={label} to={href} className="group relative text-sm text-slate-300 transition hover:text-white">
//                 {label}
//                 <span className="absolute -bottom-2 left-0 h-px w-0 bg-gradient-to-r from-cyan-300 to-violet-400 transition-all group-hover:w-full" />
//               </NavLink>
//             )
//           ))}
//           {/* {user && (
//             <NavLink to="/home" className="text-sm text-slate-300 transition hover:text-white">
//               Home
//             </NavLink>
//           )} */}
//         </div>
//         <div className="hidden items-center gap-2 md:flex">
//           <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={toggleTheme}>
//             {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
//           </Button>
//           {user ? (
//             <Button variant="ghost" onClick={handleLogout}>Logout</Button>
//           ) : (
//             <>
//               <Button variant="ghost" onClick={() => navigate('/login')}>Login</Button>
//               <Button variant="gradient" onClick={() => navigate('/signup')}>Start free</Button>
//             </>
//           )}
//         </div>
//         <Button className="md:hidden" variant="ghost" size="icon" onClick={() => setOpen((value) => !value)}>
//           {open ? <X size={20} /> : <Menu size={20} />}
//         </Button>
//       </nav>
//       {open && (
//         <div className="border-t border-white/10 bg-black/80 px-4 py-4 md:hidden">
//           <div className="flex flex-col gap-3">
//             {links.map(([label, href]) => (
//               href.startsWith('/#') ? (
//                 <a key={label} href={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/10 hover:text-white">{label}</a>
//               ) : (
//                 <Link key={label} to={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/10 hover:text-white">{label}</Link>
//               )
//             ))}
//             {user && (
//               <Link to="/home" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/10">
//                 Home
//               </Link>
//             )}
//             {user ? (
//               <Button variant="ghost" onClick={handleLogout}>Logout</Button>
//             ) : (
//               <Button variant="gradient" onClick={() => navigate('/signup')}>Create account</Button>
//             )}
//           </div>
//         </div>
//       )}
//     </header>
//   )
// }


// new2..


import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from './ui/Button'
import { useApp } from '../context/AppContext'

const publicLinks = [
  ['Home', '/#home'],
  ['Features', '/#features'],
  ['Pricing', '/#pricing'],
  ['About', '/#about'],
  ['FAQ', '/#faq'],
  ['AI Assistant', '/ai-assistant'],
  ['Resume Builder', '/resume-builder'],
  ['Portfolio', '/portfolio/demo'],
]

const authLinks = [
  ['Home', '/home'],
  ['Features', '/home#features'],
  ['Pricing', '/home#pricing'],
  ['About', '/home#about'],
  ['FAQ', '/home#faq'],
  ['AI Assistant', '/ai-assistant'],
  ['Resume Builder', '/resume-builder'],
  ['Portfolio', '/portfolio/demo'],
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, theme, logout, toggleTheme } = useApp()
  const navigate = useNavigate()

  const links = user ? authLinks : publicLinks

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleHashClick = (href) => {
    setOpen(false)
    if (href.includes('#')) {
      const id = href.split('#')[1]
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }

  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-black/45 backdrop-blur-2xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to={user ? '/home' : '/'} className="flex items-center gap-2 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-500 text-black">
            <Sparkles size={18} />
          </span>
          <span>CareerCraft AI</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => {
            const hasHash = href.includes('#')
            if (hasHash || href.startsWith('/#')) {
              return (
                <a key={label} href={href} onClick={() => handleHashClick(href)} className="group relative text-sm text-slate-300 transition hover:text-white">
                  {label}
                  <span className="absolute -bottom-2 left-0 h-px w-0 bg-gradient-to-r from-cyan-300 to-violet-400 transition-all group-hover:w-full" />
                </a>
              )
            }
            return (
              <NavLink key={label} to={href} className="group relative text-sm text-slate-300 transition hover:text-white">
                {label}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-gradient-to-r from-cyan-300 to-violet-400 transition-all group-hover:w-full" />
              </NavLink>
            )
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </Button>
          {user ? (
            <Button variant="ghost" onClick={handleLogout}>Logout</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={() => navigate('/login')}>Login</Button>
              <Button variant="gradient" onClick={() => navigate('/signup')}>Start free</Button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <Button className="md:hidden" variant="ghost" size="icon" onClick={() => setOpen((v) => !v)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white/10 bg-black/80 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map(([label, href]) => {
              const hasHash = href.includes('#')
              if (hasHash || href.startsWith('/#')) {
                return (
                  <a key={label} href={href} onClick={() => handleHashClick(href)} className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/10 hover:text-white">
                    {label}
                  </a>
                )
              }
              return (
                <Link key={label} to={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/10 hover:text-white">
                  {label}
                </Link>
              )
            })}
            {user ? (
              <Button variant="ghost" onClick={handleLogout}>Logout</Button>
            ) : (
              <Button variant="gradient" onClick={() => navigate('/signup')}>Create account</Button>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
