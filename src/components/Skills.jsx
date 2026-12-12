import {
  ArrowRight,
  Cpu,
  Code2,
  Eye,
  Database,
  Globe,
  Brain,
  Terminal,
  GitBranch,
  Layers,
  Radio,
} from 'lucide-react';
import {
  PROFILE,
  ENGINEERING_PILLARS,
  FEATURED_PILLAR,
  PROCESS_STEPS,
  SKILL_TAGS,
} from '../data/portfolioData';
import StarBorder from './StarBorder';
import LogoLoop from './LogoLoop';

const TECH_LOGOS = [
  { node: <Code2 className="w-[1em] h-[1em]" />, title: 'Python', hoverColor: '#7163f1' },
  { node: <Cpu className="w-[1em] h-[1em]" />, title: 'Arduino', hoverColor: '#00979d' },
  { node: <Radio className="w-[1em] h-[1em]" />, title: 'ESP32 IoT', hoverColor: '#72e3a1' },
  { node: <Eye className="w-[1em] h-[1em]" />, title: 'OpenCV', hoverColor: '#8481f8' },
  { node: <Brain className="w-[1em] h-[1em]" />, title: 'Machine Learning', hoverColor: '#a855f7' },
  { node: <Layers className="w-[1em] h-[1em]" />, title: 'Tailwind CSS', hoverColor: '#38bdf8' },
  { node: <Globe className="w-[1em] h-[1em]" />, title: 'JavaScript', hoverColor: '#fedc00' },
  { node: <Database className="w-[1em] h-[1em]" />, title: 'MySQL', hoverColor: '#4479a1' },
  { node: <Terminal className="w-[1em] h-[1em]" />, title: 'Linux', hoverColor: '#f59e0b' },
  {
    node: <GitBranch className="w-[1em] h-[1em]" />,
    title: 'GitHub',
    href: PROFILE.github,
    hoverColor: '#7163f1',
  },
];

export default function Skills({ isDark = true }) {
  return (
    <section id="skills" className="px-5 sm:px-8 lg:px-10 py-14 sm:py-20 max-w-[1440px] mx-auto">
      {/* Header with Two-Tone Copy */}
      <div className="mb-12 max-w-2xl">
        <h2 className="font-display font-light text-[40px] sm:text-[56px] xl:text-[64px] leading-[1.02] tracking-[-0.02em] text-[#323232] dark:text-white mb-5">
          How I build &amp; ship
        </h2>
        <p className="text-lg sm:text-xl font-semibold leading-snug">
          <span className="text-[#323232] dark:text-white">
            Combining embedded sensor engineering{' '}
          </span>
          <span className="text-[#666666] dark:text-[#85838e]">
            with clean Python, Java, C, web development, and OpenCV AI workflows.
          </span>
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch mb-16">
        {/* Left Column: 2 Stacked Dark Gray (#323232 light / #18181b dark) Cards */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          {ENGINEERING_PILLARS.map((card) => (
            <StarBorder
              key={card.title}
              as="div"
              radius={24}
              stars={1}
              duration={5.5}
              thickness={1.2}
              theme="dark"
              color={isDark ? '#8481f8' : '#fedc00'}
              trailColor={isDark ? '#7163f1' : '#fedc00'}
              backgroundColor="transparent"
              borderColor="rgba(255,255,255,0.14)"
              className="bg-[#323232] dark:bg-[#18181b] gloss-dark p-7 sm:p-9 flex flex-col items-stretch justify-between flex-1"
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-lg bg-[#fedc00] text-[#323232] dark:bg-[#241b4b] dark:text-[#8481f8] gloss-chip text-[11px] font-mono font-semibold uppercase tracking-wider mb-5">
                  {card.audience}
                </span>
                <h3 className="font-display text-2xl sm:text-[30px] text-white font-normal mb-6">
                  {card.title}
                </h3>
              </div>

              <ul className="space-y-2.5 text-sm sm:text-base text-white/90 font-medium">
                {card.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#fedc00] dark:text-[#7163f1] shrink-0">→</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </StarBorder>
          ))}
        </div>

        {/* Right Column: Featured Card + Mega Pill CTA */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <StarBorder
            as="div"
            radius={24}
            stars={2}
            sparkle
            duration={4.8}
            thickness={1.5}
            glow={0.7}
            theme="dark"
            color={isDark ? '#72e3a1' : '#fedc00'}
            trailColor={isDark ? '#7163f1' : '#fedc00'}
            backgroundColor="transparent"
            borderColor={isDark ? 'rgba(113,99,241,0.55)' : 'rgba(254,220,0,0.85)'}
            className="bg-[#323232] dark:bg-black/90 gloss-featured p-7 sm:p-9 flex-1 flex flex-col items-stretch justify-between relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-[#fedc00] text-[#323232] dark:bg-[#72e3a1] dark:text-black gloss-chip text-[11px] font-mono font-bold uppercase tracking-wider">
                  {FEATURED_PILLAR.tag}
                </span>
                <span className="px-3 py-1 rounded-lg bg-[#242424] text-[#e0e0e0] dark:bg-[#18181b] dark:text-[#bbbac0] border border-white/10 text-[11px] font-mono uppercase tracking-wider">
                  {FEATURED_PILLAR.period}
                </span>
              </div>

              {/* Rotating Circular Stamp */}
              <div className="w-16 h-16 shrink-0 hidden sm:flex items-center justify-center relative">
                <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
                  <defs>
                    <path
                      id="stamp-circle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    className="fill-[#fedc00] dark:fill-[#72e3a1]"
                    fontSize="10.5"
                    fontWeight="700"
                    letterSpacing="2.4"
                  >
                    <textPath href="#stamp-circle">IOT • AI • CODE • BUILD •</textPath>
                  </text>
                </svg>
                <span className="absolute w-2 h-2 rounded-full bg-[#fedc00] dark:bg-[#7163f1]" />
              </div>
            </div>

            <div>
              <h3 className="font-display text-2xl sm:text-[32px] text-[#fedc00] dark:text-[#8481f8] font-normal mb-6">
                {FEATURED_PILLAR.title}
              </h3>

              <ul className="space-y-3 text-sm sm:text-base text-white/95 dark:text-[#8481f8] font-medium">
                {FEATURED_PILLAR.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#fedc00] dark:text-[#8481f8] shrink-0">→</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </StarBorder>

          {/* Oversized Vivid Yellow (#fedc00) / Electric Violet (#7163f1) Mega Pill CTA */}
          <StarBorder
            as="a"
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            radius={9999}
            stars={2}
            sparkle
            duration={4.2}
            thickness={1.2}
            theme={isDark ? 'dark' : 'light'}
            color={isDark ? '#ffffff' : '#323232'}
            trailColor={isDark ? '#8481f8' : '#323232'}
            backgroundColor="transparent"
            borderColor="rgba(255,255,255,0.28)"
            className="w-full bg-[#fedc00] hover:bg-[#323232] text-[#323232] hover:text-[#fedc00] dark:bg-[#7163f1] dark:hover:bg-[#8481f8] dark:text-black gloss-accent transition-colors pl-8 pr-3 py-3 flex items-center justify-between gap-4 group"
          >
            <span className="font-display text-xl sm:text-2xl font-normal">
              Explore GitHub Repositories
            </span>
            <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#323232] text-[#fedc00] group-hover:bg-[#fedc00] group-hover:text-[#323232] dark:bg-black dark:text-white dark:group-hover:bg-black dark:group-hover:text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-all">
              <ArrowRight className="w-5 h-5" />
            </span>
          </StarBorder>
        </div>
      </div>

      {/* 01-04 Engineering Process + Technical Stack Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-[#323232]/15 dark:border-white/10">
        <div className="lg:col-span-6 space-y-6">
          {PROCESS_STEPS.map((step) => (
            <div key={step.num} className="flex items-start gap-6">
              <span className="font-display text-2xl sm:text-3xl px-2.5 py-0.5 rounded-xl bg-[#fedc00] text-[#323232] dark:bg-transparent dark:px-0 dark:py-0 dark:text-[#7163f1] shrink-0">
                {step.num}
              </span>
              <div>
                <h3 className="font-display text-lg sm:text-xl text-[#323232] dark:text-white font-normal">
                  {step.title}
                </h3>
                <p className="text-sm text-[#5a5a5a] dark:text-[#85838e] mt-1">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <StarBorder
          as="div"
          radius={24}
          stars={1}
          duration={6}
          thickness={1.2}
          theme="dark"
          color={isDark ? '#8481f8' : '#fedc00'}
          trailColor={isDark ? '#7163f1' : '#fedc00'}
          backgroundColor="transparent"
          borderColor="rgba(255,255,255,0.14)"
          className="lg:col-span-6 flex flex-col items-stretch justify-between bg-[#323232] dark:bg-[#18181b] gloss-dark p-7 sm:p-8"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#fedc00] dark:text-[#8481f8] mb-4">
              / Core Stack &amp; Tooling
            </p>
            <div className="flex flex-wrap gap-2">
              {SKILL_TAGS.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-2 rounded-xl bg-[#242424] dark:bg-black/85 gloss-chip text-white text-xs sm:text-sm font-medium border border-white/15 hover:border-[#fedc00] dark:hover:border-[#7163f1] transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs text-[#c7c7c7] dark:text-[#85838e] mt-6 pt-4 border-t border-white/10">
            Covering Languages, Web Development, Databases, IoT Hardware, AI/ML &amp; Linux Tooling.
          </p>
        </StarBorder>
      </div>

      {/* Interactive Tech Logo Loop Marquee */}
      <div className="mt-14 pt-10 border-t border-[#323232]/15 dark:border-white/10">
        <div className="flex items-center justify-between gap-4 mb-5">
          <p className="text-xs font-mono uppercase tracking-widest text-[#5a5a5a] dark:text-[#85838e]">
            / Technologies &amp; Hardware Ecosystem
          </p>
          <span className="text-[11px] font-mono text-[#5a5a5a] dark:text-[#85838e] hidden sm:inline">
            Drag or hover to pause
          </span>
        </div>

        <div className="bg-[#323232] dark:bg-[#111115] gloss-dark border border-[#323232] dark:border-white/10 rounded-3xl py-5 px-2 text-white">
          <LogoLoop
            logos={TECH_LOGOS}
            speed={90}
            direction="left"
            logoHeight={26}
            gap={44}
            hoverSpeed={0}
            scaleOnHover
            labels="inline"
            fadeOut
            fadeOutWidth={0.1}
            draggable
            ariaLabel="Core technologies and hardware stack"
          />
        </div>
      </div>
    </section>
  );
}
