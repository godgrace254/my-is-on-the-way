import { useState } from 'react';
import { useAccount, useDisconnect, useBalance } from 'wagmi';
import { formatEther } from 'viem';
import { Copy, Check, LogOut, Wallet } from 'lucide-react';

export function useWalletLabel() {
  const { address, isConnected } = useAccount();
  const [copied, setCopied] = useState(false);

  const shortAddress = address
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : '';

  const copyAddress = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable
    }
  };

  return { address, isConnected, shortAddress, copied, copyAddress };
}

export default function WalletButton({ full = false }: { full?: boolean }) {
  const { isConnected, shortAddress, copied, copyAddress } = useWalletLabel();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance();

  if (!isConnected) {
    return null;
  }

  return (
    <div
      className={`flex items-center gap-2 rounded-full border border-white/10 bg-ink-800/80 py-1.5 pl-3 pr-1.5 ${
        full ? 'w-full justify-between' : ''
      }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint-500/15 text-mint-300">
          <Wallet className="h-3 w-3" />
        </span>
        <span className="truncate text-xs font-medium text-white tabular-nums">
          {shortAddress}
        </span>
        {balance && (
          <span className="hidden shrink-0 rounded-full bg-mint-500/10 px-2 py-0.5 text-[11px] font-semibold text-mint-300 tabular-nums sm:inline">
            {Number(formatEther(balance.value)).toFixed(3)} ETH
          </span>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          onClick={copyAddress}
          aria-label="Copy address"
          className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-mint-300" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
        <button
          onClick={() => disconnect()}
          aria-label="Disconnect wallet"
          className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-red-400"
        >
          <LogOut className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
