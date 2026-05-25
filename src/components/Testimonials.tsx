import { Star } from 'lucide-react';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    name: 'Aria Chen',
    role: 'Staff Engineer',
    company: 'Acme Corp',
    avatar: 'AC',
    quote:
      'NovaSpark cut our deployment times from 20 minutes to under 90 seconds. The team shipped a dozen features in the first week alone.',
    rating: 5,
  },
  {
    name: 'Marcus Rivera',
    role: 'CTO',
    company: 'Luminary AI',
    avatar: 'MR',
    quote:
      'The preview deployments are a game-changer. Stakeholders can click a link and review changes before a single line merges.',
    rating: 5,
  },
  {
    name: 'Priya Nair',
    role: 'DevOps Lead',
    company: 'TechFlow',
    avatar: 'PN',
    quote:
      'We replaced four separate tools with NovaSpark. Costs dropped, developer satisfaction soared. I wish we'd switched sooner.',
    rating: 5,
  },
  {
    name: 'Jordan Lee',
    role: 'Frontend Architect',
    company: 'Synth Labs',
    avatar: 'JL',
    quote:
      'The DX is unmatched. Sensible defaults, great docs, and a support team that actually responds. Rare combo.',
    rating: 5,
  },
  {
    name: 'Sophia Martin',
    role: 'Engineering Manager',
    company: 'Orbit Health',
    avatar: 'SM',
    quote:
      'Security was our biggest concern. NovaSpark's SOC 2 certification and secrets management gave our compliance team confidence.',
    rating: 5,
  },
  {
    name: 'Kai Watanabe',
    role: 'Full-Stack Developer',
    company: 'Drift Studio',
    avatar: 'KW',
    quote:
      'I was skeptical at first, but the analytics alone are worth it. I spotted a performance regression before it hit production.',
    rating: 5,
  },
];

const avatarColors = [
  '#6c63ff', '#ff6584', '#43e97b', '#f7971e', '#38f9d7', '#a89dff',
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#0f0e17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand">Testimonials</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Loved by{' '}
            <span className="gradient-text">engineering teams</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="card-glow rounded-2xl border border-white/8 bg-[#1a1927] p-6 flex flex-col gap-4 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={14} className="fill-[#f7971e] text-[#f7971e]" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-[#a7a9be] leading-relaxed flex-1">"{t.quote}"</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: avatarColors[i % avatarColors.length] }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-[#a7a9be]">{t.role} · {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
