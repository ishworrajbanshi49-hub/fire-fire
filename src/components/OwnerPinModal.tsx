import React, { useState } from 'react';
import { Copy, Database, ExternalLink, Lock, Mail, ShieldCheck } from 'lucide-react';
import schemaSql from '../../supabase_schema.sql?raw';
import { OWNER_EMAIL, OWNER_PIN } from '../constants';

interface OwnerPinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOwnerEmailSignIn: (email: string, password: string) => Promise<void>;
  onOwnerGoogleSignIn: () => Promise<void>;
  onError: (msg: string) => void;
  onSuccess?: (msg: string) => void;
}

export function OwnerPinModal({
  isOpen,
  onClose,
  onOwnerEmailSignIn,
  onOwnerGoogleSignIn,
  onError,
  onSuccess
}: OwnerPinModalProps) {
  const [pin, setPin] = useState('');
  const [pinUnlocked, setPinUnlocked] = useState(false);
  const [ownerEmail, setOwnerEmail] = useState(OWNER_EMAIL);
  const [ownerPassword, setOwnerPassword] = useState('');
  const [busy, setBusy] = useState(false);

  if (!isOpen) return null;

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === OWNER_PIN) {
      setPinUnlocked(true);
      setPin('');
    } else {
      onError('गलत Owner PIN! कृपया सही PIN हाल्नुहोस्।');
    }
  };

  const handleOwnerLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await onOwnerEmailSignIn(ownerEmail, ownerPassword);
    } finally {
      setBusy(false);
    }
  };

  const handleCopySql = () => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(schemaSql)
        .then(() => {
          if (onSuccess) onSuccess('Supabase SQL कोड कपी भयो! अब SQL Editor मा पेस्ट गरी Run गर्नुहोस्।');
        })
        .catch(() => onError('SQL कपी गर्न सकिएन।'));
    }
  };

  const handleClose = () => {
    setPin('');
    setOwnerPassword('');
    setPinUnlocked(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="bg-[#121620] border border-amber-500/40 rounded-2xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-[#FFB800] flex items-center justify-center mx-auto">
          <ShieldCheck className="w-7 h-7" />
        </div>

        <div>
          <h3 className="font-display font-extrabold text-2xl text-white">
            Owner Control Panel
          </h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            {pinUnlocked
              ? `PIN प्रमाणित भयो! अब Supabase बाट लाइभ डाटा खोल्न ${OWNER_EMAIL} बाट लगइन गर्नुहोस्।`
              : 'यो प्यानल वेबसाइटको Owner को लागि मात्र हो। भित्र जान Owner PIN हाल्नुहोस्।'}
          </p>
        </div>

        {!pinUnlocked ? (
          <form onSubmit={handleVerifyPin} className="space-y-3">
            <input
              type="password"
              inputMode="numeric"
              required
              autoFocus
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter Owner PIN"
              className="w-full text-center tracking-widest text-lg font-bold bg-[#090B10] border border-slate-700 focus:border-[#FFB800] rounded-xl px-4 py-2.5 text-white outline-none"
            />
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={handleClose}
                className="w-1/2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-1/2 py-2.5 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FFB800] text-slate-950 font-bold text-sm transition-opacity"
              >
                Unlock Panel
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-3 text-left">
            <form onSubmit={handleOwnerLoginSubmit} className="space-y-2.5">
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={ownerEmail}
                  onChange={(e) => setOwnerEmail(e.target.value)}
                  className="w-full bg-[#090B10] border border-slate-700 focus:border-[#FFB800] rounded-xl pl-9 pr-3 py-2 text-xs text-white outline-none"
                />
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={ownerPassword}
                  onChange={(e) => setOwnerPassword(e.target.value)}
                  placeholder="Owner Password"
                  className="w-full bg-[#090B10] border border-slate-700 focus:border-[#FFB800] rounded-xl pl-9 pr-3 py-2 text-xs text-white outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FFB800] disabled:opacity-60 text-slate-950 font-bold text-xs transition-opacity"
              >
                {busy ? 'Signing in...' : 'Login & Open Owner Panel'}
              </button>
            </form>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleClose}
                className="w-1/3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={onOwnerGoogleSignIn}
                className="w-2/3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs transition-colors"
              >
                Login with Owner Gmail
              </button>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopySql}
                className="flex-1 py-2 px-3 rounded-xl bg-[#090B10] hover:bg-slate-900 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Copy className="w-3.5 h-3.5 text-[#FFB800]" />
                <span>Copy SQL Script</span>
              </button>
              <a
                href="https://supabase.com/dashboard/project/tcuqscdqplpuidrnqjgc/sql/new"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3 rounded-xl bg-[#090B10] hover:bg-slate-900 border border-slate-700 text-emerald-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Database className="w-3.5 h-3.5" />
                <span>SQL Editor</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
