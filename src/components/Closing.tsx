import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export function Closing() {
  return (
    <section className="border-t border-white/10">
      {/* Section header */}
      <div className="px-6 lg:px-16 xl:px-24 py-12 border-b border-white/10">
        <p className="font-mono text-xs text-zinc-600 uppercase tracking-widest">
          04 — Próximo Passo
        </p>
      </div>

      {/* Main content */}
      <div className="px-6 lg:px-16 xl:px-24 py-32 flex flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-white text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] max-w-3xl"
        >
          Pare de perder negócios por uma interface amadora.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          className="text-zinc-400 text-lg leading-relaxed mt-6 max-w-xl"
        >
          Uma reunião técnica de 30 minutos pode identificar os gargalos que
          estão custando contratos para você hoje.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 bg-white text-zinc-950 font-bold px-10 py-4 rounded cursor-pointer hover:bg-zinc-100 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-zinc-950"
          >
            Agendar Reunião Técnica
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </motion.button>
          <p className="font-mono text-xs text-zinc-600 uppercase tracking-widest">
            Sem compromisso · Diagnóstico gratuito · Resposta em 24h
          </p>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/5 px-6 lg:px-16 xl:px-24 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-zinc-700 text-xs font-mono">
          © {new Date().getFullYear()} Volna Labs — Engenharia Web &amp; Design Estratégico
        </p>
        <p className="text-zinc-700 text-xs font-mono">
          contato@volnalabs.com
        </p>
      </div>
    </section>
  )
}
