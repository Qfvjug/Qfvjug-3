import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const [subscriberCount, setSubscriberCount] = useState('12.5K')
  const [news] = useState([
    { id: 1, title: 'Neues Minecraft Modpack verfügbar!', date: '2025-01-15' },
    { id: 2, title: 'VIP-Bereich mit exklusiven Downloads erweitert', date: '2025-01-10' },
    { id: 3, title: 'Discord Server erreicht 1000 Mitglieder!', date: '2025-01-05' }
  ])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/20 via-background to-accent/20 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          {/* Logo */}
          <div className="mb-8">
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
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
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

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-card rounded-lg p-6 border border-border">
              <div className="text-2xl font-bold text-foreground">{subscriberCount}</div>
              <div className="text-sm text-muted-foreground">Abonnenten</div>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border">
              <div className="text-2xl font-bold text-foreground">250K+</div>
              <div className="text-sm text-muted-foreground">Video Views</div>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border">
              <div className="text-2xl font-bold text-foreground">50+</div>
              <div className="text-sm text-muted-foreground">Downloads</div>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border">
              <div className="text-2xl font-bold text-foreground">100+</div>
              <div className="text-sm text-muted-foreground">VIP Members</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Video Section */}
      <section className="py-16 px-4 bg-card/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-8">Featured Video</h2>
          <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg bg-muted">
            <div className="w-full h-full flex items-center justify-center">
              <p className="text-muted-foreground">Featured Video wird hier angezeigt</p>
            </div>
          </div>
          <h3 className="text-xl font-semibold text-foreground mt-4">
            Neuestes Minecraft Build Tutorial
          </h3>
        </div>
      </section>

      {/* News Ticker */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">Neueste Updates</h2>
          <div className="space-y-4">
            {news.map((item) => (
              <div key={item.id} className="bg-card rounded-lg p-6 border border-border hover:border-primary/50 transition-colors">
                <div className="flex items-center justify-between">
                  <p className="text-foreground">{item.title}</p>
                  <span className="text-sm text-muted-foreground">{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Entdecke mehr</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Link to="/videos" className="group">
              <div className="bg-card rounded-lg p-8 border border-border hover:border-primary/50 transition-all group-hover:shadow-lg">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-primary font-bold">▶</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Videos</h3>
                <p className="text-muted-foreground">
                  Schaue dir alle meine YouTube-Videos an, sortiert nach Kategorien.
                </p>
              </div>
            </Link>
            
            <Link to="/downloads" className="group">
              <div className="bg-card rounded-lg p-8 border border-border hover:border-primary/50 transition-all group-hover:shadow-lg">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-primary font-bold">↓</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Downloads</h3>
                <p className="text-muted-foreground">
                  Lade Spiele, Mods und Tools herunter, die ich erstellt habe.
                </p>
              </div>
            </Link>
            
            <Link to="/vip" className="group">
              <div className="bg-card rounded-lg p-8 border border-border hover:border-primary/50 transition-all group-hover:shadow-lg">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-primary font-bold">★</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">VIP Bereich</h3>
                <p className="text-muted-foreground">
                  Erhalte Zugang zu exklusiven Inhalten und frühen Releases.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

