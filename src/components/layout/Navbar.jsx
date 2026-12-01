import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Download, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../../data/profile';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      if (!isHomePage) return;

      const scrollPosition = window.scrollY + 130;
      let current = 'home';

      for (const item of navLinks) {
        const element = document.getElementById(item.id);
        if (element && element.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    if (isHomePage) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#26352C] bg-[#090D0B]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#090D0B]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => handleNavClick('home')}
          className="group inline-flex items-center gap-2.5 text-sm font-bold tracking-wider text-[#F5F7F5]"
          aria-label="Akram Fahim Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#26352C] bg-[#111915] text-[#10B981] transition-colors group-hover:border-[#10B981]/60 group-hover:bg-[#151F19]">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-display tracking-wide">
            AKRAM <span className="text-[#10B981]">FAHIM</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => {
            const isActive = isHomePage
              ? activeSection === item.id
              : item.id === 'projects' && location.pathname.startsWith('/projects/');

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#F5F7F5]'
                    : 'text-[#9CA8A0] hover:text-[#F5F7F5]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[#10B981]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={profile.resumeUrl}
            download="Akram_Fahim_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-[#10B981]/40 bg-[#10B981]/10 px-4 py-2 text-sm font-medium text-[#34D399] transition-all hover:border-[#10B981] hover:bg-[#10B981] hover:text-[#090D0B]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#26352C] bg-[#111915] text-[#F5F7F5] transition-colors hover:border-[#10B981]/60 md:hidden cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#26352C] bg-[#090D0B] md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((item) => {
                const isActive = isHomePage && activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#151F19] text-[#10B981]'
                        : 'text-[#9CA8A0] hover:bg-[#111915] hover:text-[#F5F7F5]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />}
                  </button>
                );
              })}
              <a
                href={profile.resumeUrl}
                download="Akram_Fahim_Resume.pdf"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-[#090D0B] transition-colors hover:bg-[#34D399]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

