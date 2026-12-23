import { ArrowRight, Shield, Zap, TrendingUp } from 'lucide-react';
import { useAccount } from 'wagmi';
import SendTransactionCard from '@/components/SendTransactionCard';

const stats = [
  { icon: TrendingUp, value: '$2.4B', label: 'Volume traded' },
  { icon: Shield, value: '120K+', label: 'Active holders' },
  { icon: Zap, value: '0.4s', label: 'Swap settlement' },
];

function ConnectedSendCard() {
  const { isConnected } = useAccount();
  if (!isConnected) return null;
  return <SendTransactionCard />;
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* ambient glows */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[140px] animate-glow-pulse" />
        <div className="absolute right-[-120px] top-1/3 h-[360px] w-[360px] rounded-full bg-teal-500/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage:
              'radial-gradient(ellipse 70% 55% at 50% 0%, black 40%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 70% 55% at 50% 0%, black 40%, transparent 100%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-mint-500/25 bg-mint-500/10 px-3.5 py-1.5 text-xs font-medium text-mint-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-400" />
            </span>
            Now live on mainnet
          </div>

          <h1
            className="animate-fade-up mt-6 font-display text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl"
            style={{ animationDelay: '80ms' }}
          >
            Crypto that
            <span className="bg-gradient-to-r from-mint-300 via-mint-400 to-teal-400 bg-clip-text text-transparent">
              {' '}just works
            </span>
          </h1>

          <p
            className="animate-fade-up mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            useit gives you fast, low-fee swaps, self-custody security, and
            real-time portfolio insights — all in one clean interface. No
            banks, no middlemen, no friction.
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href="#features"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-mint-500 px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-lg shadow-mint-500/25 transition hover:bg-mint-400 hover:shadow-mint-400/30 sm:w-auto"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#faq"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10 sm:w-auto"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* token card visual */}
        <div className="animate-fade-up relative mx-auto mt-16 max-w-2xl sm:mt-20" style={{ animationDelay: '320ms' }}>
          <div className="animate-float rounded-2xl border border-white/10 bg-ink-850/80 p-5 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Portfolio balance
                </p>
                <p className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
                  $48,291.63
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-500/10 px-3 py-1.5 text-sm font-semibold text-mint-300">
                <TrendingUp className="h-4 w-4" />
                +12.4%
              </span>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/5 bg-ink-800/70 p-3.5 text-center sm:p-4"
                >
                  <s.icon className="mx-auto h-4 w-4 text-mint-400" />
                  <p className="mt-2 font-display text-base font-semibold text-white sm:text-lg">
                    {s.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 sm:text-xs">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-white/5 bg-ink-800/70 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint-500/15 font-display text-sm font-bold text-mint-300">
                  U
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">USEIT</p>
                  <p className="text-xs text-slate-500">Useit Token</p>
                </div>
              </div>
              <p className="font-display text-sm font-semibold text-mint-300">
                $1.28
                <span className="ml-2 text-xs font-medium text-slate-500 line-through">
                  $1.02
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-2xl">
          <ConnectedSendCard />
        </div>
      </div>
    </section>
  );
}
