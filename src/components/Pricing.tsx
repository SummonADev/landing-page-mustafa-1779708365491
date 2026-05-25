import { Check } from 'lucide-react';
import clsx from 'clsx';
import type { PricingPlan } from '@/types';

const plans: PricingPlan[] = [
  {
    name: 'Hobby',
    price: '$0',
    period: '/month',
    description: 'Perfect for side projects and experimentation.',
    features: [
      '3 projects',
      '100 builds / month',
      '1 GB storage',
      'Community support',
      'Shared runners',
    ],
    highlighted: false,
    cta: 'Get started free',
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For professional developers and growing teams.',
    features: [
      'Unlimited projects',
      '2,000 builds / month',
      '50 GB storage',
      'Priority support',
      'Dedicated runners',
      'Preview deployments',
      'Analytics dashboard',
    ],
    highlighted: true,
    cta: 'Start free trial',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large organisations with advanced requirements.',
    features: [
      'Everything in Pro',
      'Unlimited builds',
      'SOC 2 & SSO',
      'Dedicated support SLA',
      'Custom integrations',
      'On-prem option',
      'Volume discounts',
    ],
    highlighted: false,
    cta: 'Contact sales',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-[#1a1927]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand">Pricing</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Simple,{' '}<span className="gradient-text">transparent</span>{' '}pricing
          </h2>
          <p className="mt-4 text-[#a7a9be] text-lg">
            Start free. Scale as you grow. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={clsx(
                'rounded-2xl border p-8 flex flex-col gap-6 transition-all duration-300',
                plan.highlighted
                  ? 'border-brand bg-brand/10 shadow-xl shadow-brand/20 relative'
                  : 'border-white/8 bg-[#252438]'
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand text-white text-xs font-bold">
                  Most popular
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold mb-1">{plan.name}</h3>
                <p className="text-sm text-[#a7a9be]">{plan.description}</p>
              </div>

              <div className="flex items-end gap-1">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                {plan.period && <span className="text-[#a7a9be] mb-1">{plan.period}</span>}
              </div>

              <ul className="flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check size={15} className="text-brand flex-shrink-0" />
                    <span className="text-[#a7a9be]">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={clsx(
                  'mt-auto block text-center px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200',
                  plan.highlighted
                    ? 'bg-brand hover:bg-brand-dark text-white shadow-lg shadow-brand/30'
                    : 'border border-white/10 hover:border-white/25 text-[#fffffe]'
                )}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
