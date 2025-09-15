import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './App.css'

// Import enhanced pages
import AdminPanelEnhanced from './pages/AdminPanel-enhanced'
import VIPEnhanced from './pages/VIP-enhanced'

// Simple Navigation Component
function Navigation() {
  return (
    <nav className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">Q</span>
            </div>
            <span className="font-bold text-foreground">Qfvjug</span>
          </Link>
          
          <div className="flex space-x-6">
            <Link to="/" className="text-foreground hover:text-primary transition-colors">
              Startseite
            </Link>
            <Link to="/videos" className="text-foreground hover:text-primary transition-colors">
              Videos
            </Link>
            <Link to="/downloads" className="text-foreground hover:text-primary transition-colors">
              Downloads
            </Link>
            <Link to="/vip" className="text-foreground hover:text-primary transition-colors">
              VIP
            </Link>
            <Link to="/contact" className="text-foreground hover:text-primary transition-colors">
              Kontakt
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

// Simple Footer Component
function Footer() {
  return (
    <footer className="bg-card border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-muted-foreground">
          © 2025 Qfvjug. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  )
}

// Simple Home Page
function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/20 via-background to-accent/20 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-24 h-24 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-primary-foreground font-bold text-4xl">Q</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4">
            Qfvjug
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Willkommen auf der offiziellen Webseite! Hier findest du alle meine Videos, 
            Downloads und exklusive VIP-Inhalte.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/videos" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-lg text-lg font-medium transition-colors">
              Videos ansehen
            </Link>
            <Link to="/downloads" className="border border-border bg-background hover:bg-accent px-8 py-4 rounded-lg text-lg font-medium transition-colors">
              Downloads
            </Link>
            <Link to="/vip" className="border border-border bg-background hover:bg-accent px-8 py-4 rounded-lg text-lg font-medium transition-colors">
              VIP werden
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-card rounded-lg p-6 border border-border text-center">
              <div className="text-2xl font-bold text-foreground">12.5K</div>
              <div className="text-sm text-muted-foreground">Abonnenten</div>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border text-center">
              <div className="text-2xl font-bold text-foreground">250K+</div>
              <div className="text-sm text-muted-foreground">Video Views</div>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border text-center">
              <div className="text-2xl font-bold text-foreground">50+</div>
              <div className="text-sm text-muted-foreground">Downloads</div>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border text-center">
              <div className="text-2xl font-bold text-foreground">100+</div>
              <div className="text-sm text-muted-foreground">VIP Members</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Simple Pages
function Videos() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">Videos</h1>
        <p className="text-xl text-muted-foreground">
          Alle meine YouTube-Videos an einem Ort
        </p>
      </div>
    </div>
  )
}

function Downloads() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">Downloads</h1>
        <p className="text-xl text-muted-foreground">
          Spiele, Mods, Tools und Maps zum kostenlosen Download
        </p>
      </div>
    </div>
  )
}

// Simple VIP Page (replaced by enhanced version)
function VIPSimple() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">VIP Bereich</h1>
        <p className="text-xl text-muted-foreground">
          Exklusive Inhalte für VIP-Mitglieder
        </p>
      </div>
    </div>
  )
}

// Simple Admin Page (replaced by enhanced version)
function AdminSimple() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">Admin Panel</h1>
        <p className="text-xl text-muted-foreground">
          Website-Verwaltung
        </p>
      </div>
    </div>
  )
}

function Contact() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">Kontakt</h1>
        <p className="text-xl text-muted-foreground">
          Lass uns in Verbindung bleiben!
        </p>
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground dark">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/vip" element={<VIP />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

