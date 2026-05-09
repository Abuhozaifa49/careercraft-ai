import toast from 'react-hot-toast'
import { Moon, Sun } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'
import { useApp } from '../context/AppContext'

export function Settings() {
  const { theme, toggleTheme } = useApp()

  return (
    <div>
      <Badge>Settings</Badge>
      <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Profile and workspace settings.</h1>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Profile</h2>
          <Input placeholder="Display name, e.g. Abuhozaifa Khan" defaultValue="Abuhozaifa Khan" />
          <Input placeholder="Professional email" defaultValue="abuhozaifa@careercraft.ai" />
          <Input placeholder="Portfolio username, e.g. abuhozaifa" defaultValue="abuhozaifa" />
          <Button variant="gradient" onClick={() => toast.success('Settings saved')}>Save profile</Button>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-white">Appearance</h2>
          <p className="mt-2 text-sm text-slate-400">Switch between luxury dark mode and a clean light workspace.</p>
          <Button className="mt-5" variant="ghost" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />} Toggle theme
          </Button>
        </Card>
      </div>
    </div>
  )
}
