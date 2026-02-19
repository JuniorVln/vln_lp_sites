import { motion } from 'framer-motion'

const cards = [
  {
    num: '01',
    title: 'Design Estratégico.',
    body: 'Arquitetura de informação orientada à conversão. UX que reduz atrito e guia o visitante à ação com precisão cirúrgica.',
    bullets: ['→ Hierarquia visual', '→ Fluxo de conversão', '→ Copy estrutural'],
  },
  {
    num: '02',
    title: 'Stack Moderno.',
    body: 'React, Tailwind, Edge computing. Velocidade não é feature — é métrica de conversão. Cada 100ms de latência custa receita.',
    bullets: ['→ Core Web Vitals 95+', '→ Edge deployment', '→ Zero JS desnecessário'],
  },
  {
    num: '03',
    title: 'Otimização de Conversão (CRO).',
    body: 'Design orientado a dados e redução de atrito comercial em cada touchpoint da jornada do comprador.',
    bullets: ['→ A/B testing estrutural', '→ Heatmap-driven design', '→ Funil auditado'],
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
}

export function FrictionGrid() {
  return (
    <section className="border-t border-white/10">
      {/* Section header */}
      <div className="px-6 lg:px-16 xl:px-24 py-12 border-b border-white/10">
        <p className="font-mono text-xs text-zinc-600 uppercase tracking-widest">
          01 — O Abismo
        </p>
        <h2 className="text-white text-2xl md:text-3xl font-bold mt-3 tracking-tight">
          Por que a maioria das empresas perde contratos antes de abrir a boca.
        </h2>
      </div>

      {/* Cards grid — gap-px with bg-white/10 creates table-border effect */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10"
      >
        {cards.map((card) => (
          <motion.div
            key={card.num}
            variants={cardVariants}
            className="bg-zinc-950 p-8 md:p-10 flex flex-col"
          >
            <span className="font-mono text-sm text-zinc-700">{card.num}</span>
            <h3 className="text-white font-bold text-xl mt-4 leading-snug">
              {card.title}
            </h3>
            <p className="text-zinc-400 text-sm mt-3 leading-relaxed flex-1">
              {card.body}
            </p>
            <ul className="mt-6 space-y-1.5">
              {card.bullets.map((b) => (
                <li key={b} className="text-zinc-600 text-xs font-mono">
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
