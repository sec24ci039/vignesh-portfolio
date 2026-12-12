import { PROFILE } from '../data/portfolioData';
import profilePhoto from '../assets/profile.jpg';
import profileLightPhoto from '../assets/profile-light.png';
import StarBorder from './StarBorder';

export default function MidCta({ isDark = true }) {
  return (
    <section className="px-5 sm:px-8 lg:px-10 py-14 sm:py-20 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 flex items-center py-4">
          <h2 className="font-display font-light uppercase text-[38px] sm:text-[52px] xl:text-[62px] leading-[1.02] tracking-[-0.02em] text-[#323232] dark:text-white">
            LOOKING FOR A
            <br />
            <span className="inline-block mt-1 px-3 rounded-2xl bg-[#fedc00] text-[#323232] dark:bg-transparent dark:px-0 dark:text-[#7163f1]">
              DEDICATED ENGINEER?
            </span>
          </h2>
        </div>

        <StarBorder
          as="div"
          radius={24}
          stars={2}
          sparkle
          duration={5.5}
          thickness={1.2}
          theme={isDark ? 'dark' : 'light'}
          color={isDark ? '#ffffff' : '#323232'}
          trailColor={isDark ? '#8481f8' : '#323232'}
          backgroundColor="transparent"
          borderColor="rgba(255,255,255,0.3)"
          className="lg:col-span-6 bg-[#fedc00] dark:bg-[#7163f1] gloss-accent p-7 sm:p-10 flex flex-col items-stretch justify-between min-h-[220px]"
        >
          <p className="text-lg sm:text-xl font-semibold text-[#323232] dark:text-white leading-snug max-w-md">
            Open to software development internships, IoT hardware prototyping, and AI research collaborations.
          </p>

          <div className="pt-8">
            <StarBorder
              as="a"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              radius={9999}
              duration={4}
              thickness={1}
              theme={isDark ? 'dark' : 'light'}
              color={isDark ? '#8481f8' : '#fedc00'}
              backgroundColor="transparent"
              borderColor="rgba(255,255,255,0.2)"
              className="inline-flex items-center gap-3 pl-2 pr-5 py-2 bg-[#323232] text-white hover:bg-black hover:text-[#fedc00] dark:bg-white dark:text-black font-semibold text-sm dark:hover:bg-black dark:hover:text-white transition-colors"
            >
              <img
                src={profileLightPhoto}
                alt={PROFILE.name}
                className="block dark:hidden w-8 h-8 rounded-full object-cover object-top bg-[#e5e5e5] shrink-0"
              />
              <img
                src={profilePhoto}
                alt={PROFILE.name}
                className="hidden dark:block w-8 h-8 rounded-full object-cover object-top bg-black shrink-0"
              />
              <span>Connect on LinkedIn with {PROFILE.name}</span>
            </StarBorder>
          </div>
        </StarBorder>
      </div>
    </section>
  );
}
