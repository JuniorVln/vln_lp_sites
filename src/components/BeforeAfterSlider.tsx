import { useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckSquare } from 'lucide-react'

const beforeItems = [
  'Fonte inconsistente',
  'CTA enterrado',
  'Sem hierarquia visual',
  'Mobile quebrado',
]

const afterItems = [
  'Tipografia com intenção',
  'CTA acima da dobra',
  'Hierarquia clara',
  'Mobile-first',
]

export function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const pct = Math.min(95, Math.max(5, (x / rect.width) * 100))
    setSliderPos(pct)
  }, [])

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault()
    setIsDragging(true)
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
    updateSlider(e.clientX)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return
    updateSlider(e.clientX)
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full max-w-4xl"
    >
      {/* Slider container */}
      <div
        ref={containerRef}
        className="relative h-80 md:h-[420px] overflow-hidden border border-white/10 select-none cursor-col-resize"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* AFTER panel (right — full width, clipped by sliderPos) */}
        <div className="absolute inset-0 bg-zinc-800 flex flex-col justify-between p-8">
          {/* Top label */}
          <span className="font-mono text-xs text-white font-bold uppercase tracking-widest self-end">
            DEPOIS
          </span>

          {/* Center content */}
          <div className="flex flex-col items-center gap-5 text-center">
            <CheckSquare
              size={32}
              className="text-white"
              strokeWidth={1.5}
            />
            <p className="text-white font-bold text-lg">
              Site de Alta Performance
            </p>
            <ul className="flex flex-col gap-1.5 text-left">
              {afterItems.map((item) => (
                <li key={item} className="text-zinc-200 text-sm font-mono">
                  → {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom metric */}
          <div className="flex justify-center">
            <span className="font-mono text-xs text-zinc-400 border border-white/20 px-4 py-1.5">
              Conversão: alta
            </span>
          </div>
        </div>

        {/* BEFORE panel (left — clipped) */}
        <div
          className="absolute inset-0 bg-zinc-900 flex flex-col justify-between p-8"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          {/* Top label */}
          <span className="font-mono text-xs text-zinc-600 uppercase tracking-widest">
            ANTES
          </span>

          {/* Center content */}
          <div className="flex flex-col items-center gap-5 text-center">
            <AlertTriangle
              size={32}
              className="text-zinc-600"
              strokeWidth={1.5}
            />
            <p className="text-zinc-400 font-bold text-lg">
              Site sem Estratégia
            </p>
            <ul className="flex flex-col gap-1.5 text-left">
              {beforeItems.map((item) => (
                <li key={item} className="text-zinc-500 text-sm font-mono">
                  ✕ {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom metric */}
          <div className="flex justify-center">
            <span className="font-mono text-xs text-zinc-600 border border-white/10 px-4 py-1.5">
              Conversão: baixa
            </span>
          </div>
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-px bg-white/80 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        />

        {/* Handle — square (brutalista) */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white flex items-center justify-center pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="flex gap-0.5">
            <div className="w-px h-4 bg-zinc-400" />
            <div className="w-px h-4 bg-zinc-400" />
          </div>
        </div>

        {/* Drag hint */}
        {!isDragging && sliderPos === 50 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none">
            <span className="font-mono text-white/40 text-xs uppercase tracking-widest">
              ← arraste →
            </span>
          </div>
        )}
      </div>

      {/* Label below */}
      <p className="text-zinc-600 text-xs text-center mt-5 font-mono uppercase tracking-widest">
        O impacto do redesign na percepção de valor.
      </p>
    </motion.div>
  )
}
