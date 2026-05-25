import {
  Zap,
  GitBranch,
  Shield,
  BarChart3,
  Puzzle,
  Globe,
} from 'lucide-react';
import clsx from 'clsx';

type Feature = {
  icon: any;
  title: string;
  description: string;
  accent: string;
};

const features: Feature[] = [
  {
    icon: Zap,
    title: 'Lightning-fast builds',
    description:
      'Our distributed build system compiles and bundles your code up to 10× faster than traditional CI pipelines.',
    accent: '#6c63ff',
  },
  {
    icon: GitBranch,
    title: 'Smart branching',
    description:
      'Automatic preview deployments for every pull request. Share a live URL in seconds — no config required.',
    accent: '#ff6584',
  },
  {
    icon: Shield,
    title: 'Enterprise-grade security',
    description:
      'SOC 2 Type II certified. End-to-end encrypted secrets management. Role-based access controls out of the box.',
    accent: '#43e97b',
  },
  {
    icon: BarChart3,
    title: 'Real-time analytics',
    description:
      'Deep performance insights with zero instrumentation. Understand your app's behaviour without writing a single metric.',
    accent: '#f7971e',
  },
  {
    icon: Puzzle,
    title: '200+ integrations',
    description:
      'Plug in your existing stack — GitHub, GitLab, Jira, Slack, Datadog, PagerDuty and hundreds more.',
    accent: '#a89dff',
  },
  {
    icon: Globe,
    title: 'Global edge network',
    description:
      'Deploy to 40+ regions with a single command. Your users always hit the nearest point of presence.',
    accent: '#38f9d7',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-[#0f0e17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand">Features</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Everything you need to{' '}
            <span className="gradient-text">ship</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-[#a7a9be] text-lg">
            Stop stitching together a dozen tools. NovaSpark gives your team one unified platform from commit to production.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={clsx(
                  'card-glow group relative rounded-2xl border border-white/8 bg-[#1a1927] p-6 transition-all duration-300 hover:bg-[#252438] cursor-default'
                )}
              >
                <div
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl mb-4"
                  style={{ background: `${feature.accent}18` }}
                >
                  <Icon size={22} style={{ color: feature.accent }} />
                </div>
                <h3 className="text-base font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-[#a7a9be] leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
