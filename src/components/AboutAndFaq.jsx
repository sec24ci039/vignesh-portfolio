import { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { PROFILE, CERTIFICATIONS_AND_PROFILES } from '../data/portfolioData';
import StarBorder from './StarBorder';

export default function AboutAndFaq({ isDark = true }) {
  const [openId, setOpenId] = useState(CERTIFICATIONS_AND_PROFILES[0].id);

  return (
    <section
      id="credentials"
      className="px-5 sm:px-8 lg:px-10 py-14 sm:py-20 max-w-[1440px] mx-auto"
    >
      {/* Certifications & Profiles Accordion */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-3">
          <h2 className="font-display font-light text-[36px] sm:text-[44px] leading-[1.05] text-[#323232] dark:text-white">
            Certifications &amp; profiles.
          </h2>
          <p className="text-sm text-[#5a5a5a] dark:text-[#85838e]">
            Want to inspect repositories directly?{' '}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#323232] dark:text-white underline underline-offset-4 decoration-[#fedc00] dark:decoration-white/40 hover:bg-[#fedc00] dark:hover:bg-transparent dark:hover:text-[#8481f8]"
            >
              Visit GitHub.
            </a>
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-[#323232]/15 dark:divide-white/10 border-t border-b border-[#323232]/15 dark:border-white/10">
          {CERTIFICATIONS_AND_PROFILES.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-display text-lg sm:text-xl text-[#323232] group-hover:text-black dark:text-white dark:group-hover:text-[#8481f8] transition-colors">
                    {item.question}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#fedc00] text-[#323232] dark:bg-transparent dark:text-[#7163f1] flex items-center justify-center shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-3 pr-8 space-y-2 text-sm text-[#4a4a4a] dark:text-[#bbbac0]">
                    <p>{item.answer}</p>
                    <StarBorder
                      as="a"
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      radius={10}
                      duration={4}
                      thickness={1}
                      theme="dark"
                      color={isDark ? '#8481f8' : '#fedc00'}
                      backgroundColor="transparent"
                      borderColor="rgba(255,255,255,0.14)"
                      className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-3 py-1.5 bg-[#323232] text-[#fedc00] dark:bg-[#241b4b] dark:text-[#8481f8] hover:text-white"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </StarBorder>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
