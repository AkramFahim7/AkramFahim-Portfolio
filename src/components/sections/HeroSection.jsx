import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Code2,
  Database,
  ShieldCheck,
} from 'lucide-react';
import { profile } from '../../data/profile';

export default function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#26352C] bg-[#090D0B] pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Subtle animated technical grid & emerald ambient glow */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.16, 0.28, 0.16], scale: [1, 1.04, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#10B981]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#090D0B] to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Identity, Headline, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#26352C] bg-[#111915] px-3.5 py-1.5 text-xs font-medium text-[#9CA8A0]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span>{profile.hero.availabilityBadge}</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#10B981]">
              <span className="font-mono tracking-wide uppercase">{profile.name}</span>
              <span className="text-[#26352C]" aria-hidden="true">
                /
              </span>
              <span className="text-[#9CA8A0]">{profile.title}</span>
            </div>

            <h1 className="mt-4 text-4xl leading-[1.12] font-extrabold tracking-tight text-[#F5F7F5] sm:text-5xl lg:text-[3.35rem]">
              {profile.hero.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F5F7F5]/90 sm:text-lg">
              {profile.hero.intro}
            </p>

            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#9CA8A0]">
              {profile.hero.supporting}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5 py-3 text-sm font-semibold text-[#090D0B] transition-all hover:-translate-y-0.5 hover:bg-[#34D399] cursor-pointer"
              >
                <span>View My Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={profile.resumeUrl}
                download="Akram_Fahim_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-[#26352C] bg-[#151F19] px-5 py-3 text-sm font-semibold text-[#F5F7F5] transition-all hover:-translate-y-0.5 hover:border-[#10B981]/60 hover:bg-[#111915]"
              >
                <Download className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social & Location Row */}
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#26352C]/80 pt-6 text-sm text-[#9CA8A0]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#F5F7F5]/90 transition-colors hover:text-[#10B981]"
              >
                <Github className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#F5F7F5]/90 transition-colors hover:text-[#10B981]"
              >
                <Linkedin className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <span className="inline-flex items-center gap-1.5 text-[#9CA8A0]">
                <MapPin className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            </div>
          </motion.div>

          {/* Right column: Profile Frame + Engineering Architecture Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#26352C] bg-[#111915] p-5 shadow-2xl shadow-black/40 sm:p-6">
              {/* Profile Portrait Placeholder / Swappable Image Slot */}
              <div className="flex items-center gap-4 border-b border-[#26352C] pb-5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#26352C] bg-[#151F19]">
                  {profile.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt={`${profile.name} — ${profile.title}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#151F19] to-[#090D0B]"
                      aria-label="Akram Fahim profile avatar placeholder"
                    >
                      <span className="font-display text-2xl font-bold tracking-tight text-[#10B981]">
                        AF
                      </span>
                      <span className="font-mono text-[10px] tracking-widest text-[#9CA8A0] uppercase">
                        SWE
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="font-display text-lg font-bold text-[#F5F7F5]">{profile.name}</p>
                  <p className="mt-0.5 text-xs font-medium text-[#10B981]">
                    BSc (Hons) Software Engineering
                  </p>
                  <p className="mt-1 truncate text-xs text-[#9CA8A0]">
                    The Open University of Sri Lanka
                  </p>
                </div>
              </div>

              {/* Technical Focus Snapshot */}
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between font-mono text-xs text-[#9CA8A0]">
                  <span>CORE ENGINEERING FOCUS</span>
                  <span className="text-[#10B981]">2023 – Present</span>
                </div>

                <div className="grid gap-2.5">
                  <div className="flex items-start gap-3 rounded-xl border border-[#26352C] bg-[#151F19] p-3">
                    <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#F5F7F5]">Full-Stack Web Apps</p>
                      <p className="mt-0.5 text-xs text-[#9CA8A0]">
                        React.js, Node.js, Express.js, Laravel, Flask
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-[#26352C] bg-[#151F19] p-3">
                    <Database className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#F5F7F5]">Relational &amp; NoSQL Data</p>
                      <p className="mt-0.5 text-xs text-[#9CA8A0]">
                        MySQL, PostgreSQL, MongoDB, SQLite, ACID Transactions
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-[#26352C] bg-[#151F19] p-3">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#F5F7F5]">
                        Security, Automation &amp; Testing
                      </p>
                      <p className="mt-0.5 text-xs text-[#9CA8A0]">
                        JWT Auth, RBAC, Node-Cron, PDFKit, PHPUnit
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Terminal Status Footer */}
              <div className="mt-5 flex items-center justify-between rounded-lg border border-[#26352C] bg-[#090D0B] px-3.5 py-2.5 font-mono text-xs">
                <span className="text-[#9CA8A0]">
                  <span className="text-[#10B981]">$</span> status --available
                </span>
                <span className="text-[#34D399]">Internships &amp; Freelance</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

