import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Smartphone, Wrench, Check } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { skillCategories, engineeringPractices } from '../../data/skills';

const iconMap = {
  Code2,
  Layout,
  Server,
  Database,
  Smartphone,
  Wrench,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#26352C] bg-[#090D0B] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies &amp; Engineering Toolkit"
          description="Practical stack across frontend interfaces, backend APIs, relational/NoSQL databases, and software engineering fundamentals."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group rounded-2xl border border-[#26352C] bg-[#151F19] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981]/50"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#26352C] bg-[#111915] text-[#10B981] transition-colors group-hover:border-[#10B981]/50 group-hover:bg-[#10B981]/10">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-[#F5F7F5]">{category.title}</h3>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#9CA8A0]">
                  {category.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-[#26352C] bg-[#111915] px-2.5 py-1 font-mono text-xs text-[#F5F7F5]/90 transition-colors group-hover:border-[#26352C] group-hover:text-[#F5F7F5]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Software Engineering Practices Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-8 rounded-2xl border border-[#26352C] bg-[#111915] p-6 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-bold text-[#F5F7F5]">
                Software Engineering &amp; Architecture Practices
              </h3>
              <p className="mt-1 text-xs text-[#9CA8A0]">
                Core disciplines applied across academic coursework and full-stack projects
              </p>
            </div>
            <span className="font-mono text-xs text-[#10B981]">Confirmed Practices</span>
          </div>

          <ul className="mt-5 flex flex-wrap gap-2.5">
            {engineeringPractices.map((practice) => (
              <li
                key={practice}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#26352C] bg-[#151F19] px-3 py-1.5 text-xs font-medium text-[#F5F7F5]/90"
              >
                <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                <span>{practice}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

