import { BriefcaseBusiness } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { experience } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="px-5 py-20 md:py-28 bg-panel/40 border-y border-line">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Experience"
          title="Internships, research and professional work"
          sub="Verified experience entries presented with their original titles, organizations and dates."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {experience.map((item, index) => (
            <Reveal key={`${item.title}-${item.place}`} delay={Math.min(index, 5) * 55}>
              <article className="h-full bg-card border border-line rounded-2xl p-5 md:p-6 hover:border-accent/35 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-10 h-10 rounded-xl bg-panel border border-line grid place-items-center text-accent shrink-0">
                    <BriefcaseBusiness className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs text-mute text-right">{item.date}</span>
                </div>
                <h3 className="font-semibold text-lg mt-4">{item.title}</h3>
                <p className="text-sm text-accent font-medium mt-1">{item.place}</p>
                {item.desc && <p className="text-sm text-soft leading-relaxed mt-3">{item.desc}</p>}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
