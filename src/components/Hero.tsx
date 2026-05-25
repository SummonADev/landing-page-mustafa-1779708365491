import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background glows */}
      <div className="hero-glow top-[-100px] left-1/2 -translate-x-1/2" />
      <div
        style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,101,132,0.12) 0%, transparent 70%)',
          bottom: '0',
          right: '-100px',
          pointerEvents: 'none',
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#a7a9be 1px, transparent 1px), linear-gradient(90deg, #a7a9be 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand/40 bg-brand/10 text-brand text-xs font-semibold mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
          Now in public beta — Join 10,000+ developers
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6">
          Build faster,
          <br />
          <span className="gradient-text">ship smarter.</span>
        </h1>

        {/* Sub-headline */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-[#a7a9be] leading-relaxed mb-10">
          NovaSpark is the all-in-one developer platform that removes friction from idea to production.
          Write less boilerplate, automate the boring parts, and focus on what matters.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-brand/30"
          >
            Start for free
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#features"
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 hover:border-white/25 text-[#fffffe] font-semibold text-base transition-all duration-200"
          >
            <Play size={16} className="text-brand" />
            See how it works
          </a>
        </div>

        {/* Social proof line */}
        <p className="mt-8 text-xs text-[#a7a9be]">
          No credit card required &nbsp;·&nbsp; Free tier forever &nbsp;·&nbsp; Cancel anytime
        </p>

        {/* Hero image / dashboard mockup */}
        <div className="mt-16 relative mx-auto max-w-5xl">
          <div className="rounded-2xl border border-white/10 bg-[#1a1927] overflow-hidden shadow-2xl shadow-brand/10">
            {/* Fake browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#252438]">
              <div className="w-3 h-3 rounded-full bg-[#ff6584]/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
              <div className="w-3 h-3 rounded-full bg-green-400/70" />
              <div className="flex-1 mx-4 h-6 rounded-md bg-white/5 flex items-center px-3">
                <span className="text-xs text-[#a7a9be]">app.novaspark.dev/dashboard</span>
              </div>
            </div>
            {/* Dashboard body */}
            <div className="p-6 grid grid-cols-3 gap-4 min-h-[320px]">
              {/* Sidebar */}
              <div className="col-span-1 flex flex-col gap-3">
                {['Dashboard', 'Projects', 'Deployments', 'Analytics', 'Settings'].map((item, i) => (
                  <div
                    key={item}
                    className={clsx(
                      'h-9 rounded-lg flex items-center px-3 text-xs font-medium transition-colors',
                      i === 0
                        ? 'bg-brand/20 text-brand'
                        : 'bg-white/5 text-[#a7a9be]'
                    )}
                  >
                    {item}
                  </div>
                ))}
              </div>
              {/* Main content area */}
              <div className="col-span-2 flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Deployments', value: '1,284' },
                    { label: 'Uptime', value: '99.99%' },
                    { label: 'Saved (hrs)', value: '340' },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl bg-[#252438] p-4">
                      <p className="text-[10px] text-[#a7a9be] mb-1">{stat.label}</p>
                      <p className="text-xl font-bold gradient-text">{stat.value}</p>
                    </div>
                  ))}
                </div>
                {/* Chart placeholder */}
                <div className="flex-1 rounded-xl bg-[#252438] p-4 flex flex-col gap-2">
                  <p className="text-xs text-[#a7a9be]">Build performance</p>
                  <div className="flex-1 flex items-end gap-1">
                    {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm"
                        style={{
                          height: `${h}%`,
                          background: `linear-gradient(to top, #6c63ff, #a89dff)`,
                          opacity: 0.6 + i * 0.03,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow under card */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse at 50% 100%, rgba(108,99,255,0.2) 0%, transparent 60%)',
              pointerEvents: 'none',
              zIndex: -1,
            }}
          />
        </div>
      </div>
    </section>
  );
}

import clsx from 'clsx';
