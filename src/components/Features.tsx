import {
  Zap,
  ShieldCheck,
  Wallet,
  LineChart,
  Globe,
  Layers,
} from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const features = [
  {
    icon: Zap,
    title: 'Instant swaps',
    description:
      'Swap across 30+ chains in under a second with smart routing that always finds you the best price.',
  },
  {
    icon: ShieldCheck,
    title: 'Self-custody first',
    description:
      'Your keys never leave your device. Audited smart contracts and non-custodial by design.',
  },
  {
    icon: Wallet,
    title: 'Near-zero fees',
    description:
      'Keep more of every trade with flat micro-fees and no hidden spread on any pair.',
  },
  {
    icon: LineChart,
    title: 'Live insights',
    description:
      'Real-time portfolio tracking with alerts, gas forecasts, and tax-ready export reports.',
  },
  {
    icon: Globe,
    title: 'Borderless access',
    description:
      'No bank account or credit check required. Anyone with a phone can join in minutes.',
  },
  {
    icon: Layers,
    title: 'Built to scale',
    description:
      'Layer-2 infrastructure handles 50,000 transactions per second without breaking a sweat.',
  },
];

export default function Features() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 transition-all duration-700 sm:px-8 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-mint-400">
            Features
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything you need, nothing you don't
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            Designed from the ground up to make crypto simple enough for
            anyone — without giving up speed, security, or control.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-white/5 bg-ink-900/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-mint-500/25 hover:bg-ink-850 sm:p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint-500/10 text-mint-400 transition duration-300 group-hover:bg-mint-500/15 group-hover:shadow-[0_0_24px_rgba(16,185,129,0.25)]">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
