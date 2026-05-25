import type { Stat } from '@/types';

const stats: Stat[] = [
  { value: '10K+', label: 'Active developers' },
  { value: '50M+', label: 'Builds completed' },
  { value: '99.99%', label: 'Uptime SLA' },
  { value: '< 3s', label: 'Average build start' },
];

export default function Stats() {
  return (
    <section className="py-20 bg-[#1a1927] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl sm:text-5xl font-extrabold gradient-text mb-2">{stat.value}</p>
              <p className="text-sm text-[#a7a9be]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
