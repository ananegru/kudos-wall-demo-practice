import { useEffect } from 'react'
import { Navigation, SlideProvider } from '@deckio/deck-engine'
import { ThemeProvider } from './components/theme-provider'
import Aurora from '@/components/ui/aurora'
import project from '../deck.config.js'

export default function App() {
  const { accent, id, slides, theme, title } = project
  const auroraColors = project.aurora?.colors ?? ['#0ea5e9', '#6366f1', '#8b5cf6']

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accent)
    document.title = title
  }, [accent, title])

  return (
    <ThemeProvider defaultTheme="dark">
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
          <Aurora colorStops={auroraColors} amplitude={1.0} blend={0.5} speed={0.6} />
        </div>
        <div style={{ position: 'relative', zIndex: 1, height: '100%' }}>
          <SlideProvider totalSlides={slides.length} project={id} slides={slides} theme={theme}>
            <Navigation />
            <div className="deck" data-project-id={id}>
              {slides.map((SlideComponent, index) => (
                <SlideComponent key={`${id}-slide-${index}`} index={index} project={project} />
              ))}
            </div>
          </SlideProvider>
        </div>
      </div>
    </ThemeProvider>
  )
}
