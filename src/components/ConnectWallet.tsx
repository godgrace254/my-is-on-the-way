import { useState } from 'react';
import { useConnect } from 'wagmi';
import { Wallet, X } from 'lucide-react';

export default function ConnectWallet({ full = false }: { full?: boolean }) {
  const { connect, connectors, isPending, error } = useConnect();
  const [open, setOpen] = useState(false);

  const buttonClass = full
    ? 'mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-mint-500 px-4 py-2.5 text-sm font-semibold text-ink-950'
    : 'group inline-flex items-center gap-1.5 rounded-full bg-mint-500 px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-mint-400';

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={buttonClass}
      >
        <Wallet className="h-4 w-4" />
        Connect Wallet
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/80 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-ink-850 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-white">
                Connect wallet
              </h3>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Connect a wallet to transact on Base.
            </p>

            <div className="mt-5 flex flex-col gap-2">
              {connectors.map((connector) => (
                <button
                  key={connector.uid}
                  onClick={() => connect({ connector })}
                  disabled={isPending}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-ink-800 px-4 py-3.5 text-sm font-medium text-white transition hover:border-mint-500/30 hover:bg-ink-700 disabled:opacity-50"
                >
                  {connector.name}
                  <span className="text-xs text-slate-500">
                    {isPending ? 'Connecting…' : 'Connect'}
                  </span>
                </button>
              ))}
            </div>

            {error && (
              <p className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-400">
                {error.message}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
