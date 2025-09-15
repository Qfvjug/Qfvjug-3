import { useState, useEffect } from 'react'
import { useVipContent } from '../hooks/useFirebase'
import { vipAuth } from '../services/authService'

export default function VIP() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [vipContent, setVipContent] = useState([])
  const [loading, setLoading] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  
  // Use Firebase hooks (fallback to mock data if Firebase is not available)
  const { data: vipContentData, loading: contentLoading } = useVipContent()

  useEffect(() => {
    // Check if user is already logged in
    const user = vipAuth.getCurrentUser()
    if (user) {
      setIsLoggedIn(true)
      setCurrentUser(user)
      loadVipContent()
    }
  }, [])

  const loadVipContent = () => {
    if (vipContentData) {
      const contentList = Object.values(vipContentData)
      setVipContent(contentList)
    } else {
      // Mock VIP content
      setVipContent([
        {
          id: 1,
          type: 'download',
          title: 'Exclusive Minecraft Shader Pack',
          description: 'Ein exklusiver Shader Pack nur für VIP-Mitglieder mit realistischen Lichteffekten und Schatten.',
          releaseDate: '2025-01-15',
          downloadUrl: '#',
          featured: true
        },
        {
          id: 2,
          type: 'video',
          title: 'Behind the Scenes: Studio Tour',
          description: 'Exklusives Video: Ein Blick hinter die Kulissen meines Studios und wie ich meine Videos produziere.',
          releaseDate: '2025-01-12',
          videoId: 'dQw4w9WgXcQ',
          featured: false
        },
        {
          id: 3,
          type: 'download',
          title: 'Early Access: Unity Game Template',
          description: 'Früher Zugang zu meinem neuen Unity Game Template für 2D-Plattformspiele.',
          releaseDate: '2025-01-10',
          downloadUrl: '#',
          featured: false
        },
        {
          id: 4,
          type: 'news',
          title: 'VIP-Only: Kommende Projekte 2025',
          description: 'Exklusive Einblicke in meine geplanten Projekte für 2025, einschließlich neuer Spielentwicklungen.',
          releaseDate: '2025-01-08',
          featured: false
        }
      ])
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
        setCurrentUser(result.user)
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
    setCurrentUser(null)
    setUsername('')
    setPassword('')
    setVipContent([])
  }

  const getContentIcon = (type) => {
    switch (type) {
      case 'download':
        return '↓'
      case 'video':
        return '▶'
      case 'news':
        return '📰'
      default:
        return '★'
    }
  }

  const getContentTypeLabel = (type) => {
    switch (type) {
      case 'download':
        return 'Download'
      case 'video':
        return 'Video'
      case 'news':
        return 'News'
      default:
        return 'Inhalt'
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <span className="text-white font-bold text-3xl">★</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              VIP Bereich
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Erhalte Zugang zu exklusiven Inhalten, frühen Releases und besonderen Downloads nur für VIP-Mitglieder.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-card rounded-lg p-6 border border-border text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary font-bold text-xl">↓</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Exklusive Downloads</h3>
              <p className="text-muted-foreground text-sm">
                Zugang zu besonderen Mods, Tools und Spielen vor allen anderen.
              </p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary font-bold text-xl">▶</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Behind the Scenes</h3>
              <p className="text-muted-foreground text-sm">
                Exklusive Videos und Einblicke in meine Arbeit und Projekte.
              </p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary font-bold text-xl">⚡</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Early Access</h3>
              <p className="text-muted-foreground text-sm">
                Früher Zugang zu neuen Projekten und Beta-Versionen.
              </p>
            </div>
          </div>

          {/* Login Form */}
          <div className="max-w-md mx-auto">
            <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">VIP Login</h2>
                <p className="text-muted-foreground mt-2">
                  Melde dich mit deinen VIP-Zugangsdaten an
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Benutzername
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Dein VIP-Benutzername"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Passwort
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary pr-10"
                      placeholder="Dein VIP-Passwort"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <div className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-md">
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-white hover:from-yellow-500 hover:to-yellow-700 px-4 py-2 rounded-md font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Anmelden...' : '★ Anmelden'}
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-border text-center">
                <p className="text-sm text-muted-foreground">
                  Noch kein VIP-Mitglied?{' '}
                  <a href="/contact" className="text-primary hover:underline">
                    Kontaktiere mich
                  </a>
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Demo-Login: Benutzername "vip", Passwort "demo123"
                </p>
              </div>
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
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Willkommen zurück, {currentUser?.username}! ★
            </h1>
            <p className="text-muted-foreground">
              Hier sind deine exklusiven VIP-Inhalte
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-muted hover:bg-muted/80 text-foreground px-4 py-2 rounded-md transition-colors"
          >
            Abmelden
          </button>
        </div>

        {/* Featured Content */}
        {vipContent.some(item => item.featured) && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Featured Content</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {vipContent.filter(item => item.featured).map((item) => (
                <div key={item.id} className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg p-6 border-2 border-yellow-200 dark:border-yellow-800">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-white font-bold">{getContentIcon(item.type)}</span>
                      </div>
                      <div>
                        <span className="bg-yellow-500 text-white px-2 py-1 rounded text-xs font-medium">
                          {getContentTypeLabel(item.type)}
                        </span>
                        <h3 className="text-lg font-semibold text-foreground mt-1">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <span className="bg-yellow-500 text-white px-2 py-1 rounded text-xs">
                      FEATURED
                    </span>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {item.releaseDate}
                    </span>
                    
                    {item.type === 'download' && (
                      <a
                        href={item.downloadUrl}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                        download
                      >
                        ↓ Download
                      </a>
                    )}
                    
                    {item.type === 'video' && (
                      <a
                        href={`https://youtube.com/watch?v=${item.videoId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                      >
                        ▶ Ansehen
                      </a>
                    )}
                    
                    {item.type === 'news' && (
                      <span className="bg-yellow-500 text-white px-4 py-2 rounded-md text-sm font-medium">
                        📰 Lesen
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All VIP Content */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Alle VIP-Inhalte</h2>
          
          {contentLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Lade VIP-Inhalte...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vipContent.map((item) => (
                <div key={item.id} className="bg-card rounded-lg border border-border overflow-hidden hover:border-primary/50 transition-all">
                  <div className="p-6">
                    <div className="flex items-center mb-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-primary font-bold text-sm">{getContentIcon(item.type)}</span>
                      </div>
                      <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
                        {getContentTypeLabel(item.type)}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {item.releaseDate}
                      </span>
                      
                      {item.type === 'download' && (
                        <a
                          href={item.downloadUrl}
                          className="bg-primary hover:bg-primary/90 text-primary-foreground px-3 py-1 rounded text-sm font-medium transition-colors"
                          download
                        >
                          Download
                        </a>
                      )}
                      
                      {item.type === 'video' && (
                        <a
                          href={`https://youtube.com/watch?v=${item.videoId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-primary hover:bg-primary/90 text-primary-foreground px-3 py-1 rounded text-sm font-medium transition-colors"
                        >
                          Ansehen
                        </a>
                      )}
                      
                      {item.type === 'news' && (
                        <span className="bg-primary/10 text-primary px-3 py-1 rounded text-sm font-medium">
                          Lesen
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {vipContent.length === 0 && !contentLoading && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-muted-foreground text-2xl">★</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Noch keine VIP-Inhalte verfügbar
              </h3>
              <p className="text-muted-foreground">
                Schau bald wieder vorbei für neue exklusive Inhalte!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

