import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';

const quickLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (sectionId) => {
    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <footer className="border-t border-[#26352C] bg-[#090D0B]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <Link
              to="/"
              onClick={() => handleLinkClick('home')}
              className="font-display text-lg font-bold tracking-wide text-[#F5F7F5]"
            >
              AKRAM <span className="text-[#10B981]">FAHIM</span>
            </Link>
            <p className="mt-2 text-sm font-medium text-[#F5F7F5]/90">{profile.title}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#9CA8A0]">
              Based in {profile.location}. Building reliable full-stack applications, RESTful APIs,
              and business automation systems.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#9CA8A0] uppercase">
              Quick Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5">
              {quickLinks.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className="text-sm text-[#9CA8A0] transition-colors hover:text-[#10B981] cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#9CA8A0] uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-[#9CA8A0] transition-colors hover:text-[#10B981]"
                >
                  <Mail className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  <span className="break-all">{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#9CA8A0] transition-colors hover:text-[#10B981]"
                >
                  <Github className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#9CA8A0] transition-colors hover:text-[#10B981]"
                >
                  <Linkedin className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#26352C] pt-6 text-xs text-[#9CA8A0] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Akram Fahim. All rights reserved.</p>
          <p className="font-mono text-[#9CA8A0]/80">
            Built with React, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}

