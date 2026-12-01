import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Github,
  ExternalLink,
  CheckCircle2,
  Lightbulb,
  Target,
  Layers,
} from 'lucide-react';
import ProjectPreview from '../components/projects/ProjectPreview';
import { projects, getProjectBySlug } from '../data/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (project) {
      document.title = `${project.name} — Case Study | Akram Fahim`;
    } else {
      document.title = 'Project Not Found | Akram Fahim';
    }
  }, [slug, project]);

  if (!project) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-[#10B981] uppercase">404 · Case Study Not Found</p>
        <h1 className="mt-3 text-3xl font-bold text-[#F5F7F5]">Project Not Found</h1>
        <p className="mt-3 text-sm text-[#9CA8A0]">
          The requested project case study does not exist or may have moved.
        </p>
        <Link
          to="/#projects"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#090D0B] transition-colors hover:bg-[#34D399]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </section>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const previousProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <article className="bg-[#090D0B] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#9CA8A0] transition-colors hover:text-[#10B981]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Projects</span>
        </Link>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-6 border-b border-[#26352C] pb-8"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md border border-[#10B981]/40 bg-[#10B981]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#34D399]">
              PROJECT {project.id}
            </span>
            <span className="font-mono text-xs text-[#9CA8A0]">{project.category}</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#F5F7F5] sm:text-4xl lg:text-5xl">
            {project.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-[#10B981]">{project.subtitle}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#9CA8A0]">
            {project.overview}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#090D0B] transition-colors hover:bg-[#34D399]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View GitHub Repository</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#26352C] bg-[#151F19] px-5 py-2.5 text-sm font-medium text-[#F5F7F5] transition-colors hover:border-[#10B981]/60 hover:text-[#34D399]"
              >
                <ExternalLink className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </motion.header>

        {/* Visual Showcase */}
        <div className="mt-8">
          <div className="rounded-2xl border border-[#26352C] bg-[#151F19] p-4 sm:p-6">
            <ProjectPreview project={project} />
          </div>
        </div>

        {/* Highlights / Metrics Strip */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-[#26352C] bg-[#111915] p-4"
            >
              <p className="font-mono text-xs text-[#9CA8A0] uppercase">{metric.label}</p>
              <p className="mt-1.5 text-sm font-bold text-[#F5F7F5]">{metric.value}</p>
            </div>
          ))}
        </div>

        {/* Problem Statement & Proposed Solution */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[#26352C] bg-[#151F19] p-6">
            <div className="flex items-center gap-2.5">
              <Target className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
              <h2 className="text-lg font-bold text-[#F5F7F5]">Problem Statement</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#9CA8A0]">
              {project.problemStatement}
            </p>
          </section>

          <section className="rounded-2xl border border-[#26352C] bg-[#151F19] p-6">
            <div className="flex items-center gap-2.5">
              <Lightbulb className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
              <h2 className="text-lg font-bold text-[#F5F7F5]">Proposed Solution</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#9CA8A0]">
              {project.proposedSolution}
            </p>
          </section>
        </div>

        {/* Features & Technology Stack */}
        <div className="mt-8 grid gap-6 md:grid-cols-12">
          <section className="rounded-2xl border border-[#26352C] bg-[#111915] p-6 md:col-span-7">
            <h2 className="text-lg font-bold text-[#F5F7F5]">Key Features</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm leading-relaxed text-[#F5F7F5]/90"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[#10B981]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[#26352C] bg-[#111915] p-6 md:col-span-5">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
              <h2 className="text-lg font-bold text-[#F5F7F5]">Technology Stack</h2>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-[#26352C] bg-[#151F19] px-3 py-1.5 font-mono text-xs text-[#F5F7F5]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Implementation Highlights */}
        <section className="mt-8 rounded-2xl border border-[#26352C] bg-[#151F19] p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#F5F7F5]">Implementation Highlights</h2>
          <ul className="mt-4 space-y-3">
            {project.implementationHighlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-[#26352C] bg-[#111915] p-4 text-sm leading-relaxed text-[#F5F7F5]/90"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#10B981]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Previous / Next Case Study Navigation */}
        <nav
          aria-label="Project Case Study Navigation"
          className="mt-12 flex flex-col justify-between gap-4 border-t border-[#26352C] pt-8 sm:flex-row"
        >
          {previousProject ? (
            <Link
              to={`/projects/${previousProject.slug}`}
              className="group flex items-center gap-3 rounded-xl border border-[#26352C] bg-[#111915] px-5 py-3.5 transition-colors hover:border-[#10B981]/60"
            >
              <ArrowLeft
                className="h-4 w-4 text-[#10B981] transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-[11px] text-[#9CA8A0] uppercase">Previous Project</p>
                <p className="text-sm font-semibold text-[#F5F7F5]">{previousProject.name}</p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex items-center justify-between gap-3 rounded-xl border border-[#26352C] bg-[#111915] px-5 py-3.5 text-right transition-colors hover:border-[#10B981]/60 sm:justify-end"
            >
              <div>
                <p className="font-mono text-[11px] text-[#9CA8A0] uppercase">Next Project</p>
                <p className="text-sm font-semibold text-[#F5F7F5]">{nextProject.name}</p>
              </div>
              <ArrowRight
                className="h-4 w-4 text-[#10B981] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}

