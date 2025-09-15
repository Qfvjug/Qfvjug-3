import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { PlayIcon, HeartIcon } from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'
import { useYouTubeVideos } from '../hooks/useFirebase'
import { youtubeService, parseDuration } from '../services/youtubeService'
import { mockYouTubeVideos } from '../data/mockData'

export default function Videos() {
  const [videos, setVideos] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  
  // Use Firebase hooks (fallback to mock data if Firebase is not available)
  const { data: videosData, loading: videosLoading } = useYouTubeVideos()

  const categories = [
    { id: 'all', name: 'Alle Videos' },
    { id: 'minecraft', name: 'Minecraft' },
    { id: 'unity', name: 'Unity' },
    { id: 'challenges', name: 'Challenges' },
    { id: 'tutorials', name: 'Tutorials' }
  ]

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    setFavorites(savedFavorites)

    // Load videos from Firebase or fallback to mock data
    const loadVideos = async () => {
      try {
        if (videosData) {
          // Use Firebase data
          const videosList = Object.values(videosData)
          setVideos(videosList)
        } else {
          // Try to fetch from YouTube API or use mock data
          const fetchedVideos = await youtubeService.getChannelVideos()
          if (fetchedVideos.length > 0) {
            setVideos(fetchedVideos)
          } else {
            setVideos(mockYouTubeVideos)
          }
        }
      } catch (error) {
        console.error('Error loading videos:', error)
        setVideos(mockYouTubeVideos)
      } finally {
        setLoading(false)
      }
    }

    loadVideos()
  }, [videosData])

  const filteredVideos = selectedCategory === 'all' 
    ? videos 
    : videos.filter(video => video.category === selectedCategory)

  const toggleFavorite = (videoId) => {
    const newFavorites = favorites.includes(videoId)
      ? favorites.filter(id => id !== videoId)
      : [...favorites, videoId]
    
    setFavorites(newFavorites)
    localStorage.setItem('favorites', JSON.stringify(newFavorites))
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Videos</h1>
          <p className="text-xl text-muted-foreground">
            Alle meine YouTube-Videos an einem Ort
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.id)}
              className="mb-2"
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Video Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Lade Videos...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video) => (
              <div key={video.id} className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all group">
                {/* Thumbnail */}
                <div className="relative aspect-video">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button size="lg" className="rounded-full">
                      <PlayIcon className="w-6 h-6" />
                    </Button>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                    {video.duration ? parseDuration(video.duration) : video.duration}
                  </div>
                </div>

                {/* Video Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                    {video.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <span>{parseInt(video.viewCount).toLocaleString()} Aufrufe</span>
                    <span>{video.publishedAt ? new Date(video.publishedAt).toLocaleDateString('de-DE') : video.uploadDate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={`https://youtube.com/watch?v=${video.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <PlayIcon className="w-4 h-4 mr-1" />
                        Ansehen
                      </a>
                    </Button>
                    <button
                      onClick={() => toggleFavorite(video.id)}
                      className="p-2 rounded-md hover:bg-accent transition-colors"
                    >
                      {favorites.includes(video.id) ? (
                        <HeartSolidIcon className="w-5 h-5 text-red-500" />
                      ) : (
                        <HeartIcon className="w-5 h-5 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredVideos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Keine Videos in dieser Kategorie gefunden.</p>
          </div>
        )}
      </div>
    </div>
  )
}

