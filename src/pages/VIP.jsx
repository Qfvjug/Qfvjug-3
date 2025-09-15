import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { 
  StarIcon, 
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowDownTrayIcon,
  PlayIcon
} from '@heroicons/react/24/outline'
import { useVipContent } from '../hooks/useFirebase'
import { vipAuth } from '../services/authService'
import { mockVipContent } from '../data/mockData'

export default function VIP() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [vipContent, setVipContent] = useState([])
  const [loading, setLoading] = useState(false)
  
  // Use Firebase hooks (fallback to mock data if Firebase is not available)
  const { data: vipContentData, loading: contentLoading } = useVipContent()

  useEffect(() => {
    // Check if user is already logged in
    const isAuthenticated = vipAuth.isAuthenticated()
    if (isAuthenticated) {
      setIsLoggedIn(true)
      loadVipContent()
    }
  }, [])

  const loadVipContent = () => {
    if (vipContentData) {
      const contentList = Object.values(vipContentData)
      setVipContent(contentList)
    } else {
      setVipContent(mockVipContent)
    }
  }

  useEffect(() => {
    if (isLoggedIn) {
      loadVipContent()
    }
  }, [vipContentData, isLoggedIn])

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    setLoading(true)

    try {
      const result = await vipAuth.signIn(username, password)
      
      if (result.success) {
        setIsLoggedIn(true)
        loadVipContent()
      } else {
        setLoginError(result.error || 'Ungültige Anmeldedaten. Bitte überprüfe deine Eingaben.')
      }
    } catch (error) {
      setLoginError('Ein Fehler ist aufgetreten. Bitte versuche es erneut.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    vipAuth.signOut()
    setIsLoggedIn(false)
    setUsername('')
    setPassword('')
    setVipContent([])
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <StarIcon className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">VIP Login</h1>
            <p className="text-muted-foreground">
              Melde dich mit deinen VIP-Zugangsdaten an
            </p>
          </div>

          {/* Login Form */}
          <div className="bg-card rounded-lg border border-border p-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-foreground mb-1">
                  Benutzername
                </label>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-foreground mb-1">
                  Passwort
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="text-red-500 text-sm">{loginError}</div>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                <LockClosedIcon className="w-4 h-4 mr-2" />
                {loading ? 'Anmelden...' : 'Anmelden'}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-border text-center">
              <p className="text-sm text-muted-foreground mb-2">
                Noch kein VIP-Mitglied?
              </p>
              <p className="text-sm text-muted-foreground">
                Kontaktiere mich über Discord oder YouTube für VIP-Zugang.
              </p>
            </div>
          </div>

          {/* Demo Info */}
          <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
            <p className="text-sm text-primary text-center">
              <strong>Demo:</strong> Verwende "vip" als Benutzername und "demo123" als Passwort
            </p>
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
              <StarIcon className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">VIP Bereich</h1>
              <p className="text-muted-foreground">Willkommen zurück!</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Abmelden
          </Button>
        </div>

        {/* VIP Benefits */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card rounded-lg p-6 border border-border text-center">
            <ArrowDownTrayIcon className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-2">Exklusive Downloads</h3>
            <p className="text-sm text-muted-foreground">
              Zugang zu speziellen Mods, Tools und Maps
            </p>
          </div>
          <div className="bg-card rounded-lg p-6 border border-border text-center">
            <PlayIcon className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-2">Frühe Videos</h3>
            <p className="text-sm text-muted-foreground">
              Schaue Videos vor der öffentlichen Veröffentlichung
            </p>
          </div>
          <div className="bg-card rounded-lg p-6 border border-border text-center">
            <StarIcon className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-2">VIP Support</h3>
            <p className="text-sm text-muted-foreground">
              Direkter Support und Feedback-Kanal
            </p>
          </div>
        </div>

        {/* VIP Content */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Exklusive Inhalte</h2>
          <div className="space-y-6">
            {vipContent.map((item) => (
              <div key={item.id} className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      {item.type === 'download' ? (
                        <ArrowDownTrayIcon className="w-5 h-5 text-primary" />
                      ) : (
                        <PlayIcon className="w-5 h-5 text-primary" />
                      )}
                      <span className="text-sm text-primary font-medium">
                        {item.type === 'download' ? 'Download' : 'Video'}
                      </span>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground">{item.releaseDate}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {item.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  {item.type === 'download' ? (
                    <Button asChild>
                      <a href={item.downloadUrl} download>
                        <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
                        Download
                      </a>
                    </Button>
                  ) : (
                    <Button asChild>
                      <a
                        href={`https://youtube.com/watch?v=${item.videoId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <PlayIcon className="w-4 h-4 mr-2" />
                        Ansehen
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

