# Firebase Realtime Database Structure

Diese Datei dokumentiert die Struktur der Firebase Realtime Database für die Qfvjug-Website.

## Datenstruktur

```json
{
  "news": {
    "news_id_1": {
      "title": "Neues Minecraft Modpack verfügbar!",
      "content": "Detaillierte Beschreibung der News...",
      "date": "2025-01-15",
      "timestamp": 1705334400000,
      "author": "Qfvjug",
      "featured": true
    }
  },
  
  "downloads": {
    "download_id_1": {
      "title": "Minecraft Adventure Map",
      "description": "Eine epische Adventure Map mit über 10 Stunden Spielzeit.",
      "category": "maps",
      "version": "1.20.1",
      "size": "25 MB",
      "downloadCount": 1250,
      "releaseDate": "2025-01-10",
      "changelog": "Initial release with 5 unique dungeons",
      "downloadUrl": "https://example.com/download/adventure-map.zip",
      "screenshots": [
        "https://example.com/screenshots/map1.jpg",
        "https://example.com/screenshots/map2.jpg"
      ],
      "featured": true,
      "vipOnly": false
    }
  },
  
  "vipUsers": {
    "vip_user_id_1": {
      "username": "vip_user_1",
      "password": "hashed_password_here",
      "email": "user@example.com",
      "joinDate": "2025-01-01",
      "lastLogin": 1705334400000,
      "active": true
    }
  },
  
  "vipContent": {
    "vip_content_id_1": {
      "type": "download",
      "title": "Exclusive Minecraft Shader Pack",
      "description": "Ein exklusiver Shader Pack nur für VIP-Mitglieder.",
      "releaseDate": "2025-01-15",
      "downloadUrl": "https://example.com/vip/shader-pack.zip",
      "featured": true
    },
    "vip_content_id_2": {
      "type": "video",
      "title": "Behind the Scenes: Studio Tour",
      "description": "Exklusives Video: Ein Blick hinter die Kulissen meines Studios.",
      "releaseDate": "2025-01-12",
      "videoId": "dQw4w9WgXcQ",
      "featured": false
    }
  },
  
  "youtubeVideos": {
    "video_id_1": {
      "id": "dQw4w9WgXcQ",
      "title": "Minecraft Castle Build Tutorial",
      "description": "Learn how to build an epic castle in Minecraft!",
      "thumbnail": "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      "publishedAt": "2025-01-10T12:00:00Z",
      "duration": "PT15M30S",
      "viewCount": "25000",
      "category": "minecraft",
      "featured": false,
      "lastUpdated": 1705334400000
    }
  },
  
  "settings": {
    "site": {
      "title": "Qfvjug - Offizielle Webseite",
      "description": "Offizielle Webseite für den YouTube-Kanal",
      "featuredVideo": "dQw4w9WgXcQ",
      "maintenanceMode": false
    },
    "youtube": {
      "channelId": "UCdQw4w9WgXcQ",
      "apiKey": "your_youtube_api_key_here",
      "lastSync": 1705334400000
    },
    "social": {
      "youtube": "https://youtube.com/@qfvjug",
      "discord": "https://discord.gg/qfvjug",
      "github": "https://github.com/qfvjug"
    }
  }
}
```

## Kategorien

### Download-Kategorien
- `games` - Spiele
- `mods` - Mods
- `tools` - Tools
- `maps` - Maps

### Video-Kategorien
- `minecraft` - Minecraft
- `unity` - Unity
- `challenges` - Challenges
- `tutorials` - Tutorials
- `other` - Andere

### VIP-Content-Typen
- `download` - Download
- `video` - Video
- `news` - Exklusive News

## Sicherheitsregeln

```json
{
  "rules": {
    ".read": true,
    "news": {
      ".write": "auth != null"
    },
    "downloads": {
      ".write": "auth != null"
    },
    "vipUsers": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "vipContent": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "youtubeVideos": {
      ".write": "auth != null"
    },
    "settings": {
      ".write": "auth != null"
    }
  }
}
```

## Umgebungsvariablen

Erstelle eine `.env` Datei im Projektroot:

```env
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_DATABASE_URL=https://your_project-default-rtdb.firebaseio.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123456789:web:abcdef123456

REACT_APP_YOUTUBE_API_KEY=your_youtube_api_key
REACT_APP_YOUTUBE_CHANNEL_ID=your_channel_id
```

