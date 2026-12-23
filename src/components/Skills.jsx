import { Reveal, SectionHeading } from './ui';
import { skills } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="px-5 py-20 md:py-28 bg-panel/40 border-y border-line">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Technical skills" title="The toolkit behind the projects" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 60}>
              <div className="h-full bg-card border border-line rounded-2xl p-5">
                <h3 className="text-xs uppercase tracking-wider text-accent font-semibold">{g.group}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span key={it} className="text-[11px] bg-panel border border-line text-soft px-2.5 py-1 rounded-md">{it}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
