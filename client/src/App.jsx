// import { Route, Routes } from 'react-router-dom'
// import { Navbar } from './components/Navbar'
// import { ProtectedRoute } from './components/ProtectedRoute'
// import { DashboardLayout } from './layouts/DashboardLayout'
// import { Home } from './pages/Home'
// import { Auth, ForgotPassword } from './pages/Auth'
// import { Dashboard } from './pages/Dashboard'
// import { AIHome } from './pages/AIHome'
// import { ResumeBuilder, ResumePreviewPage } from './pages/ResumeBuilder'
// import { Portfolio } from './pages/Portfolio'
// import { Settings } from './pages/Settings'
// import { NotFound } from './pages/NotFound'
// import { Assignments } from './pages/Assignments'
// import { PptGenerator } from './pages/PptGenerator'
// import { AIAssistant } from './pages/AIAssistant'
// import { NotesGenerator } from './pages/NotesGenerator'
// import { InterviewPrep } from './pages/InterviewPrep'
// import { CareerAssistant } from './pages/CareerAssistant'
// import { ImageGenerator } from './pages/ImageGenerator'

// function App() {
//   return (
//     <div className="app-shell noise">
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Auth mode="login" />} />
//         <Route path="/signup" element={<Auth mode="signup" />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//         <Route path="/portfolio/:username" element={<Portfolio />} />
//         <Route element={<ProtectedRoute />}>
//           <Route element={<DashboardLayout />}>
//             <Route path="/home" element={<AIHome />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/resume-builder" element={<ResumeBuilder />} />
//             <Route path="/resume-preview" element={<ResumePreviewPage />} />
//             <Route path="/assignments" element={<Assignments />} />
//             <Route path="/ppt-generator" element={<PptGenerator />} />
//             <Route path="/ai-assistant" element={<AIAssistant />} />
//             <Route path="/notes-generator" element={<NotesGenerator />} />
//             <Route path="/interview-prep" element={<InterviewPrep />} />
//             <Route path="/career-assistant" element={<CareerAssistant />} />
//             <Route path="/image-generator" element={<ImageGenerator />} />
//             <Route path="/settings" element={<Settings />} />
//           </Route>
//         </Route>
//         <Route path="*" element={<NotFound />} />
//       </Routes>
//       <footer className="page border-t border-white/10 px-4 py-8 text-center text-sm text-slate-500">
//         CareerCraft AI 2026. Built for resumes, portfolios, and confident demos.
//       </footer>
//     </div>
//   )
// }

// export default App


// new2..

import { Link, Route, Routes } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { ProtectedRoute } from './components/ProtectedRoute'
import { DashboardLayout } from './layouts/DashboardLayout'
import { Home } from './pages/Home'
import { Auth, ForgotPassword } from './pages/Auth'
import { Dashboard } from './pages/Dashboard'
import { AIHome } from './pages/AIHome'
import { ResumeBuilder, ResumePreviewPage } from './pages/ResumeBuilder'
import { Portfolio } from './pages/Portfolio'
import { Settings } from './pages/Settings'
import { NotFound } from './pages/NotFound'
import { Assignments } from './pages/Assignments'
import { PptGenerator } from './pages/PptGenerator'
import { AIAssistant } from './pages/AIAssistant'
import { NotesGenerator } from './pages/NotesGenerator'
import { InterviewPrep } from './pages/InterviewPrep'
import { CareerAssistant } from './pages/CareerAssistant'
import { ImageGenerator } from './pages/ImageGenerator'

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-semibold text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-500 text-black">
              <Sparkles size={18} />
            </span>
            CareerCraft AI
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-400">Premium Gemini-powered AI workspace for students and developers.</p>
        </div>
        <div>
          <h3 className="font-semibold text-white">Tools</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            {[
              ['Resume Builder', '/resume-builder'],
              ['Portfolio Generator', '/portfolio/demo'],
              ['PPT Generator', '/ppt-generator'],
              ['AI Assistant', '/ai-assistant'],
            ].map(([label, to]) => (
              <li key={label}><Link to={to} className="hover:text-white transition">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white">Company</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            {[
              ['About', '/home#about'],
              ['Pricing', '/home#pricing'],
              ['FAQ', '/home#faq'],
              ['Features', '/home#features'],
            ].map(([label, href]) => (
              <li key={label}><a href={href} className="hover:text-white transition">{label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white">Account</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            {[
              ['Dashboard', '/home'],
              ['Settings', '/settings'],
              ['Resume Builder', '/resume-builder'],
            ].map(([label, to]) => (
              <li key={label}><Link to={to} className="hover:text-white transition">{label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-sm text-slate-500">
        CareerCraft AI © 2026. Built by AbuHozaifa. Crafted for resumes, portfolios, and confident demos.
      </div>
    </footer>
  )
}

function App() {
  return (
    <div className="app-shell noise">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/signup" element={<Auth mode="signup" />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/portfolio/:username" element={<Portfolio />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/home" element={<AIHome />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/resume-builder" element={<ResumeBuilder />} />
            <Route path="/resume-preview" element={<ResumePreviewPage />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/ppt-generator" element={<PptGenerator />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
            <Route path="/notes-generator" element={<NotesGenerator />} />
            <Route path="/interview-prep" element={<InterviewPrep />} />
            <Route path="/career-assistant" element={<CareerAssistant />} />
            <Route path="/image-generator" element={<ImageGenerator />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App