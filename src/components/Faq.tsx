import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const faqs = [
  {
    question: 'What is useit?',
    answer:
      'useit is a modern crypto platform that lets you swap, hold, and track digital assets in one place. It is fully non-custodial, which means you always stay in control of your own funds.',
  },
  {
    question: 'Do I need a bank account to use useit?',
    answer:
      'No. All you need is a phone or computer and an internet connection. Setting up a wallet takes under two minutes, and there are no credit checks or identity gates for basic use.',
  },
  {
    question: 'How much do swaps cost?',
    answer:
      'Swaps carry a flat micro-fee of 0.1% with no hidden spread. Network fees depend on the chain, and our smart router automatically picks the cheapest route for you.',
  },
  {
    question: 'Is useit safe?',
    answer:
      'Yes. Your keys are stored on your device and never touch our servers. All smart contracts are open source and audited by independent security firms, with a public bug bounty program.',
  },
  {
    question: 'Which chains and tokens are supported?',
    answer:
      'useit supports 30+ blockchains including Ethereum, Solana, Base, Arbitrum, and Polygon, plus thousands of tokens across them. New chains are added regularly based on community votes.',
  },
  {
    question: 'Can I use useit on my phone?',
    answer:
      'Absolutely. useit is built mobile-first — the web app works in any mobile browser, and native apps for iOS and Android include biometric login and push notifications.',
  },
];

function FaqItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
        open
          ? 'border-mint-500/25 bg-ink-850'
          : 'border-white/5 bg-ink-900/60 hover:border-white/10'
      }`}
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
      >
        <span className="font-display text-base font-semibold text-white sm:text-lg">
          {question}
        </span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            open
              ? 'rotate-45 bg-mint-500/15 text-mint-300'
              : 'bg-white/5 text-slate-400'
          }`}
        >
          <Plus className="h-4 w-4" />
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400 sm:px-6 sm:pb-6 sm:text-base">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-emerald-500/8 blur-[120px]" />
      </div>

      <div
        ref={ref}
        className={`relative mx-auto max-w-3xl px-5 transition-all duration-700 sm:px-8 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-mint-400">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Questions, answered
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-400">
            Everything you might want to know before getting started with
            useit.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((f, i) => (
            <FaqItem
              key={f.question}
              question={f.question}
              answer={f.answer}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
