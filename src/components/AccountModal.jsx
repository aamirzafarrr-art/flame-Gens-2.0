import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export default function AccountModal({ isOpen, onClose, recentOrderId }) {
  const [email, setEmail] = useState('');
  const [signedInUser, setSignedInUser] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSignIn = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSignedInUser(email.trim());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="FLAME GENS Account"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative my-auto max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account modal"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[#111111] hover:bg-[#F5F5F5]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
          FLAME GENS MEMBER ACCESS
        </p>

        {signedInUser ? (
          <div className="mt-3">
            <h2 className="font-display text-2xl font-semibold text-[#111111]">Archive Pass Active</h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Signed in as <span className="font-medium text-[#111111]">{signedInUser}</span>
            </p>
            <div className="mt-5 rounded-xl bg-[#F5F5F5] p-4 text-xs">
              <p className="font-semibold uppercase tracking-[0.14em] text-[#111111]">Member Benefits</p>
              <ul className="mt-2 space-y-1.5 text-[#6B7280]">
                <li>· Early 24-hour Drop 02 access</li>
                <li>· Automatic 10% End Year Sale at checkout</li>
                {recentOrderId && (
                  <li className="font-medium text-[#111111]">· Latest Order: {recentOrderId}</li>
                )}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => setSignedInUser(null)}
              className="mt-5 w-full rounded-full border border-[#111111] py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111] hover:bg-[#111111] hover:text-white"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSignIn} className="mt-3">
            <h2 className="font-display text-2xl font-semibold text-[#111111]">Sign In</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
              Enter your email for instant member drop access, order history, and priority dispatch across India.
            </p>

            <label className="mt-5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111]">
              Email Address
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.in"
                className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#111111] outline-none focus:border-[#111111]"
              />
            </label>

            <button
              type="submit"
              className="mt-5 w-full rounded-full bg-[#111111] py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-opacity hover:opacity-90"
            >
              Continue with Email
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
