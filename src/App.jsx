import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

// Components
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import ThemeProvider from './components/ThemeProvider'

// Pages
import Home from './pages/Home-working'
import Videos from './pages/Videos'
import Downloads from './pages/Downloads'
import VIP from './pages/VIP'
import Contact from './pages/Contact'
import AdminPanel from './pages/AdminPanel'

function App() {
  return (
    <ThemeProvider>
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
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App

