import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'
import { getAuth } from 'firebase/auth'

// Firebase configuration
// TODO: Replace with actual Firebase project configuration
const firebaseConfig = {
  apiKey: "demo-api-key",
  authDomain: "qfvjug-website.firebaseapp.com",
  databaseURL: "https://qfvjug-website-default-rtdb.firebaseio.com",
  projectId: "qfvjug-website",
  storageBucket: "qfvjug-website.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firebase services
export const database = getDatabase(app)
export const auth = getAuth(app)

export default app

