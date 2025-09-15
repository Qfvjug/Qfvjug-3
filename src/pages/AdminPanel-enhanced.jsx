import { useState, useEffect } from 'react'
import { useFirebaseWrite, useNews, useDownloads, useVipUsers, useVipContent } from '../hooks/useFirebase'
import { adminAuth } from '../services/authService'

export default function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [activeTab, setActiveTab] = useState('news')
  const [loading, setLoading] = useState(false)

  // Firebase hooks
  const { data: newsData } = useNews()
  const { data: downloadsData } = useDownloads()
  const { data: vipUsersData } = useVipUsers()
  const { data: vipContentData } = useVipContent()
  const { writeData, pushData, updateData, deleteData } = useFirebaseWrite()

  // Form states
  const [newsForm, setNewsForm] = useState({
    title: '',
    content: '',
    featured: false
  })

  const [downloadForm, setDownloadForm] = useState({
    title: '',
    description: '',
    category: 'games',
    version: '',
    size: '',
    downloadUrl: '',
    changelog: '',
    vipOnly: false
  })

  const [vipUserForm, setVipUserForm] = useState({
    username: '',
    password: '',
    email: ''
  })

  const [vipContentForm, setVipContentForm] = useState({
    type: 'download',
    title: '',
    description: '',
    downloadUrl: '',
    videoId: '',
    featured: false
  })

  useEffect(() => {
    // Check if admin is already logged in
    const unsubscribe = adminAuth.onAuthStateChanged((user) => {
      setIsLoggedIn(!!user)
    })

    return () => unsubscribe()
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    setLoading(true)

    try {
      const result = await adminAuth.signIn(email, password)
      
      if (result.success) {
        setIsLoggedIn(true)
      } else {
        setLoginError(result.error || 'Login fehlgeschlagen')
      }
    } catch (error) {
      setLoginError('Ein Fehler ist aufgetreten')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await adminAuth.signOut()
    setIsLoggedIn(false)
    setEmail('')
    setPassword('')
  }

  // News management
  const handleAddNews = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const newsData = {
        ...newsForm,
        date: new Date().toISOString().split('T')[0],
        timestamp: Date.now(),
        author: 'Qfvjug'
      }

      await pushData('news', newsData)
      setNewsForm({ title: '', content: '', featured: false })
      alert('News erfolgreich hinzugefügt!')
    } catch (error) {
      alert('Fehler beim Hinzufügen der News')
    } finally {
      setLoading(false)
    }
  }

  // Download management
  const handleAddDownload = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const downloadData = {
        ...downloadForm,
        releaseDate: new Date().toISOString().split('T')[0],
        downloadCount: 0,
        screenshots: []
      }

      await pushData('downloads', downloadData)
      setDownloadForm({
        title: '',
        description: '',
        category: 'games',
        version: '',
        size: '',
        downloadUrl: '',
        changelog: '',
        vipOnly: false
      })
      alert('Download erfolgreich hinzugefügt!')
    } catch (error) {
      alert('Fehler beim Hinzufügen des Downloads')
    } finally {
      setLoading(false)
    }
  }

  // VIP User management
  const handleAddVipUser = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const userData = {
        ...vipUserForm,
        password: await import('crypto-js').then(CryptoJS => 
          CryptoJS.SHA256(vipUserForm.password).toString()
        ),
        joinDate: new Date().toISOString().split('T')[0],
        lastLogin: null,
        active: true
      }

      await pushData('vipUsers', userData)
      setVipUserForm({ username: '', password: '', email: '' })
      alert('VIP-Benutzer erfolgreich erstellt!')
    } catch (error) {
      alert('Fehler beim Erstellen des VIP-Benutzers')
    } finally {
      setLoading(false)
    }
  }

  // VIP Content management
  const handleAddVipContent = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const contentData = {
        ...vipContentForm,
        releaseDate: new Date().toISOString().split('T')[0]
      }

      await pushData('vipContent', contentData)
      setVipContentForm({
        type: 'download',
        title: '',
        description: '',
        downloadUrl: '',
        videoId: '',
        featured: false
      })
      alert('VIP-Inhalt erfolgreich hinzugefügt!')
    } catch (error) {
      alert('Fehler beim Hinzufügen des VIP-Inhalts')
    } finally {
      setLoading(false)
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full">
          <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-foreground">Admin Login</h1>
              <p className="text-muted-foreground mt-2">
                Melde dich an, um die Website zu verwalten
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  E-Mail
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Passwort
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              {loginError && (
                <div className="text-red-500 text-sm">{loginError}</div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-50"
              >
                {loading ? 'Anmelden...' : 'Anmelden'}
              </button>
            </form>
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
          <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white hover:bg-red-700 px-4 py-2 rounded-md transition-colors"
          >
            Abmelden
          </button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-muted p-1 rounded-lg">
          {[
            { id: 'news', label: 'News' },
            { id: 'downloads', label: 'Downloads' },
            { id: 'vip-users', label: 'VIP Benutzer' },
            { id: 'vip-content', label: 'VIP Inhalte' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-card rounded-lg border border-border p-6">
          {activeTab === 'news' && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">News verwalten</h2>
              
              <form onSubmit={handleAddNews} className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Titel
                  </label>
                  <input
                    type="text"
                    value={newsForm.title}
                    onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Inhalt
                  </label>
                  <textarea
                    value={newsForm.content}
                    onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={newsForm.featured}
                    onChange={(e) => setNewsForm({ ...newsForm, featured: e.target.checked })}
                    className="mr-2"
                  />
                  <label htmlFor="featured" className="text-sm text-foreground">
                    Als Featured markieren
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-50"
                >
                  {loading ? 'Hinzufügen...' : 'News hinzufügen'}
                </button>
              </form>

              {/* Existing News */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Vorhandene News</h3>
                <div className="space-y-2">
                  {newsData && Object.entries(newsData).map(([key, news]) => (
                    <div key={key} className="flex items-center justify-between p-3 bg-muted rounded-md">
                      <div>
                        <span className="font-medium text-foreground">{news.title}</span>
                        <span className="text-sm text-muted-foreground ml-2">({news.date})</span>
                      </div>
                      <button
                        onClick={() => deleteData(`news/${key}`)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Löschen
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'downloads' && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Downloads verwalten</h2>
              
              <form onSubmit={handleAddDownload} className="space-y-4 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Titel
                    </label>
                    <input
                      type="text"
                      value={downloadForm.title}
                      onChange={(e) => setDownloadForm({ ...downloadForm, title: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Kategorie
                    </label>
                    <select
                      value={downloadForm.category}
                      onChange={(e) => setDownloadForm({ ...downloadForm, category: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="games">Spiele</option>
                      <option value="mods">Mods</option>
                      <option value="tools">Tools</option>
                      <option value="maps">Maps</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Version
                    </label>
                    <input
                      type="text"
                      value={downloadForm.version}
                      onChange={(e) => setDownloadForm({ ...downloadForm, version: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Größe
                    </label>
                    <input
                      type="text"
                      value={downloadForm.size}
                      onChange={(e) => setDownloadForm({ ...downloadForm, size: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="z.B. 25 MB"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Beschreibung
                  </label>
                  <textarea
                    value={downloadForm.description}
                    onChange={(e) => setDownloadForm({ ...downloadForm, description: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Download URL
                  </label>
                  <input
                    type="url"
                    value={downloadForm.downloadUrl}
                    onChange={(e) => setDownloadForm({ ...downloadForm, downloadUrl: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Changelog
                  </label>
                  <textarea
                    value={downloadForm.changelog}
                    onChange={(e) => setDownloadForm({ ...downloadForm, changelog: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="vipOnly"
                    checked={downloadForm.vipOnly}
                    onChange={(e) => setDownloadForm({ ...downloadForm, vipOnly: e.target.checked })}
                    className="mr-2"
                  />
                  <label htmlFor="vipOnly" className="text-sm text-foreground">
                    Nur für VIP-Mitglieder
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-50"
                >
                  {loading ? 'Hinzufügen...' : 'Download hinzufügen'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'vip-users' && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">VIP Benutzer verwalten</h2>
              
              <form onSubmit={handleAddVipUser} className="space-y-4 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Benutzername
                    </label>
                    <input
                      type="text"
                      value={vipUserForm.username}
                      onChange={(e) => setVipUserForm({ ...vipUserForm, username: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Passwort
                    </label>
                    <input
                      type="password"
                      value={vipUserForm.password}
                      onChange={(e) => setVipUserForm({ ...vipUserForm, password: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      E-Mail
                    </label>
                    <input
                      type="email"
                      value={vipUserForm.email}
                      onChange={(e) => setVipUserForm({ ...vipUserForm, email: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-50"
                >
                  {loading ? 'Erstellen...' : 'VIP-Benutzer erstellen'}
                </button>
              </form>

              {/* Existing VIP Users */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Vorhandene VIP-Benutzer</h3>
                <div className="space-y-2">
                  {vipUsersData && Object.entries(vipUsersData).map(([key, user]) => (
                    <div key={key} className="flex items-center justify-between p-3 bg-muted rounded-md">
                      <div>
                        <span className="font-medium text-foreground">{user.username}</span>
                        <span className="text-sm text-muted-foreground ml-2">({user.email})</span>
                      </div>
                      <button
                        onClick={() => deleteData(`vipUsers/${key}`)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Löschen
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'vip-content' && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">VIP Inhalte verwalten</h2>
              
              <form onSubmit={handleAddVipContent} className="space-y-4 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Typ
                    </label>
                    <select
                      value={vipContentForm.type}
                      onChange={(e) => setVipContentForm({ ...vipContentForm, type: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="download">Download</option>
                      <option value="video">Video</option>
                      <option value="news">News</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Titel
                    </label>
                    <input
                      type="text"
                      value={vipContentForm.title}
                      onChange={(e) => setVipContentForm({ ...vipContentForm, title: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Beschreibung
                  </label>
                  <textarea
                    value={vipContentForm.description}
                    onChange={(e) => setVipContentForm({ ...vipContentForm, description: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                {vipContentForm.type === 'download' && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Download URL
                    </label>
                    <input
                      type="url"
                      value={vipContentForm.downloadUrl}
                      onChange={(e) => setVipContentForm({ ...vipContentForm, downloadUrl: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                )}

                {vipContentForm.type === 'video' && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      YouTube Video ID
                    </label>
                    <input
                      type="text"
                      value={vipContentForm.videoId}
                      onChange={(e) => setVipContentForm({ ...vipContentForm, videoId: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="z.B. dQw4w9WgXcQ"
                    />
                  </div>
                )}

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="vipFeatured"
                    checked={vipContentForm.featured}
                    onChange={(e) => setVipContentForm({ ...vipContentForm, featured: e.target.checked })}
                    className="mr-2"
                  />
                  <label htmlFor="vipFeatured" className="text-sm text-foreground">
                    Als Featured markieren
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-50"
                >
                  {loading ? 'Hinzufügen...' : 'VIP-Inhalt hinzufügen'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

