import { motion } from 'framer-motion';
import { Layers, Shield, Cpu, Briefcase, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { profile } from '../../data/profile';

const pillarIcons = [Layers, Shield, Cpu];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#26352C] bg-[#111915]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Practical Software With Clean Architecture"
          description="Grounded in software engineering fundamentals, database design, and full-stack delivery."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Narrative & Engineering Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="rounded-2xl border border-[#26352C] bg-[#151F19] p-6 sm:p-7">
              <p className="text-base leading-relaxed text-[#F5F7F5]/95">
                {profile.about.summary}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#9CA8A0]">
                {profile.about.secondary}
              </p>

              <div className="mt-6 grid gap-4 border-t border-[#26352C] pt-6 sm:grid-cols-3">
                {profile.about.highlights.map((pillar, index) => {
                  const Icon = pillarIcons[index % pillarIcons.length];
                  return (
                    <div key={pillar.title} className="space-y-2">
                      <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#26352C] bg-[#111915] text-[#10B981]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm font-semibold text-[#F5F7F5]">{pillar.title}</h3>
                      <p className="text-xs leading-relaxed text-[#9CA8A0]">{pillar.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Freelance & Client Services */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="h-full rounded-2xl border border-[#26352C] bg-[#111915] p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[#F5F7F5]">Freelance Solutions</h3>
                  <p className="text-xs text-[#9CA8A0]">
                    Services backed by documented project experience
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-4">
                {profile.services.map((service) => (
                  <li
                    key={service.title}
                    className="rounded-xl border border-[#26352C] bg-[#151F19] p-4 transition-colors hover:border-[#10B981]/45"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="text-sm font-semibold text-[#F5F7F5]">{service.title}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#9CA8A0]">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

