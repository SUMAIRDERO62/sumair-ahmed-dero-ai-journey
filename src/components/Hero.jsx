import { useState } from 'react';
import { Download, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { LiveDot } from './ui';
import NeuralNetwork from './NeuralNetwork';
import { profile, resumes } from '../data';

const primaryResume = resumes.find((resume) => resume.primary);

function Stat({ value, label }) {
  return (
    <div className="bg-card border border-line rounded-2xl p-4 text-center">
      <p className="text-base md:text-lg font-bold text-gradient break-words">{value}</p>
      <p className="text-[11px] text-mute mt-1 leading-tight">{label}</p>
    </div>
  );
}

export default function Hero({ gh }) {
  const [imgFailed, setImgFailed] = useState(false);
  const ready = gh.status === 'ready';
  const sourceLabel = gh.source === 'live' ? 'Live GitHub data' : gh.source === 'cache' ? 'Cached GitHub data' : 'Curated portfolio data';
  const totalStars = ready ? gh.repos.reduce((n, r) => n + (r.stargazers_count || 0), 0) : null;

  return (
    <section id="home" className="relative isolate pt-32 pb-16 md:pt-40 md:pb-24 px-5 overflow-hidden">
      <NeuralNetwork />
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-12 items-center">
        <div>
          <span className="hero-enter inline-flex items-center gap-2.5 bg-card/90 border border-line rounded-full pl-3 pr-4 py-1.5 text-xs text-soft">
            <LiveDot />
            Open to internships &amp; collaboration
          </span>

          <h1 className="hero-enter hero-enter-delay-1 mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1]">
            Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="hero-enter hero-enter-delay-2 mt-4 max-w-2xl text-lg sm:text-xl md:text-2xl font-semibold leading-relaxed text-accent">
            {profile.headline}
          </p>
          <p className="hero-enter hero-enter-delay-3 mt-5 text-soft leading-relaxed max-w-xl">
            BS Artificial Intelligence student at the University of Sindh, working across applied AI, research interests and open-source projects. {profile.tagline}
          </p>

          <div className="hero-enter hero-enter-delay-4 mt-8 flex flex-wrap gap-3">
            <a
              href={primaryResume.file}
              download={primaryResume.filename}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-accent to-accent2 text-white text-sm font-semibold px-5 py-3 rounded-xl hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4" /> Download AI / ML resume
            </a>
            <a href="#projects" className="inline-flex items-center gap-2 bg-card/90 border border-line hover:border-accent/50 text-accent text-sm font-semibold px-5 py-3 rounded-xl transition-colors">
              View selected projects
            </a>
          </div>

          <div className="hero-enter hero-enter-delay-5 mt-6 flex items-center gap-3 text-accent">
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2.5 bg-card border border-line rounded-xl hover:border-accent/50 transition-colors"><GithubIcon /></a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2.5 bg-card border border-line rounded-xl hover:border-accent/50 transition-colors"><LinkedinIcon /></a>
          </div>
        </div>

        <aside className="hero-enter hero-enter-delay-3 glass-panel rounded-3xl p-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="p-[2px] rounded-2xl bg-gradient-to-br from-accent to-accent2 shrink-0">
              <div className="w-20 h-20 rounded-[14px] bg-card grid place-items-center overflow-hidden">
                {imgFailed ? (
                  <span className="text-2xl font-bold text-gradient">{profile.initials}</span>
                ) : (
                  <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" decoding="async" onError={() => setImgFailed(true)} />
                )}
              </div>
            </div>
            <div className="min-w-0">
              <h2 className="font-semibold text-lg leading-tight">{profile.name}</h2>
              <p className="text-xs text-accent font-medium tracking-wide uppercase mt-1">{profile.role}</p>
              <p className="text-xs text-mute mt-1.5 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {profile.location}</p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[11px] text-mute">
            <LiveDot ok={ready} />
            {ready ? sourceLabel : gh.status === 'loading' ? 'Refreshing public GitHub data…' : 'GitHub unavailable · curated projects shown'}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <Stat value={ready ? gh.user.public_repos : '—'} label="Public repositories" />
            <Stat value={ready ? totalStars : '—'} label="Stars earned" />
            <Stat value={ready ? gh.user.followers : '—'} label="GitHub followers" />
            <Stat value={profile.location} label="Based in" />
          </div>
        </aside>
      </div>
    </section>
  );
}
