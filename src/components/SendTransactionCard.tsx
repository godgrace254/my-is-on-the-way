import { useState } from 'react';
import { useAccount, useSendTransaction, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { Send, ExternalLink, Loader2, CheckCircle2 } from 'lucide-react';
import { base } from 'wagmi/chains';
import { useWalletLabel } from '@/components/WalletButton';
import { DATA_SUFFIX } from '@/lib/wagmi';

export default function SendTransactionCard() {
  const { isConnected } = useAccount();
  const { shortAddress } = useWalletLabel();
  const [to, setTo] = useState('');
  const [amount, setAmount] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const {
    data: txHash,
    isPending: isSending,
    sendTransaction,
    error: sendError,
    reset,
  } = useSendTransaction();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  const handleSend = () => {
    setValidationError(null);
    if (!to.startsWith('0x') || to.length !== 42) {
      setValidationError('Enter a valid wallet address (starts with 0x).');
      return;
    }
    const value = Number(amount);
    if (!amount || Number.isNaN(value) || value <= 0) {
      setValidationError('Enter an amount greater than 0.');
      return;
    }

    sendTransaction({
      to: to as `0x${string}`,
      value: parseEther(amount),
      chainId: base.id,
      
      data: DATA_SUFFIX
    });
  };

  const handleClose = () => {
    reset();
    setTo('');
    setAmount('');
    setValidationError(null);
  };

  if (!isConnected) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-ink-850/80 p-5 shadow-xl backdrop-blur-xl sm:p-6">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-mint-500/15 text-mint-300">
          <Send className="h-4 w-4" />
        </span>
        <div>
          <h3 className="font-display text-base font-semibold text-white">
            Send on Base
          </h3>
          <p className="text-xs text-slate-500">
            Connected as {shortAddress}
          </p>
        </div>
      </div>

      {isSuccess ? (
        <div className="mt-5 flex flex-col items-center gap-3 rounded-xl border border-mint-500/25 bg-mint-500/10 p-5 text-center">
          <CheckCircle2 className="h-8 w-8 text-mint-300" />
          <p className="text-sm font-semibold text-white">
            Transaction confirmed
          </p>
          {txHash && (
            <a
              href={`https://basescan.org/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-mint-300 hover:text-mint-400"
            >
              View on Basescan
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
          <button
            onClick={handleClose}
            className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
          >
            Send another
          </button>
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-3">
          <input
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="Recipient address (0x...)"
            className="w-full rounded-xl border border-white/10 bg-ink-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-mint-500/40 focus:outline-none"
          />
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount in ETH (e.g. 0.01)"
            type="number"
            step="any"
            min="0"
            className="w-full rounded-xl border border-white/10 bg-ink-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-mint-500/40 focus:outline-none"
          />

          {(validationError || sendError) && (
            <p className="rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-400">
              {validationError ?? sendError?.message}
            </p>
          )}

          <button
            onClick={handleSend}
            disabled={isSending || isConfirming}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-mint-500 px-6 py-3 text-sm font-semibold text-ink-950 transition hover:bg-mint-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSending || isConfirming ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {isConfirming ? 'Confirming…' : 'Confirm in wallet…'}
              </>
            ) : (
              <>
                Send Transaction
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
