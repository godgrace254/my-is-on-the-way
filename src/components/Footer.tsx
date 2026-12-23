import { ArrowUpRight, Twitter, Github, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      {/* CTA band */}
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative overflow-hidden rounded-3xl border border-mint-500/20 bg-gradient-to-b from-ink-850 to-ink-900 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[480px] -translate-x-1/2 rounded-full bg-mint-500/15 blur-[100px]"
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-lg font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to make crypto simple?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-slate-400">
              Join 120,000+ people already using useit to swap, hold, and
              grow their assets.
            </p>
            <a
              href="#top"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-mint-500 px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-lg shadow-mint-500/25 transition hover:bg-mint-400"
            >
              Get Started — It's Free
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-8 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-mint-400 to-emerald-600 font-display text-xs font-bold text-ink-950">
              u
            </span>
            <span className="font-display text-base font-semibold text-white">
              useit
            </span>
          </div>

          <p className="order-last text-xs text-slate-500 sm:order-none">
            © {new Date().getFullYear()} useit. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            {[
              { icon: Twitter, label: 'Twitter' },
              { icon: Github, label: 'GitHub' },
              { icon: MessageCircle, label: 'Discord' },
            ].map((s) => (
              <a
                key={s.label}
                href="#top"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/5 bg-ink-900 text-slate-400 transition hover:border-white/15 hover:text-white"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
