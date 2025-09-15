// Mock data for development and demo purposes

export const mockNews = [
  {
    id: 'news_1',
    title: 'Neues Minecraft Modpack verfügbar!',
    content: 'Das neue Modpack "Survival Plus" ist jetzt verfügbar und bringt über 100 neue Mods mit sich.',
    date: '2025-01-15',
    timestamp: 1705334400000,
    author: 'Qfvjug',
    featured: true
  },
  {
    id: 'news_2',
    title: 'VIP-Bereich mit exklusiven Downloads erweitert',
    content: 'Der VIP-Bereich wurde um neue exklusive Downloads und frühe Releases erweitert.',
    date: '2025-01-10',
    timestamp: 1704902400000,
    author: 'Qfvjug',
    featured: false
  },
  {
    id: 'news_3',
    title: 'Discord Server erreicht 1000 Mitglieder!',
    content: 'Unser Discord Server hat die 1000 Mitglieder-Marke erreicht! Vielen Dank für eure Unterstützung.',
    date: '2025-01-05',
    timestamp: 1704470400000,
    author: 'Qfvjug',
    featured: false
  }
]

export const mockDownloads = [
  {
    id: 'download_1',
    title: 'Minecraft Adventure Map',
    description: 'Eine epische Adventure Map mit über 10 Stunden Spielzeit.',
    category: 'maps',
    version: '1.20.1',
    size: '25 MB',
    downloadCount: 1250,
    releaseDate: '2025-01-10',
    changelog: 'Initial release with 5 unique dungeons',
    downloadUrl: '#',
    screenshots: [
      'https://via.placeholder.com/400x225/1f2937/ffffff?text=Screenshot+1',
      'https://via.placeholder.com/400x225/1f2937/ffffff?text=Screenshot+2'
    ],
    featured: true,
    vipOnly: false
  },
  {
    id: 'download_2',
    title: 'Unity FPS Controller',
    description: 'Ein vollständiger First-Person-Shooter Controller für Unity.',
    category: 'tools',
    version: '2.1.0',
    size: '5 MB',
    downloadCount: 850,
    releaseDate: '2025-01-08',
    changelog: 'Added weapon switching and improved movement',
    downloadUrl: '#',
    screenshots: [
      'https://via.placeholder.com/400x225/1f2937/ffffff?text=Unity+Tool'
    ],
    featured: false,
    vipOnly: false
  },
  {
    id: 'download_3',
    title: 'Survival Plus Mod',
    description: 'Erweitert Minecraft um neue Survival-Mechaniken.',
    category: 'mods',
    version: '1.0.5',
    size: '12 MB',
    downloadCount: 2100,
    releaseDate: '2025-01-05',
    changelog: 'Fixed compatibility issues with Forge 47.2.0',
    downloadUrl: '#',
    screenshots: [
      'https://via.placeholder.com/400x225/1f2937/ffffff?text=Mod+Preview'
    ],
    featured: false,
    vipOnly: false
  }
]

export const mockVipUsers = [
  {
    id: 'vip_1',
    username: 'vip',
    password: 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f', // SHA256 of 'demo123'
    email: 'vip@example.com',
    joinDate: '2025-01-01',
    lastLogin: 1705334400000,
    active: true
  }
]

export const mockVipContent = [
  {
    id: 'vip_1',
    type: 'download',
    title: 'Exclusive Minecraft Shader Pack',
    description: 'Ein exklusiver Shader Pack nur für VIP-Mitglieder.',
    releaseDate: '2025-01-15',
    downloadUrl: '#',
    featured: true
  },
  {
    id: 'vip_2',
    type: 'video',
    title: 'Behind the Scenes: Studio Tour',
    description: 'Exklusives Video: Ein Blick hinter die Kulissen meines Studios.',
    releaseDate: '2025-01-12',
    videoId: 'dQw4w9WgXcQ',
    featured: false
  },
  {
    id: 'vip_3',
    type: 'download',
    title: 'Early Access: Unity Game Template',
    description: 'Früher Zugang zu meinem neuen Unity Game Template.',
    releaseDate: '2025-01-10',
    downloadUrl: '#',
    featured: false
  }
]

export const mockYouTubeVideos = [
  {
    id: 'dQw4w9WgXcQ',
    title: 'Minecraft Castle Build Tutorial',
    description: 'Learn how to build an epic castle in Minecraft!',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    publishedAt: '2025-01-10T12:00:00Z',
    duration: 'PT15M30S',
    viewCount: '25000',
    category: 'minecraft',
    featured: false
  },
  {
    id: 'dQw4w9WgXcQ',
    title: 'Unity Game Development Basics',
    description: 'Getting started with Unity game development.',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    publishedAt: '2025-01-08T12:00:00Z',
    duration: 'PT22M15S',
    viewCount: '18000',
    category: 'unity',
    featured: false
  },
  {
    id: 'dQw4w9WgXcQ',
    title: '24 Hour Minecraft Challenge',
    description: 'Can I survive 24 hours in hardcore Minecraft?',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    publishedAt: '2025-01-05T12:00:00Z',
    duration: 'PT45M20S',
    viewCount: '50000',
    category: 'challenges',
    featured: true
  }
]

export const mockSettings = {
  site: {
    title: 'Qfvjug - Offizielle Webseite',
    description: 'Offizielle Webseite für den YouTube-Kanal',
    featuredVideo: 'dQw4w9WgXcQ',
    maintenanceMode: false
  },
  youtube: {
    channelId: 'UCdQw4w9WgXcQ',
    lastSync: 1705334400000
  },
  social: {
    youtube: 'https://youtube.com/@qfvjug',
    discord: 'https://discord.gg/qfvjug',
    github: 'https://github.com/qfvjug'
  }
}

