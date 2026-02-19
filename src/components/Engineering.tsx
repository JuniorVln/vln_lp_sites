import { motion } from 'framer-motion'

const metrics = [
  { value: '20+', label: 'anos de experiência' },
  { value: '150+', label: 'projetos entregues' },
  { value: '< 1s', label: 'tempo de carregamento' },
  { value: '3', label: 'países atendidos' },
]

export function Engineering() {
  return (
    <section className="border-t border-white/10">
      {/* Section header */}
      <div className="px-6 lg:px-16 xl:px-24 py-12 border-b border-white/10">
        <p className="font-mono text-xs text-zinc-600 uppercase tracking-widest">
          03 — Nossa Engenharia
        </p>
      </div>

      <div className="px-6 lg:px-16 xl:px-24 py-24">
        <div className="max-w-5xl">
          {/* Statement */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-white text-4xl md:text-5xl font-black leading-tight tracking-tight"
          >
            Mais de 20 anos de experiência
            <br />
            fundindo Design Estratégico,
            <br />
            IA e Desenvolvimento Ágil.
          </motion.h2>

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
            className="text-zinc-400 text-lg leading-relaxed mt-8 max-w-2xl"
          >
            Não entregamos templates — construímos ativos digitais que escalam.
            Cada projeto é tratado como infraestrutura de negócio, não como
            peça gráfica.
          </motion.p>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10 border border-white/10"
          >
            {metrics.map((m) => (
              <div key={m.label} className="flex flex-col px-6 py-8 md:px-8">
                <span className="text-white font-black text-3xl md:text-4xl">
                  {m.value}
                </span>
                <span className="text-zinc-600 text-xs uppercase font-mono tracking-widest mt-2">
                  {m.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
