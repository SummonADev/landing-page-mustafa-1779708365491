import { ArrowRight } from 'lucide-react';

export default function Cta() {
  return (
    <section className="py-24 bg-[#1a1927]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="relative rounded-3xl border border-brand/30 bg-brand/5 p-12 md:p-16 overflow-hidden">
          {/* Background glow */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse at 50% 0%, rgba(108,99,255,0.2) 0%, transparent 60%)',
              pointerEvents: 'none',
            }}
          />

          <span className="relative text-xs font-semibold uppercase tracking-widest text-brand">
            Get started today
          </span>
          <h2 className="relative mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Ready to{' '}
            <span className="gradient-text">supercharge</span>
            {' '}your workflow?
          </h2>
          <p className="relative mt-4 text-[#a7a9be] text-lg max-w-xl mx-auto">
            Join thousands of developers shipping faster with NovaSpark. Free to start, no credit card required.
          </p>
          <div className="relative mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#pricing"
              className="group flex items-center gap-2 px-8 py-3.5 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-brand/30"
            >
              Start building for free
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#"
              className="px-8 py-3.5 rounded-xl border border-white/10 hover:border-white/25 text-[#fffffe] font-semibold text-base transition-all duration-200"
            >
              Talk to sales
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
