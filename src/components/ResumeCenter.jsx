import { Download, ExternalLink, FileText } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { resumes } from '../data';

export default function ResumeCenter() {
  const primary = resumes.find((resume) => resume.primary);

  return (
    <section id="resumes" className="px-5 py-20 md:py-28 bg-panel/40 border-y border-line">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Resume center"
          title="Choose the resume for the opportunity"
          sub="Four focused, original PDF resumes. Preview any document in your browser or download it directly."
        />
        <Reveal className="glass-panel rounded-3xl p-6 md:p-8 mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-accent font-semibold">Recommended starting point</p>
            <h3 className="text-xl font-semibold mt-2">{primary.title}</h3>
            <p className="text-sm text-soft mt-1">{primary.audience}</p>
          </div>
          <a
            href={primary.file}
            download={primary.filename}
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-accent to-accent2 text-white text-sm font-semibold px-5 py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            <Download className="w-4 h-4" /> Download primary resume
          </a>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {resumes.map((resume, index) => (
            <Reveal key={resume.file} delay={index * 70}>
              <article className="group h-full bg-card border border-line rounded-2xl p-5 flex flex-col hover:border-accent/50 hover:-translate-y-1 transition-all duration-300">
                <div className="w-11 h-11 rounded-xl bg-panel border border-line grid place-items-center text-accent">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-[11px] uppercase tracking-wider text-accent2 font-medium mt-5">{resume.audience}</p>
                <h3 className="text-lg font-semibold mt-1">{resume.title}</h3>
                <p className="text-xs text-soft leading-relaxed mt-2 flex-1">{resume.description}</p>
                <p className="text-[10px] text-mute mt-4 break-all">{resume.filename}</p>
                <div className="grid grid-cols-2 gap-2 mt-5">
                  <a
                    href={`${resume.file}#view=FitH`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border border-line text-soft hover:text-accent hover:border-accent/40 px-3 py-2 rounded-lg text-xs font-medium transition-colors"
                    aria-label={`Preview ${resume.title} resume`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Preview
                  </a>
                  <a
                    href={resume.file}
                    download={resume.filename}
                    className="inline-flex items-center justify-center gap-1.5 bg-panel border border-line text-ink hover:border-accent/40 px-3 py-2 rounded-lg text-xs font-medium transition-colors"
                    aria-label={`Download ${resume.title} resume`}
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
