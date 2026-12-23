import { Award, GraduationCap } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { certifications, education, training } from '../data';

export default function Credentials() {
  return (
    <>
      <section id="education" className="px-5 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="Education"
            title="Academic foundation"
            sub="Artificial Intelligence studies at the University of Sindh, alongside previously completed education."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {education.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <article className="h-full bg-card border border-line rounded-2xl p-5">
                  <div className="w-10 h-10 rounded-xl bg-panel border border-line grid place-items-center text-accent">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold mt-4">{item.title}</h3>
                  <p className="text-sm text-accent font-medium mt-1">{item.place}</p>
                  <p className="text-xs text-mute mt-2">{item.date}</p>
                  {item.desc && <p className="text-sm text-soft mt-3">{item.desc}</p>}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="px-5 py-20 md:py-28 bg-panel/40 border-y border-line">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="Certifications & achievements"
            title="Continuous learning"
            sub="Certificates and additional training recorded in the portfolio."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-card w-9 h-9 rounded-xl border border-line grid place-items-center text-accent">
                  <Award className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="font-semibold">Certifications</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certifications.map((item, index) => (
                  <Reveal key={item.title} delay={index * 40}>
                    <article className="h-full bg-card border border-line rounded-2xl p-4">
                      <h4 className="text-sm font-semibold leading-snug">{item.title}</h4>
                      <p className="text-xs text-accent font-medium mt-1">{item.issuer}</p>
                      <p className="text-xs text-mute mt-2">
                        {[item.date, item.code && `ID: ${item.code}`].filter(Boolean).join(' · ') || 'Completed'}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Additional training</h3>
              <div className="space-y-3">
                {training.map((item, index) => (
                  <Reveal key={`${item.title}-${item.place}-${item.date}`} delay={index * 60}>
                    <article className="bg-card border border-line rounded-2xl p-4">
                      <h4 className="text-sm font-semibold">{item.title}</h4>
                      <p className="text-xs text-accent font-medium mt-1">{item.place}</p>
                      <p className="text-xs text-mute mt-1">{item.date}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
