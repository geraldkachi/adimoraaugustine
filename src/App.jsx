import Header from './components/Header'
import Hero from './components/Hero'
import Work from './components/Work'
import { Experience, About, Contact, Footer } from './components/Sections'

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-[16.5px] leading-relaxed text-ink transition-colors dark:bg-night dark:text-zinc-100">
      <Header />
      <main id="top">
        <Hero />
        <Work />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
