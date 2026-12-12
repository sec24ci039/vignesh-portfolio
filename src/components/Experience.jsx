import {
  PROFILE,
  EXPERIENCES,
  ACHIEVEMENTS,
  COURSEWORK,
  CODING_PROFILES,
} from '../data/portfolioData';
import StarBorder from './StarBorder';

export default function Experience({ isDark = true }) {
  return (
    <section
      id="experience"
      className="px-5 sm:px-8 lg:px-10 py-14 sm:py-20 max-w-[1440px] mx-auto space-y-20"
    >
      {/* 1/3 + 2/3 Asymmetric Experience & Coding Profiles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-4">
          <h2 className="font-display font-light text-[36px] sm:text-[46px] leading-[1.05] text-[#323232] dark:text-white">
            Experience &amp; Leadership
          </h2>
          <p className="text-sm sm:text-base font-semibold leading-relaxed">
            <span className="text-[#5a5a5a] dark:text-[#85838e]">
              Since 2024 actively contributing to{' '}
            </span>
            <span className="text-[#323232] dark:text-white">
              national hackathons, IEEE project proposals, and campus IoT mentorship.
            </span>
          </p>
        </div>

        <div className="lg:col-span-8 space-y-10">
          {/* / Roles & Contributions */}
          <div>
            <p className="text-base font-semibold text-[#323232] dark:text-white mb-5">
              <span className="inline-block px-1.5 bg-[#fedc00] text-[#323232] dark:bg-transparent dark:px-0 dark:text-[#7163f1] mr-1.5">
                /
              </span>
              Roles &amp; Contributions
            </p>

            <div className="divide-y divide-[#323232]/15 dark:divide-white/10 border-t border-b border-[#323232]/15 dark:border-white/10">
              {EXPERIENCES.map((exp) => (
                <div key={exp.role} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-5">
                    <p className="text-[11px] font-mono uppercase tracking-wider inline-block px-2.5 py-0.5 rounded-md bg-[#323232] text-[#fedc00] dark:bg-[#241b4b] dark:text-[#8481f8]">
                      {exp.category} • {exp.period}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl text-[#323232] dark:text-white mt-1.5">
                      {exp.role}
                    </h3>
                    <p className="text-xs text-[#5a5a5a] dark:text-[#85838e] mt-0.5">
                      {exp.organization}
                    </p>
                  </div>

                  <ul className="md:col-span-7 space-y-1.5 text-xs sm:text-sm text-[#323232] dark:text-[#bbbac0]">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#323232] bg-[#fedc00] px-1 rounded-xs dark:bg-transparent dark:px-0 dark:text-[#7163f1] font-bold">
                          →
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* / Coding Profiles Inline Strip */}
          <div>
            <p className="text-base font-semibold text-[#323232] dark:text-white mb-4">
              <span className="inline-block px-1.5 bg-[#fedc00] text-[#323232] dark:bg-transparent dark:px-0 dark:text-[#7163f1] mr-1.5">
                /
              </span>
              Coding Profiles
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm sm:text-base font-medium text-[#5a5a5a] dark:text-[#bbbac0]">
              {CODING_PROFILES.map((p) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:bg-[#fedc00] hover:text-[#323232] dark:hover:bg-transparent dark:hover:text-[#8481f8] px-1 -mx-1 transition-colors inline-flex items-baseline gap-1.5"
                >
                  <span className="text-[#323232] dark:text-white font-semibold">{p.name}</span>
                  <span className="text-xs font-mono text-[#5a5a5a] dark:text-[#85838e]">
                    ({p.handle})
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Two-Tone Highlights (Achievements) */}
      <div>
        <h2 className="font-display font-light text-[34px] sm:text-[44px] text-[#323232] dark:text-white mb-10">
          Key milestones
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ACHIEVEMENTS.map((item) => (
            <div key={item.name} className="flex flex-col justify-between">
              <p className="text-lg sm:text-xl font-semibold leading-snug">
                <span className="bg-[#fedc00] text-[#323232] px-1.5 py-0.5 rounded-md dark:bg-transparent dark:px-0 dark:py-0 dark:text-white">
                  {item.highlight}{' '}
                </span>
                <span className="text-[#5a5a5a] dark:text-[#85838e]">{item.rest}</span>
              </p>

              <div className="mt-6 pt-4 border-t border-[#323232]/15 dark:border-white/10">
                <p className="text-sm font-semibold text-[#323232] dark:text-white">{item.name}</p>
                <p className="text-xs text-[#5a5a5a] dark:text-[#85838e] mt-0.5">{item.meta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education & Coursework Strip */}
      <StarBorder
        id="education"
        as="div"
        radius={24}
        stars={2}
        duration={6}
        thickness={1.2}
        theme="dark"
        color={isDark ? '#72e3a1' : '#fedc00'}
        trailColor={isDark ? '#7163f1' : '#fedc00'}
        backgroundColor="transparent"
        borderColor="rgba(255,255,255,0.14)"
        className="block w-full bg-[#323232] dark:bg-[#18181b] gloss-dark p-7 sm:p-10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#fedc00] dark:text-[#72e3a1]">
              {PROFILE.graduationPeriod} • {PROFILE.yearStanding}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-white mt-1">
              {PROFILE.degree}
            </h2>
            <p className="text-sm text-[#c7c7c7] dark:text-[#85838e] mt-1">
              {PROFILE.institution} — Chennai, Tamil Nadu
            </p>
          </div>

          <div className="px-4 py-2 rounded-xl bg-[#fedc00] text-[#323232] dark:bg-[#241b4b] dark:text-[#8481f8] gloss-chip font-mono text-sm font-semibold self-start">
            CGPA: {PROFILE.cgpa} / 10
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {COURSEWORK.map((course) => (
            <div
              key={course}
              className="px-3.5 py-2.5 rounded-xl bg-[#242424] dark:bg-black/85 gloss-chip border border-white/10 text-xs font-medium text-[#e0e0e0] dark:text-[#bbbac0]"
            >
              <span className="text-[#fedc00] dark:text-[#7163f1] mr-2">→</span>
              {course}
            </div>
          ))}
        </div>
      </StarBorder>
    </section>
  );
}
