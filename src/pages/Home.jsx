import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { 
  PlayIcon, 
  ArrowDownTrayIcon, 
  StarIcon,
  UsersIcon,
  EyeIcon,
  HeartIcon
} from '@heroicons/react/24/outline'
import { useNews, useSiteSettings } from '../hooks/useFirebase'
import { youtubeService } from '../services/youtubeService'
import { mockNews, mockSettings } from '../data/mockData'

export default function Home() {
  const [subscriberCount, setSubscriberCount] = useState('Loading...')
  const [featuredVideo, setFeaturedVideo] = useState(null)
  const [channelStats, setChannelStats] = useState({})
  
  // Use Firebase hooks (fallback to mock data if Firebase is not available)
  const { data: newsData, loading: newsLoading } = useNews()
  const { data: settingsData } = useSiteSettings()
  
  const news = newsData || mockNews
  const settings = settingsData || mockSettings

  useEffect(() => {
    // Load YouTube channel statistics
    const loadChannelStats = async () => {
      try {
        const stats = await youtubeService.getChannelStats()
        setChannelStats(stats)
        setSubscriberCount(stats.subscriberCount)
      } catch (error) {
        console.error('Error loading channel stats:', error)
        setSubscriberCount('12.5K')
      }
    }

    loadChannelStats()
    
    // Set featured video from settings
    const featuredVideoId = settings.site?.featuredVideo || 'dQw4w9WgXcQ'
    setFeaturedVideo({
      id: featuredVideoId,
      title: 'Neuestes Minecraft Build Tutorial',
      thumbnail: `https://img.youtube.com/vi/${featuredVideoId}/maxresdefault.jpg`
    })
  }, [settings])

  const stats = [
    { label: 'Abonnenten', value: channelStats.subscriberCount || subscriberCount, icon: UsersIcon },
    { label: 'Video Views', value: channelStats.viewCount || '250K+', icon: EyeIcon },
    { label: 'Downloads', value: '50+', icon: ArrowDownTrayIcon },
    { label: 'VIP Members', value: '100+', icon: StarIcon }
  ]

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
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <Link to="/videos">
                <PlayIcon className="w-5 h-5 mr-2" />
                Videos ansehen
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
              <Link to="/downloads">
                <ArrowDownTrayIcon className="w-5 h-5 mr-2" />
                Downloads
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
              <Link to="/vip">
                <StarIcon className="w-5 h-5 mr-2" />
                VIP werden
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="bg-card rounded-lg p-6 border border-border">
                  <Icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Video Section */}
      {featuredVideo && (
        <section className="py-16 px-4 bg-card/50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-8">Featured Video</h2>
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
              <iframe
                src={`https://www.youtube.com/embed/${featuredVideo.id}`}
                title={featuredVideo.title}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
            <h3 className="text-xl font-semibold text-foreground mt-4">
              {featuredVideo.title}
            </h3>
          </div>
        </section>
      )}

      {/* News Ticker */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">Neueste Updates</h2>
          {newsLoading ? (
            <div className="text-center">
              <p className="text-muted-foreground">Lade Updates...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {news.slice(0, 3).map((item) => (
                <div key={item.id} className="bg-card rounded-lg p-6 border border-border hover:border-primary/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <p className="text-foreground">{item.title}</p>
                    <span className="text-sm text-muted-foreground">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Entdecke mehr</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Link to="/videos" className="group">
              <div className="bg-card rounded-lg p-8 border border-border hover:border-primary/50 transition-all group-hover:shadow-lg">
                <PlayIcon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Videos</h3>
                <p className="text-muted-foreground">
                  Schaue dir alle meine YouTube-Videos an, sortiert nach Kategorien.
                </p>
              </div>
            </Link>
            
            <Link to="/downloads" className="group">
              <div className="bg-card rounded-lg p-8 border border-border hover:border-primary/50 transition-all group-hover:shadow-lg">
                <ArrowDownTrayIcon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Downloads</h3>
                <p className="text-muted-foreground">
                  Lade Spiele, Mods und Tools herunter, die ich erstellt habe.
                </p>
              </div>
            </Link>
            
            <Link to="/vip" className="group">
              <div className="bg-card rounded-lg p-8 border border-border hover:border-primary/50 transition-all group-hover:shadow-lg">
                <StarIcon className="w-12 h-12 text-primary mb-4" />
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

