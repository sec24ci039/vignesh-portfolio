import { Sun, Moon } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import profilePhoto from '../assets/profile.jpg';
import profileLightPhoto from '../assets/profile-light.png';
import StarBorder from './StarBorder';

export default function Navbar({ isDark, onToggleTheme }) {
  const starTheme = isDark ? 'dark' : 'light';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-5 sm:px-8 lg:px-10 pt-5 sm:pt-7">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
        {/* Minimal Personal Brand Logo */}
        <a
          href="#home"
          aria-label="Muthukumar Vignesh — Home"
          className="pointer-events-auto inline-flex items-baseline px-3.5 py-2 sm:px-4 sm:py-2 rounded-xl bg-white/85 dark:bg-black/75 backdrop-blur-md border border-black/10 dark:border-white/15 text-black dark:text-white shadow-sm transition-all duration-300 ease-out hover:scale-105 hover:border-[#7163f1]/60 hover:shadow-[0_0_20px_rgba(113,99,241,0.4)] dark:hover:shadow-[0_0_22px_rgba(113,99,241,0.55)] focus-visible:outline-2 focus-visible:outline-[#7163f1] focus-visible:outline-offset-2 motion-reduce:transition-none motion-reduce:hover:scale-100 select-none"
        >
          <span className="font-display font-bold text-lg sm:text-xl tracking-tight leading-none">
            MV
          </span>
          <span className="font-display font-bold text-lg sm:text-xl leading-none text-[#7163f1]">
            .
          </span>
        </a>

        {/* Minimal Floating Pill CTA with Theme Switcher & Circular Portrait */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5">
          <a
            href="#projects"
            className="hidden md:inline-flex px-3.5 py-2 rounded-full text-xs font-semibold bg-[#323232] text-white hover:text-[#fedc00] dark:bg-black/70 dark:text-[#bbbac0] dark:hover:text-white backdrop-blur-md border border-[#323232] dark:border-white/10 transition-colors"
          >
            Work
          </a>
          <a
            href="#skills"
            className="hidden md:inline-flex px-3.5 py-2 rounded-full text-xs font-semibold bg-[#323232] text-white hover:text-[#fedc00] dark:bg-black/70 dark:text-[#bbbac0] dark:hover:text-white backdrop-blur-md border border-[#323232] dark:border-white/10 transition-colors"
          >
            Stack
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex px-3.5 py-2 rounded-full text-xs font-semibold bg-[#323232] text-white hover:text-[#fedc00] dark:bg-black/70 dark:text-[#bbbac0] dark:hover:text-white backdrop-blur-md border border-[#323232] dark:border-white/10 transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="hidden lg:inline-flex px-3.5 py-2 rounded-full text-xs font-semibold bg-[#323232] text-white hover:text-[#fedc00] dark:bg-black/70 dark:text-[#bbbac0] dark:hover:text-white backdrop-blur-md border border-[#323232] dark:border-white/10 transition-colors"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode (#323232 & #fedc00)' : 'Switch to Dark Mode'}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-mono font-semibold bg-[#fedc00] text-[#323232] border border-[#323232]/20 hover:bg-[#323232] hover:text-[#fedc00] dark:bg-black/75 dark:text-[#fedc00] dark:border-white/15 dark:hover:bg-[#7163f1] dark:hover:text-black transition-colors cursor-pointer shadow-sm"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <StarBorder
            as="a"
            href="#contact"
            radius={9999}
            duration={4}
            stars={1}
            sparkle
            thickness={1.2}
            glow={0.7}
            theme={starTheme}
            color={isDark ? '#7163f1' : '#fedc00'}
            trailColor={isDark ? '#8481f8' : '#323232'}
            backgroundColor="transparent"
            borderColor="rgba(255,255,255,0.16)"
            className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 bg-[#323232] text-white hover:bg-[#fedc00] hover:text-[#323232] dark:bg-white dark:text-black font-semibold text-xs sm:text-sm dark:hover:bg-[#7163f1] dark:hover:text-white transition-colors shadow-lg shadow-black/25 dark:shadow-black/40"
          >
            <img
              src={profileLightPhoto}
              alt={PROFILE.name}
              className="block dark:hidden w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover object-top bg-[#e5e5e5] shrink-0"
            />
            <img
              src={profilePhoto}
              alt={PROFILE.name}
              className="hidden dark:block w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover object-top bg-black shrink-0"
            />
            <span>Let&apos;s Talk</span>
          </StarBorder>
        </div>
      </div>
    </header>
  );
}
