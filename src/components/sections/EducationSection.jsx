import { motion } from 'framer-motion';
import { GraduationCap, Award, Sparkles } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { profile } from '../../data/profile';

export default function EducationSection() {
  return (
    <section id="education" className="border-b border-[#26352C] bg-[#090D0B] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Education Timeline */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Education"
              title="Academic Foundation"
              description="Formal software engineering education and analytical physical science background."
            />

            <div className="relative mt-10 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-[#26352C]">
              {profile.education.map((item, index) => (
                <motion.article
                  key={item.degree}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative pl-12"
                >
                  <span
                    className="absolute top-1.5 left-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#10B981] bg-[#090D0B] text-[#10B981]"
                    aria-hidden="true"
                  >
                    <GraduationCap className="h-3.5 w-3.5" />
                  </span>

                  <div className="rounded-2xl border border-[#26352C] bg-[#151F19] p-6 transition-colors hover:border-[#10B981]/50">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-0.5 font-mono text-xs font-medium text-[#34D399]">
                        {item.period}
                      </span>
                      <span className="font-mono text-xs text-[#9CA8A0]">{item.status}</span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-[#F5F7F5]">{item.degree}</h3>
                    <p className="mt-1 text-sm font-medium text-[#10B981]">{item.institution}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#9CA8A0]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Professional Strengths */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="h-full rounded-2xl border border-[#26352C] bg-[#111915] p-6 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[#F5F7F5]">Professional Strengths</h3>
                  <p className="text-xs text-[#9CA8A0]">
                    Core work habits for engineering teams &amp; clients
                  </p>
                </div>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {profile.strengths.map((strength) => (
                  <li
                    key={strength}
                    className="flex items-center gap-3 rounded-xl border border-[#26352C] bg-[#151F19] px-4 py-3 text-sm font-medium text-[#F5F7F5]"
                  >
                    <Sparkles className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

