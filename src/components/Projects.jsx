import { useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, X, Cpu, Brain } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import StarBorder from './StarBorder';

const FILTERS = ['All', 'IoT & Hardware', 'AI & Vision'];

function ProjectThumbnail({ project, onInspect, isDark }) {
  const isIoT = project.category === 'IoT & Hardware';
  const Icon = isIoT ? Cpu : Brain;

  return (
    <StarBorder
      as="div"
      radius={16}
      stars={1}
      duration={5.5}
      hover="brighten"
      thickness={1}
      glow={0.55}
      theme="dark"
      color={isDark ? '#8481f8' : '#fedc00'}
      trailColor={isDark ? '#7163f1' : '#fedc00'}
      backgroundColor="transparent"
      borderColor="rgba(255,255,255,0.14)"
      className={`relative aspect-[16/11] w-full bg-gradient-to-br ${project.palette} p-5 flex flex-col items-stretch justify-between overflow-hidden shadow-lg`}
    >
      {/* Top 2-panel schematic preview */}
      <div className="grid grid-cols-2 gap-2.5 flex-1 mb-3">
        <div className="bg-black/45 border border-white/15 rounded-xl p-3 flex flex-col justify-between backdrop-blur-sm">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#9c9aa6]">
            {project.year} • NODE
          </span>
          <div className="flex items-center gap-2">
            <Icon className="w-5 h-5 text-[#fedc00] dark:text-[#8481f8]" />
            <span className="text-xs font-mono text-white truncate">
              {project.tech[0]}
            </span>
          </div>
        </div>

        <div className="bg-white/10 border border-white/15 rounded-xl p-3 flex flex-col justify-between backdrop-blur-sm">
          <span className="text-[10px] font-mono uppercase tracking-wider text-white/60">
            PIPELINE
          </span>
          <div className="space-y-1">
            {project.architecture.slice(0, 2).map((step, i) => (
              <p key={i} className="text-[10px] font-mono text-white/90 truncate">
                0{i + 1}. {step.split('→')[0].trim()}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom feature banner */}
      <div className="bg-black/60 border border-white/15 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 backdrop-blur-md">
        <span className="font-display text-sm sm:text-base text-white truncate">
          {project.shortTitle}
        </span>

        {/* Signature circular arrow button */}
        <button
          type="button"
          onClick={() => onInspect(project)}
          aria-label={`View architecture for ${project.shortTitle}`}
          className="w-10 h-10 rounded-full bg-[#fedc00] text-[#323232] dark:bg-black dark:text-white border border-[#fedc00] dark:border-white/20 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-[#323232] dark:group-hover:bg-[#7163f1] dark:group-hover:border-[#7163f1] dark:group-hover:text-white transition-colors cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </StarBorder>
  );
}

export default function Projects({ isDark = true }) {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleProjects = PROJECTS.filter((p) => {
    if (filter === 'All') return true;
    return p.category === filter;
  });

  return (
    <section id="projects" className="px-3 sm:px-6 lg:px-8 py-6 max-w-[1440px] mx-auto">
      {/* Dark Gray (#323232) Showcase in Light Mode / Cool Slate (#d1d3dd) in Dark Mode */}
      <div className="bg-[#323232] text-white dark:bg-[#d1d3dd] dark:text-black rounded-[28px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
          <h2 className="font-display font-light text-[42px] sm:text-[58px] lg:text-[68px] leading-[1.0] tracking-[-0.02em] text-white dark:text-black">
            Selected work
          </h2>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <StarBorder
                key={item}
                as="button"
                type="button"
                onClick={() => setFilter(item)}
                radius={9999}
                duration={4}
                thickness={1}
                theme={isDark ? 'light' : 'dark'}
                color={isDark ? '#323232' : '#fedc00'}
                backgroundColor="transparent"
                borderColor="rgba(255,255,255,0.14)"
                className={`px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  filter === item
                    ? 'bg-[#fedc00] text-[#323232] dark:bg-black dark:text-white'
                    : 'bg-white/10 text-white hover:bg-white/20 dark:bg-black/10 dark:text-black dark:hover:bg-black/20'
                }`}
              >
                {item}
              </StarBorder>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {visibleProjects.map((project) => (
            <article key={project.id} className="group flex flex-col justify-between">
              <div>
                <ProjectThumbnail
                  project={project}
                  onInspect={setSelectedProject}
                  isDark={isDark}
                />

                {/* Micro uppercase stack tags */}
                <p className="mt-4 text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#b8b8b8] dark:text-[#5e5d69]">
                  {project.tags}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="mt-2 text-left cursor-pointer"
                >
                  <h3 className="font-display text-xl sm:text-2xl leading-[1.2] tracking-[-0.015em] text-white group-hover:text-[#fedc00] dark:text-black dark:group-hover:text-[#6f63e9] transition-colors">
                    {project.title}
                  </h3>
                </button>
              </div>

              {/* 2-Column Impact Footer */}
              <div className="mt-6 pt-4 border-t border-white/15 dark:border-black/10 grid grid-cols-2 gap-4">
                {project.stats.map((stat, sIdx) => (
                  <div key={sIdx}>
                    <p className="font-display text-2xl sm:text-3xl font-normal text-[#fedc00] dark:text-[#4d3dd9] leading-none">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-xs text-[#cfcfcf] dark:text-[#4a4954] leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* System Flow & Code Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#323232] border border-[#fedc00] dark:bg-[#18181b] dark:border-[#7163f1] gloss-dark rounded-3xl text-white max-w-xl w-full p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#fedc00] dark:text-[#8481f8]">
                  {selectedProject.category} • {selectedProject.year}
                </span>
                <h3 id="project-modal-title" className="font-display text-2xl text-white mt-1">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-2 text-[#c7c7c7] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#e0e0e0] dark:text-[#bbbac0] leading-relaxed mb-5">
              {selectedProject.summary}
            </p>

            <ul className="space-y-2 text-sm text-white mb-6">
              {selectedProject.bullets.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#fedc00] dark:text-[#7163f1] font-bold">→</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mb-6">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#bdbdbd] dark:text-[#85838e] mb-2.5">
                System Flow
              </p>
              <div className="space-y-2">
                {selectedProject.architecture.map((step, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#242424] dark:bg-black/85 border border-white/10 text-xs sm:text-sm"
                  >
                    <span className="font-mono text-[#fedc00] dark:text-[#7163f1] font-bold">
                      0{i + 1}
                    </span>
                    <span className="text-white">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg bg-[#242424] text-[#fedc00] dark:bg-[#241b4b] dark:text-[#8481f8] gloss-chip text-xs font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#fedc00] text-[#323232] dark:bg-[#7163f1] dark:text-black font-semibold text-xs hover:bg-white transition-colors"
              >
                <span>Open on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
