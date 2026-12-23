import { ArrowUpRight, BookOpen, Microscope } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { research } from '../data';

export default function ResearchHub() {
  return (
    <section id="research" className="px-5 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Research hub"
          title="Applied research, with limitations in view"
          sub={research.intro}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_.95fr] gap-5">
          <Reveal className="glass-panel rounded-3xl p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-panel border border-line text-accent grid place-items-center shrink-0">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-accent font-semibold">Co-authored publication</p>
                <h3 className="text-xl font-semibold leading-snug mt-2">{research.publication.title}</h3>
                <p className="text-sm text-soft mt-3">{research.publication.citation}</p>
                <p className="text-xs text-mute mt-1">{research.publication.role}</p>
                <a
                  href={research.publication.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-accent hover:underline mt-5"
                >
                  DOI: {research.publication.doi} <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
            <p className="text-[11px] text-mute mt-6 border-t border-line pt-4">
              Citation details are transcribed from the supplied resumes; the DOI resolves to a registered Zenodo record.
            </p>
          </Reveal>

          <Reveal delay={90} className="bg-card border border-line rounded-3xl p-6 md:p-8">
            <div className="flex items-center gap-3">
              <Microscope className="w-5 h-5 text-accent2" aria-hidden="true" />
              <h3 className="font-semibold">Research interests</h3>
            </div>
            <div className="flex flex-wrap gap-2 mt-5">
              {research.interests.map((interest) => (
                <span key={interest} className="text-xs bg-panel border border-line text-soft px-3 py-2 rounded-lg">
                  {interest}
                </span>
              ))}
            </div>
            <h4 className="text-sm font-semibold mt-7">A repeatable research workflow</h4>
            <ol className="mt-3 space-y-2">
              {research.methodology.map((step, index) => (
                <li key={step} className="flex gap-3 text-xs text-soft leading-relaxed">
                  <span className="text-accent font-semibold tabular-nums">0{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          {research.projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 70}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group h-full bg-card border border-line rounded-2xl p-5 flex items-start justify-between gap-5 hover:border-accent/40 transition-colors"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-accent2 font-medium">Research project</p>
                  <h3 className="font-semibold mt-2">{project.title}</h3>
                  <p className="text-xs text-soft leading-relaxed mt-2">{project.focus}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-mute group-hover:text-accent shrink-0 mt-1" aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
