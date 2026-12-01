import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#26352C] bg-[#111915] px-3 py-1 font-mono text-xs font-medium tracking-wider text-[#10B981] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#F5F7F5] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#9CA8A0] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}

