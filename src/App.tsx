import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Footer } from './components/Footer'
import { PatternCard } from './components/PatternCard'
import { patterns } from './lib/patterns'

export default function App() {
  return (
    <div className="relative min-h-svh">
      <a href="#patterns" className="skip-link">
        Skip to patterns
      </a>
      <Nav />
      <Hero />
      <main
        id="patterns"
        className="mx-auto grid max-w-[75rem] grid-cols-1 gap-8 px-6 pb-16 md:grid-cols-2 md:gap-x-12 md:gap-y-14"
      >
        {patterns.map((p) => (
          <PatternCard key={p.id} pattern={p} />
        ))}
      </main>
      <Footer />
    </div>
  )
}
