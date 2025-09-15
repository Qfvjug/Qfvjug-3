import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { 
  ArrowDownTrayIcon, 
  MagnifyingGlassIcon,
  TagIcon,
  CalendarIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline'
import { useDownloads } from '../hooks/useFirebase'
import { mockDownloads } from '../data/mockData'

export default function Downloads() {
  const [downloads, setDownloads] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)
  
  // Use Firebase hooks (fallback to mock data if Firebase is not available)
  const { data: downloadsData, loading: downloadsLoading } = useDownloads()

  const categories = [
    { id: 'all', name: 'Alle Downloads' },
    { id: 'games', name: 'Spiele' },
    { id: 'mods', name: 'Mods' },
    { id: 'tools', name: 'Tools' },
    { id: 'maps', name: 'Maps' }
  ]

  useEffect(() => {
    // Load downloads from Firebase or fallback to mock data
    if (downloadsData) {
      const downloadsList = Object.values(downloadsData).filter(download => !download.vipOnly)
      setDownloads(downloadsList)
    } else {
      setDownloads(mockDownloads)
    }
    setLoading(downloadsLoading)
  }, [downloadsData, downloadsLoading])

  const filteredDownloads = downloads.filter(download => {
    const matchesSearch = download.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         download.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || download.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Downloads</h1>
          <p className="text-xl text-muted-foreground">
            Spiele, Mods, Tools und Maps zum kostenlosen Download
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Downloads durchsuchen..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category.id)}
                size="sm"
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Downloads Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Lade Downloads...</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredDownloads.map((download) => (
              <div key={download.id} className="bg-card rounded-lg border border-border overflow-hidden hover:border-primary/50 transition-all">
                {/* Screenshots */}
                {download.screenshots && download.screenshots.length > 0 && (
                  <div className="aspect-video">
                    <img
                      src={download.screenshots[0]}
                      alt={download.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {download.title}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        {download.description}
                      </p>
                    </div>
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded text-sm">
                      {categories.find(cat => cat.id === download.category)?.name}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div className="flex items-center text-muted-foreground">
                      <TagIcon className="w-4 h-4 mr-1" />
                      Version {download.version}
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <ArrowDownTrayIcon className="w-4 h-4 mr-1" />
                      {download.size}
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <CalendarIcon className="w-4 h-4 mr-1" />
                      {download.releaseDate}
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <DocumentTextIcon className="w-4 h-4 mr-1" />
                      {download.downloadCount || download.downloads} Downloads
                    </div>
                  </div>

                  {/* Changelog */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-foreground mb-1">Changelog:</h4>
                    <p className="text-sm text-muted-foreground">{download.changelog}</p>
                  </div>

                  {/* Download Button */}
                  <Button asChild className="w-full">
                    <a href={download.downloadUrl} download>
                      <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
                      Download
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredDownloads.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              Keine Downloads gefunden. Versuche einen anderen Suchbegriff oder eine andere Kategorie.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

