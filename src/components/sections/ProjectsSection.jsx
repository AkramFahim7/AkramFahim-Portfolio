import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Github, ExternalLink, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import ProjectPreview from '../projects/ProjectPreview';
import { projects } from '../../data/projects';

function ProjectActionButtons({ project, className = 'mt-6' }) {
  return (
    <div className={`${className} flex flex-wrap items-center gap-3`}>
      <Link
        to={`/projects/${project.slug}`}
        className="group inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-[#090D0B] transition-all hover:bg-[#34D399]"
      >
        <span>View Case Study</span>
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[#26352C] bg-[#111915] px-4 py-2.5 text-sm font-medium text-[#F5F7F5] transition-colors hover:border-[#10B981]/60 hover:text-[#34D399]"
        >
          <Github className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
          <span>GitHub</span>
        </a>
      )}

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[#26352C] bg-[#111915] px-4 py-2.5 text-sm font-medium text-[#F5F7F5] transition-colors hover:border-[#10B981]/60 hover:text-[#34D399]"
        >
          <ExternalLink className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
          <span>Live Demo</span>
        </a>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const flagshipProjects = projects.filter((p) => p.featured);
  const standardProjects = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="border-b border-[#26352C] bg-[#111915]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Software Systems Built for Real-World Workflows"
          description="Full-stack business automation, retail POS, personal finance, and AI-assisted applications with detailed engineering case studies."
        />

        {/* Flagship Projects: InvoiceFlow & Full-Stack POS System (stronger visual emphasis) */}
        <div className="mt-12 space-y-8">
          {flagshipProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group overflow-hidden rounded-2xl border border-[#26352C] bg-[#151F19] p-6 transition-all duration-300 hover:border-[#10B981]/50 sm:p-8"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className={index % 2 === 1 ? 'lg:order-2 lg:col-span-6' : 'lg:col-span-6'}>
                  <ProjectPreview project={project} />
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1 lg:col-span-6' : 'lg:col-span-6'}>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-md border border-[#10B981]/40 bg-[#10B981]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#34D399]">
                      PROJECT {project.id} · FEATURED
                    </span>
                    <span className="font-mono text-xs text-[#9CA8A0]">{project.category}</span>
                  </div>

                  <h3 className="mt-3 text-2xl font-bold text-[#F5F7F5] sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#10B981]">{project.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#9CA8A0] sm:text-base">
                    {project.overview}
                  </p>

                  {/* Key Features (top 4) */}
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {project.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#F5F7F5]/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[#26352C] bg-[#111915] px-2.5 py-1 font-mono text-[11px] text-[#9CA8A0]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <ProjectActionButtons project={project} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Projects 03 & 04: Expense Management System & LUMORA */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-2">
          {standardProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group flex flex-col justify-between gap-6 rounded-2xl border border-[#26352C] bg-[#151F19] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981]/50"
            >
              <div className="space-y-4">
                <ProjectPreview project={project} compact />

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-md border border-[#26352C] bg-[#111915] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#10B981]">
                      PROJECT {project.id}
                    </span>
                    <span className="font-mono text-xs text-[#9CA8A0]">{project.category}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-[#F5F7F5] sm:text-2xl">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#10B981]">{project.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#9CA8A0]">{project.overview}</p>
                </div>

                <ul className="space-y-1.5">
                  {project.features.slice(0, 4).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#F5F7F5]/90"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <ul className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[#26352C] bg-[#111915] px-2.5 py-1 font-mono text-[11px] text-[#9CA8A0]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <ProjectActionButtons project={project} className="mt-auto border-t border-[#26352C] pt-4" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
