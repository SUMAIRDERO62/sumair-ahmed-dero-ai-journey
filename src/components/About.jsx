import { Brain, Cpu, Sparkles, Server } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { about, research } from '../data';

const icons = { brain: Brain, cpu: Cpu, sparkles: Sparkles, server: Server };

export default function About() {
  return (
    <section id="about" className="px-5 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="About me" title="AI/ML developer, grounded in research" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Reveal className="space-y-4">
            {about.summary.map((p, i) => (
              <p key={i} className="text-soft leading-relaxed font-light">{p}</p>
            ))}
            <div className="pt-3">
              <p className="text-xs uppercase tracking-wider text-accent font-semibold mb-2">Engineering philosophy</p>
              <p className="text-sm text-soft leading-relaxed">{about.philosophy}</p>
            </div>
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider text-mute font-medium mb-2">Research interests</p>
              <div className="flex flex-wrap gap-2">
                {research.interests.map((r) => (
                  <span key={r} className="text-xs bg-card border border-accent2/40 text-accent2 px-3 py-1.5 rounded-lg">{r}</span>
                ))}
              </div>
            </div>
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider text-mute font-medium mb-2">Current focus</p>
              <ul className="space-y-2">
                {about.currently.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-soft">
                    <span className="text-accent" aria-hidden="true">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {about.focus.map((item, i) => {
              const Icon = icons[item.icon];
              return (
                <Reveal key={item.title} delay={i * 80}>
                  <div className="h-full bg-card border border-line hover:border-accent/30 transition-colors rounded-2xl p-5">
                    <div className="bg-panel w-10 h-10 rounded-xl border border-line grid place-items-center">
                      <Icon className="text-accent w-5 h-5" />
                    </div>
                    <h3 className="font-semibold mt-4">{item.title}</h3>
                    <p className="text-xs text-mute mt-1.5 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
