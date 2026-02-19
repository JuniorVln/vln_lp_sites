import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

function fadeItem(delay: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: 'easeOut' as const, delay },
  }
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 py-24 lg:px-16 xl:px-24">
      {/* Thin top border as visual anchor */}
      <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />

      <div className="max-w-5xl w-full">
        {/* Studio label */}
        <motion.p
          {...fadeItem(0)}
          className="font-mono text-xs text-zinc-600 uppercase tracking-widest mb-10"
        >
          Estúdio de Engenharia Web &amp; Design Estratégico
        </motion.p>

        {/* Headline */}
        <motion.h1
          {...fadeItem(0.1)}
          className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-8"
        >
          <span className="text-white">Seu site atual está </span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">
            destruindo suas vendas
          </span>
          <span className="text-white">
            {' '}
            antes mesmo do primeiro contato.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          {...fadeItem(0.2)}
          className="text-zinc-400 text-lg leading-relaxed max-w-2xl mb-12"
        >
          A defasagem entre a sua autoridade no mercado e a sua infraestrutura
          web custa caro. Projetamos e desenvolvemos Landing Pages e Plataformas
          Web de altíssima performance.
        </motion.p>

        {/* CTA row */}
        <motion.div {...fadeItem(0.3)} className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 bg-white text-zinc-950 font-bold px-8 py-4 rounded cursor-pointer hover:bg-zinc-100 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-zinc-950"
          >
            Auditar meu site atual
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </motion.button>

          {/* Social proof line */}
          <p className="text-zinc-600 text-sm font-mono">
            20+ anos&nbsp;&nbsp;·&nbsp;&nbsp;150+ projetos&nbsp;&nbsp;·&nbsp;&nbsp;&lt; 1s load time
          </p>
        </motion.div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
    </section>
  )
}
