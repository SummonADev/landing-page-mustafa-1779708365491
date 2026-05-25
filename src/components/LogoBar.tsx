const logos = [
  { name: 'Vercel', symbol: '▲' },
  { name: 'GitHub', symbol: '' },
  { name: 'Linear', symbol: '◆' },
  { name: 'Figma', symbol: '⬡' },
  { name: 'Notion', symbol: '◻' },
  { name: 'Stripe', symbol: 'S' },
  { name: 'Slack', symbol: '#' },
];

export default function LogoBar() {
  return (
    <section className="py-14 border-y border-white/5 bg-[#0f0e17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs uppercase tracking-widest text-[#a7a9be] mb-8">
          Trusted by teams at world-class companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center gap-2 text-[#a7a9be]/50 hover:text-[#a7a9be] transition-colors select-none"
            >
              <span className="text-xl font-bold">{logo.symbol}</span>
              <span className="text-base font-semibold tracking-tight">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
