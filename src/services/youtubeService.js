// YouTube API Service
// Note: In production, API calls should be made from a backend to protect API keys

const YOUTUBE_API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY || 'demo-key'
const CHANNEL_ID = process.env.REACT_APP_YOUTUBE_CHANNEL_ID || 'UCdQw4w9WgXcQ'

export const youtubeService = {
  // Get channel statistics (subscriber count, view count, etc.)
  getChannelStats: async () => {
    try {
      if (YOUTUBE_API_KEY === 'demo-key') {
        // Return mock data for demo
        return {
          subscriberCount: '12.5K',
          viewCount: '250K+',
          videoCount: '150'
        }
      }

      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${CHANNEL_ID}&key=${YOUTUBE_API_KEY}`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch channel stats')
      }

      const data = await response.json()
      const stats = data.items[0]?.statistics

      if (!stats) {
        throw new Error('No channel statistics found')
      }

      return {
        subscriberCount: formatNumber(stats.subscriberCount),
        viewCount: formatNumber(stats.viewCount),
        videoCount: stats.videoCount
      }
    } catch (error) {
      console.error('Error fetching channel stats:', error)
      // Return fallback data
      return {
        subscriberCount: '12.5K',
        viewCount: '250K+',
        videoCount: '150'
      }
    }
  },

  // Get latest videos from channel
  getChannelVideos: async (maxResults = 50) => {
    try {
      if (YOUTUBE_API_KEY === 'demo-key') {
        // Return mock data for demo
        return [
          {
            id: 'dQw4w9WgXcQ',
            title: 'Minecraft Castle Build Tutorial',
            description: 'Learn how to build an epic castle in Minecraft!',
            thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
            publishedAt: '2025-01-10T12:00:00Z',
            duration: 'PT15M30S',
            viewCount: '25000',
            category: 'minecraft'
          },
          {
            id: 'dQw4w9WgXcQ',
            title: 'Unity Game Development Basics',
            description: 'Getting started with Unity game development.',
            thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
            publishedAt: '2025-01-08T12:00:00Z',
            duration: 'PT22M15S',
            viewCount: '18000',
            category: 'unity'
          },
          {
            id: 'dQw4w9WgXcQ',
            title: '24 Hour Minecraft Challenge',
            description: 'Can I survive 24 hours in hardcore Minecraft?',
            thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
            publishedAt: '2025-01-05T12:00:00Z',
            duration: 'PT45M20S',
            viewCount: '50000',
            category: 'challenges'
          }
        ]
      }

      // Get channel uploads playlist
      const channelResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${CHANNEL_ID}&key=${YOUTUBE_API_KEY}`
      )
      
      if (!channelResponse.ok) {
        throw new Error('Failed to fetch channel info')
      }

      const channelData = await channelResponse.json()
      const uploadsPlaylistId = channelData.items[0]?.contentDetails?.relatedPlaylists?.uploads

      if (!uploadsPlaylistId) {
        throw new Error('No uploads playlist found')
      }

      // Get videos from uploads playlist
      const videosResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=${maxResults}&key=${YOUTUBE_API_KEY}`
      )

      if (!videosResponse.ok) {
        throw new Error('Failed to fetch videos')
      }

      const videosData = await videosResponse.json()
      
      // Get additional video details
      const videoIds = videosData.items.map(item => item.snippet.resourceId.videoId).join(',')
      
      const detailsResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=contentDetails,statistics&id=${videoIds}&key=${YOUTUBE_API_KEY}`
      )

      const detailsData = await detailsResponse.json()

      // Combine data
      const videos = videosData.items.map(item => {
        const videoId = item.snippet.resourceId.videoId
        const details = detailsData.items.find(d => d.id === videoId)
        
        return {
          id: videoId,
          title: item.snippet.title,
          description: item.snippet.description,
          thumbnail: item.snippet.thumbnails.maxres?.url || item.snippet.thumbnails.high?.url,
          publishedAt: item.snippet.publishedAt,
          duration: details?.contentDetails?.duration || 'PT0S',
          viewCount: details?.statistics?.viewCount || '0',
          category: categorizeVideo(item.snippet.title, item.snippet.description)
        }
      })

      return videos
    } catch (error) {
      console.error('Error fetching videos:', error)
      return []
    }
  }
}

// Helper function to format numbers
function formatNumber(num) {
  const number = parseInt(num)
  if (number >= 1000000) {
    return (number / 1000000).toFixed(1) + 'M'
  } else if (number >= 1000) {
    return (number / 1000).toFixed(1) + 'K'
  }
  return number.toString()
}

// Helper function to categorize videos based on title and description
function categorizeVideo(title, description) {
  const text = (title + ' ' + description).toLowerCase()
  
  if (text.includes('minecraft')) return 'minecraft'
  if (text.includes('unity')) return 'unity'
  if (text.includes('challenge')) return 'challenges'
  if (text.includes('tutorial') || text.includes('how to')) return 'tutorials'
  
  return 'other'
}

// Helper function to parse YouTube duration format (PT15M30S)
export function parseDuration(duration) {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!match) return '0:00'
  
  const hours = parseInt(match[1]) || 0
  const minutes = parseInt(match[2]) || 0
  const seconds = parseInt(match[3]) || 0
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  } else {
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }
}

