import { useEffect, useState } from 'react'
import { Description } from './components/Description'
import { Footer } from './components/Footer'
import { Header, type ThemeMode } from './components/Header'
import { Skills } from './components/Skills'

const THEME_STORAGE_KEY = 'nfdl-theme'

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'dark'
  }
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
  if (stored === 'dark' || stored === 'light') {
    return stored
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div id="top" className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" className="main-content">
        <Description />
        <Skills />
      </main>
      <Footer />
    </div>
  )
}

export default App
