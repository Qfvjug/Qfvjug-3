import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { 
  LockClosedIcon,
  CogIcon,
  UserGroupIcon,
  DocumentTextIcon,
  ArrowDownTrayIcon
} from '@heroicons/react/24/outline'

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    // TODO: Implement Firebase Authentication
    // For now, simple demo login
    if (email === 'admin@qfvjug.com' && password === 'admin123') {
      setIsAuthenticated(true)
    } else {
      alert('Ungültige Anmeldedaten')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <LockClosedIcon className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Admin Login</h1>
            <p className="text-muted-foreground">
              Nur für Administratoren
            </p>
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
                  E-Mail
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-foreground mb-1">
                  Passwort
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                <LockClosedIcon className="w-4 h-4 mr-2" />
                Anmelden
              </Button>
            </form>

            <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm text-primary text-center">
                <strong>Demo:</strong> admin@qfvjug.com / admin123
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <CogIcon className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
              <p className="text-muted-foreground">Website-Verwaltung</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setIsAuthenticated(false)}>
            Abmelden
          </Button>
        </div>

        {/* Admin Sections */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Content Management */}
          <div className="bg-card rounded-lg border border-border p-6">
            <DocumentTextIcon className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Content Management
            </h3>
            <p className="text-muted-foreground mb-4">
              Verwalte News, Videos und andere Inhalte
            </p>
            <Button className="w-full">
              Inhalte verwalten
            </Button>
          </div>

          {/* Downloads Management */}
          <div className="bg-card rounded-lg border border-border p-6">
            <ArrowDownTrayIcon className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Downloads
            </h3>
            <p className="text-muted-foreground mb-4">
              Neue Downloads hinzufügen und verwalten
            </p>
            <Button className="w-full">
              Downloads verwalten
            </Button>
          </div>

          {/* VIP Management */}
          <div className="bg-card rounded-lg border border-border p-6">
            <UserGroupIcon className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              VIP Verwaltung
            </h3>
            <p className="text-muted-foreground mb-4">
              VIP-Benutzer und Zugänge verwalten
            </p>
            <Button className="w-full">
              VIPs verwalten
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Statistiken</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-card rounded-lg border border-border p-6 text-center">
              <div className="text-2xl font-bold text-foreground">25</div>
              <div className="text-sm text-muted-foreground">Downloads</div>
            </div>
            <div className="bg-card rounded-lg border border-border p-6 text-center">
              <div className="text-2xl font-bold text-foreground">12</div>
              <div className="text-sm text-muted-foreground">VIP Mitglieder</div>
            </div>
            <div className="bg-card rounded-lg border border-border p-6 text-center">
              <div className="text-2xl font-bold text-foreground">150</div>
              <div className="text-sm text-muted-foreground">Videos</div>
            </div>
            <div className="bg-card rounded-lg border border-border p-6 text-center">
              <div className="text-2xl font-bold text-foreground">5.2K</div>
              <div className="text-sm text-muted-foreground">Besucher/Monat</div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Letzte Aktivitäten</h2>
          <div className="bg-card rounded-lg border border-border">
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="text-foreground">Neuer Download hinzugefügt: "Minecraft Adventure Map"</span>
                <span className="text-sm text-muted-foreground">vor 2 Stunden</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="text-foreground">VIP-Mitglied "user123" registriert</span>
                <span className="text-sm text-muted-foreground">vor 1 Tag</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-foreground">News-Update veröffentlicht</span>
                <span className="text-sm text-muted-foreground">vor 3 Tagen</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

