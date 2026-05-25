import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import type { FaqItem } from '@/types';

const faqs: FaqItem[] = [
  {
    question: 'Is there a free plan?',
    answer:
      'Yes! Our Hobby plan is free forever. It includes 3 projects, 100 builds per month, and community support. No credit card required.',
  },
  {
    question: 'How does the 14-day trial work?',
    answer:
      'When you start a Pro trial, you get full access to all Pro features for 14 days. We'll remind you before the trial ends, and you can cancel at any time — no charges.',
  },
  {
    question: 'Can I migrate from my existing CI/CD provider?',
    answer:
      'Absolutely. We provide migration guides for GitHub Actions, CircleCI, Jenkins, and more. Our support team can assist with more complex setups.',
  },
  {
    question: 'What frameworks and languages are supported?',
    answer:
      'NovaSpark supports any language or framework that runs in a container. We have first-class support for Node.js, Python, Go, Rust, Ruby, and popular meta-frameworks like Next.js, Remix, and SvelteKit.',
  },
  {
    question: 'Do you offer on-premise or self-hosted deployments?',
    answer:
      'Yes, through our Enterprise plan. We support deployment into your own AWS, GCP, or Azure account, as well as fully air-gapped on-premise installations.',
  },
  {
    question: 'How is data security handled?',
    answer:
      'NovaSpark is SOC 2 Type II certified. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). Secrets are stored in our isolated vault, never exposed in logs.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-[#0f0e17]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand">FAQ</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Common{' '}<span className="gradient-text">questions</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/8 bg-[#1a1927] overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left group"
              >
                <span className="text-sm font-semibold group-hover:text-brand transition-colors">
                  {faq.question}
                </span>
                <ChevronDown
                  size={18}
                  className={clsx(
                    'flex-shrink-0 text-[#a7a9be] transition-transform duration-300',
                    openIndex === i && 'rotate-180'
                  )}
                />
              </button>
              <div
                className={clsx(
                  'overflow-hidden transition-all duration-300',
                  openIndex === i ? 'max-h-48' : 'max-h-0'
                )}
              >
                <p className="px-6 pb-5 text-sm text-[#a7a9be] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
