import { Hero } from './components/Hero'
import { FrictionGrid } from './components/FrictionGrid'
import { BeforeAfterSlider } from './components/BeforeAfterSlider'
import { Engineering } from './components/Engineering'
import { Closing } from './components/Closing'

function App() {
  return (
    <main className="bg-zinc-950 min-h-screen text-white overflow-x-hidden">
      <Hero />
      <FrictionGrid />

      {/* 02 — Validador Visual */}
      <section className="border-t border-white/10">
        <div className="px-6 lg:px-16 xl:px-24 py-12 border-b border-white/10">
          <p className="font-mono text-xs text-zinc-600 uppercase tracking-widest">
            02 — Validador Visual
          </p>
          <h2 className="text-white text-2xl md:text-3xl font-bold mt-3 tracking-tight">
            O impacto visível do redesign.
          </h2>
        </div>
        <div className="px-6 lg:px-16 xl:px-24 py-16 flex justify-center">
          <BeforeAfterSlider />
        </div>
      </section>

      <Engineering />
      <Closing />
    </main>
  )
}

export default App
