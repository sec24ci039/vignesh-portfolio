import { ArrowRight, Download, Eye } from 'lucide-react';
import { PROFILE, OUTCOME_TAGS } from '../data/portfolioData';
import StarBorder from './StarBorder';

export default function ValueProp({ isDark = true }) {
  return (
    <section className="px-5 sm:px-8 lg:px-10 py-14 sm:py-20 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Statement */}
        <div className="lg:col-span-6 flex flex-col justify-between py-4">
          <h2 className="font-display font-light text-[42px] sm:text-[58px] xl:text-[66px] leading-[1.02] tracking-[-0.02em] text-[#323232] dark:text-white">
            From hardware
            <br />
            to intelligent
            <br />
            <span className="inline-block mt-1 px-3 rounded-2xl bg-[#fedc00] text-[#323232] dark:bg-transparent dark:px-0 dark:text-[#7163f1]">
              software
            </span>
          </h2>

          <p className="mt-10 text-lg sm:text-xl leading-snug max-w-md font-semibold">
            <span className="text-[#323232] dark:text-white">
              Bridging embedded sensors, ESP32/Arduino firmware, and AI models.{' '}
            </span>
            <span className="text-[#666666] dark:text-[#85838e]">
              Built at Sri Sai Ram Engineering College for real-world impact.
            </span>
          </p>
        </div>

        {/* Right Solid Vivid Yellow (#fedc00) in Light / Electric Violet (#7163f1) in Dark */}
        <StarBorder
          as="div"
          radius={24}
          stars={2}
          sparkle
          duration={6}
          thickness={1.2}
          glow={0.6}
          theme={isDark ? 'dark' : 'light'}
          color={isDark ? '#ffffff' : '#323232'}
          trailColor={isDark ? '#8481f8' : '#323232'}
          backgroundColor="transparent"
          borderColor="rgba(255,255,255,0.3)"
          className="lg:col-span-6 bg-[#fedc00] dark:bg-[#7163f1] gloss-accent p-7 sm:p-10 flex flex-col items-stretch justify-between min-h-[340px]"
        >
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {OUTCOME_TAGS.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2.5 rounded-xl bg-[#323232] text-[#fedc00] dark:bg-black/90 dark:text-[#8481f8] gloss-chip border border-white/15 font-display text-base sm:text-xl font-normal tracking-tight"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-10 flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="inline-flex items-center gap-2.5">
              <StarBorder
                as="a"
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                radius={9999}
                duration={4}
                thickness={1}
                theme={isDark ? 'dark' : 'light'}
                color={isDark ? '#8481f8' : '#fedc00'}
                backgroundColor="transparent"
                borderColor="rgba(255,255,255,0.2)"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#323232] text-white hover:bg-black hover:text-[#fedc00] dark:bg-white dark:text-black font-semibold text-sm dark:hover:bg-black dark:hover:text-white transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span>View Resume PDF</span>
              </StarBorder>

              <StarBorder
                as="a"
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                aria-label="Download Resume PDF"
                title="Download Resume PDF"
                radius={9999}
                duration={4}
                thickness={1}
                theme={isDark ? 'dark' : 'light'}
                color={isDark ? '#8481f8' : '#fedc00'}
                backgroundColor="transparent"
                borderColor="rgba(255,255,255,0.2)"
                className="inline-flex items-center justify-center p-3.5 bg-[#323232] text-white hover:bg-black hover:text-[#fedc00] dark:bg-white dark:text-black dark:hover:bg-black dark:hover:text-white transition-colors"
              >
                <Download className="w-4 h-4" />
              </StarBorder>
            </div>

            <StarBorder
              as="a"
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              radius={9999}
              duration={4.5}
              thickness={1}
              theme={isDark ? 'dark' : 'light'}
              color={isDark ? '#ffffff' : '#323232'}
              backgroundColor="transparent"
              borderColor="rgba(0,0,0,0.2)"
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#323232]/12 text-[#323232] hover:bg-[#323232] hover:text-[#fedc00] dark:bg-black/15 dark:text-black font-semibold text-sm dark:hover:bg-black dark:hover:text-white transition-colors"
            >
              <span>GitHub (@sec24ci039)</span>
              <ArrowRight className="w-4 h-4" />
            </StarBorder>
          </div>
        </StarBorder>
      </div>
    </section>
  );
}
