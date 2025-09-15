import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'
import { ref, get } from 'firebase/database'
import { auth, database } from '../lib/firebase'
import CryptoJS from 'crypto-js'

// Admin authentication with Firebase Auth
export const adminAuth = {
  signIn: async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      return { success: true, user: userCredential.user }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  signOut: async () => {
    try {
      await signOut(auth)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  onAuthStateChanged: (callback) => {
    return onAuthStateChanged(auth, callback)
  }
}

// VIP authentication with Firebase Realtime Database
export const vipAuth = {
  signIn: async (username, password) => {
    try {
      // Get VIP users from database
      const vipUsersRef = ref(database, 'vipUsers')
      const snapshot = await get(vipUsersRef)
      const vipUsers = snapshot.val()

      if (!vipUsers) {
        return { success: false, error: 'No VIP users found' }
      }

      // Find user by username
      const userKey = Object.keys(vipUsers).find(key => 
        vipUsers[key].username === username
      )

      if (!userKey) {
        return { success: false, error: 'Invalid credentials' }
      }

      const user = vipUsers[userKey]
      
      // Verify password (in production, use proper hashing)
      const hashedPassword = CryptoJS.SHA256(password).toString()
      
      if (user.password !== hashedPassword) {
        return { success: false, error: 'Invalid credentials' }
      }

      // Store VIP session
      const vipSession = {
        id: userKey,
        username: user.username,
        loginTime: Date.now()
      }
      
      localStorage.setItem('vipSession', JSON.stringify(vipSession))
      
      return { success: true, user: vipSession }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  signOut: () => {
    localStorage.removeItem('vipSession')
    return { success: true }
  },

  getCurrentUser: () => {
    try {
      const session = localStorage.getItem('vipSession')
      return session ? JSON.parse(session) : null
    } catch {
      return null
    }
  },

  isAuthenticated: () => {
    const session = vipAuth.getCurrentUser()
    return session !== null
  }
}

// Hash password for VIP users (for admin panel)
export const hashPassword = (password) => {
  return CryptoJS.SHA256(password).toString()
}

