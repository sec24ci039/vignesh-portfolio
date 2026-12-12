import { useState, useEffect } from 'react';
import { CornerDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE, HERO_ROTATING_WORDS, HERO_CREDENTIALS } from '../data/portfolioData';
import profilePhoto from '../assets/profile.jpg';
import profileLightPhoto from '../assets/profile-light.png';
import StarBorder from './StarBorder';

export default function Hero({ isDark = true }) {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_ROTATING_WORDS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen pt-28 pb-12 lg:pt-28 lg:pb-14 px-5 sm:px-8 lg:px-10 max-w-[1440px] mx-auto flex items-center"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Prominent Chest-Level Portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <div className="w-full max-w-[440px] bg-transparent dark:bg-[#09090b] dark:gloss-dark border-0 dark:border dark:border-white/15 rounded-3xl overflow-hidden">
            <div className="aspect-[5/4] w-full overflow-hidden bg-transparent dark:bg-black">
              <img
                src={profileLightPhoto}
                alt={PROFILE.name}
                className="block dark:hidden w-full h-full object-cover object-top"
              />
              <img
                src={profilePhoto}
                alt={PROFILE.name}
                className="hidden dark:block w-full h-full object-cover object-top"
              />
            </div>
            <StarBorder
              as="div"
              radius={24}
              stars={2}
              sparkle
              duration={5}
              thickness={1.2}
              glow={0.65}
              theme={isDark ? 'dark' : 'light'}
              color={isDark ? '#8481f8' : '#fedc00'}
              trailColor={isDark ? '#7163f1' : '#323232'}
              backgroundColor="transparent"
              borderColor={isDark ? 'rgba(255,255,255,0.14)' : 'rgba(50,50,50,0.4)'}
              className="block w-full p-5 sm:p-6 bg-[#323232] dark:bg-transparent gloss-dark dark:shadow-none dark:border-0 dark:border-t dark:border-white/15"
            >
              <div className="flex items-end justify-between gap-3 w-full">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-[#fedc00] dark:text-[#72e3a1]">
                    B.E. CSE (IoT) • {PROFILE.yearStanding} • CGPA {PROFILE.cgpa}
                  </p>
                  <p className="font-display text-xl sm:text-2xl text-white mt-1">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-[#c7c7c7] dark:text-[#85838e] mt-0.5">
                    {PROFILE.institution}
                  </p>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-[#fedc00] dark:bg-[#7163f1] shrink-0 mb-1.5" />
              </div>
            </StarBorder>
          </div>
        </div>

        {/* Right Column: Shifted Words, Credentials & Links */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-10 lg:space-y-12">
          <div className="space-y-4">
            <p className="inline-block font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] px-3.5 py-1.5 rounded-full bg-[#323232] text-[#fedc00] dark:bg-transparent dark:px-0 dark:py-0 dark:text-[#8481f8]">
              {PROFILE.name} • {PROFILE.role}
            </p>
            <h1 className="font-display uppercase font-light text-[42px] sm:text-[60px] xl:text-[76px] leading-[0.95] tracking-[-0.03em] text-[#323232] dark:text-white">
              <span className="block">SYSTEMS FOR</span>
              <span className="block">IDEAS READY TO</span>
              <span className="inline-block mt-1 px-3.5 py-0.5 rounded-2xl bg-[#fedc00] text-[#323232] dark:bg-transparent dark:px-0 dark:py-0 dark:text-[#7163f1] transition-colors duration-300">
                {HERO_ROTATING_WORDS[wordIndex]}
              </span>
            </h1>
          </div>

          <div className="space-y-8">
            {/* 2-Column Credential Strip */}
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#5a5a5a] dark:text-[#85838e] mb-4">
                Academic &amp; Engineering Standing
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg">
                {HERO_CREDENTIALS.map((item) => (
                  <div key={item.title} className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-2xl font-normal text-[#323232] dark:text-white">
                        {item.value}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider ${item.badgeTone}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#323232] dark:text-white">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#5a5a5a] dark:text-[#85838e]">{item.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Jump Links */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm sm:text-base font-semibold">
              <a
                href="#projects"
                className="text-[#323232] dark:text-white underline underline-offset-4 decoration-[#323232]/40 dark:decoration-white/40 hover:decoration-[#fedc00] dark:hover:decoration-[#7163f1] hover:text-black dark:hover:text-[#8481f8] transition-colors"
              >
                View Projects
              </a>
              <span className="text-[#5a5a5a] dark:text-[#85838e] font-normal">or</span>
              <a
                href="#skills"
                className="inline-flex items-center gap-1.5 text-[#323232] dark:text-white underline underline-offset-4 decoration-[#323232]/40 dark:decoration-white/40 hover:decoration-[#fedc00] dark:hover:decoration-[#7163f1] hover:text-black dark:hover:text-[#8481f8] transition-colors"
              >
                <span>Explore Stack</span>
                <CornerDownRight className="w-4 h-4 text-[#323232] bg-[#fedc00] rounded-xs p-0.5 dark:bg-transparent dark:p-0 dark:text-[#7163f1]" />
              </a>
              <span className="text-[#5a5a5a] dark:text-[#85838e] font-normal">•</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#323232] dark:text-white underline underline-offset-4 decoration-[#323232]/40 dark:decoration-white/40 hover:decoration-[#fedc00] dark:hover:decoration-[#7163f1] hover:text-black dark:hover:text-[#8481f8] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4 text-[#323232] bg-[#fedc00] rounded-xs p-0.5 dark:bg-transparent dark:p-0 dark:text-[#7163f1]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
