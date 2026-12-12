import { useState, useEffect } from 'react';
import { PROFILE } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueProp from './components/ValueProp';
import Projects from './components/Projects';
import MidCta from './components/MidCta';
import Skills from './components/Skills';
import Experience from './components/Experience';
import AboutAndFaq from './components/AboutAndFaq';
import ContactFooter from './components/ContactFooter';
import GradualBlur from './components/GradualBlur';
import ClickSpark from './components/ClickSpark';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved ? saved === 'dark' : true;
  });

  const isLinkedInRoute =
    typeof window !== 'undefined' && /^\/linkedin(\/|\.html)?$/i.test(window.location.pathname);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('portfolio-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    if (isLinkedInRoute) {
      window.location.replace(PROFILE.linkedin);
    }
  }, [isLinkedInRoute]);

  if (isLinkedInRoute) {
    return (
      <div className="min-h-screen bg-theme-canvas text-[#323232] dark:text-white flex items-center justify-center p-4">
        <div className="bg-[#323232] dark:bg-[#18181b] border border-[#fedc00] dark:border-[#7163f1] p-8 max-w-md w-full text-center space-y-4">
          <h1 className="font-display text-2xl text-white">Redirecting to LinkedIn…</h1>
          <p className="text-sm text-[#d4d4d4] dark:text-[#bbbac0]">
            Taking you to {PROFILE.name}&apos;s LinkedIn profile.
          </p>
          <a
            href={PROFILE.linkedin}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#fedc00] text-[#323232] dark:bg-[#7163f1] dark:text-black text-sm font-semibold hover:bg-white transition-colors"
          >
            Continue to LinkedIn
          </a>
        </div>
      </div>
    );
  }

  return (
    <ClickSpark
      sparkColor={isDark ? ['#8481f8', '#72e3a1', '#ffffff'] : ['#fedc00', '#323232']}
      shape="streak"
      sparkCount={10}
      sparkSize={14}
      sparkWidth={2}
      sparkRadius={32}
      duration={480}
      glow={0.45}
      ring
      className="min-h-screen bg-theme-canvas text-[#323232] dark:text-white selection:bg-[#fedc00] selection:text-[#323232] dark:selection:bg-[#7163f1] dark:selection:text-black"
    >
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
      <main>
        <Hero isDark={isDark} />
        <ValueProp isDark={isDark} />
        <Projects isDark={isDark} />
        <MidCta isDark={isDark} />
        <Skills isDark={isDark} />
        <Experience isDark={isDark} />
        <AboutAndFaq isDark={isDark} />
      </main>
      <ContactFooter isDark={isDark} />
      <GradualBlur
        target="page"
        position="top"
        height="4.5rem"
        strength={1.5}
        layers={8}
        curve="bezier"
        exponential
        tint={isDark ? 'rgba(0, 0, 0, 0.55)' : 'rgba(229, 229, 229, 0.55)'}
        autoHide
        zIndex={40}
      />
      <GradualBlur
        target="page"
        position="bottom"
        height="5rem"
        strength={1.8}
        layers={8}
        curve="bezier"
        exponential
        tint={isDark ? 'rgba(0, 0, 0, 0.6)' : 'rgba(229, 229, 229, 0.6)'}
        autoHide
        zIndex={30}
      />
    </ClickSpark>
  );
}
