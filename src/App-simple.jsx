import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

// Components
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import ThemeProvider from './components/ThemeProvider'

// Simple Pages
function Home() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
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
    </div>
  )
}

function Videos() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">Videos</h1>
        <p className="text-xl text-muted-foreground">
          Alle meine YouTube-Videos an einem Ort
        </p>
      </div>
    </div>
  )
}

function Downloads() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">Downloads</h1>
        <p className="text-xl text-muted-foreground">
          Spiele, Mods, Tools und Maps zum kostenlosen Download
        </p>
      </div>
    </div>
  )
}

function VIP() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">VIP Bereich</h1>
        <p className="text-xl text-muted-foreground">
          Exklusive Inhalte für VIP-Mitglieder
        </p>
      </div>
    </div>
  )
}

function Contact() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">Kontakt</h1>
        <p className="text-xl text-muted-foreground">
          Lass uns in Verbindung bleiben!
        </p>
      </div>
    </div>
  )
}

function AdminPanel() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">Admin Panel</h1>
        <p className="text-xl text-muted-foreground">
          Website-Verwaltung
        </p>
      </div>
    </div>
  )
}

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

