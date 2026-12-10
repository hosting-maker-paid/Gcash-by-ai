import React, { useState } from 'react';
import { QrCode, ScanLine, Store, Copy, Check } from 'lucide-react';
import { MerchantQR } from '../types';
import { formatCurrency } from '../utils/format';

interface QrPhViewProps {
  fullName: string;
  mobileNumber: string;
  merchants: MerchantQR[];
  onSelectMerchant: (merchant: MerchantQR) => void;
  onCopySuccess: (msg: string) => void;
}

export const QrPhView: React.FC<QrPhViewProps> = ({
  fullName,
  mobileNumber,
  merchants,
  onSelectMerchant,
  onCopySuccess,
}) => {
  const [mode, setMode] = useState<'scan' | 'myqr'>('scan');
  const [copied, setCopied] = useState(false);

  const handleCopyMobile = () => {
    navigator.clipboard?.writeText(mobileNumber).catch(() => {});
    setCopied(true);
    onCopySuccess('QR Ph account number copied');
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-[#0F1E34] min-h-full text-white px-4 pt-5 pb-10">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3 mb-5">
        <h1 className="text-[20px] font-extrabold tracking-tight">QR Ph</h1>

        <div className="flex items-center bg-[#1C2E4A] p-1 rounded-full border border-white/10">
          <button
            type="button"
            onClick={() => setMode('scan')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
              mode === 'scan' ? 'bg-[#007DFE] text-white shadow-sm' : 'text-white/75 hover:text-white'
            }`}
          >
            <ScanLine className="w-3.5 h-3.5" />
            <span>Scan QR</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('myqr')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
              mode === 'myqr' ? 'bg-[#007DFE] text-white shadow-sm' : 'text-white/75 hover:text-white'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>My QR</span>
          </button>
        </div>
      </div>

      {mode === 'scan' ? (
        <>
          {/* Scanner Frame Box */}
          <div className="rounded-3xl bg-[#152641] border border-white/10 px-6 py-8 mb-6 flex flex-col items-center justify-center relative">
            <div className="relative w-52 h-44 flex flex-col items-center justify-center">
              {/* Four Bright Blue Corner Brackets */}
              <span className="absolute top-0 left-0 w-7 h-7 border-t-[4px] border-l-[4px] border-[#007DFE] rounded-tl-xl" />
              <span className="absolute top-0 right-0 w-7 h-7 border-t-[4px] border-r-[4px] border-[#007DFE] rounded-tr-xl" />
              <span className="absolute bottom-0 left-0 w-7 h-7 border-b-[4px] border-l-[4px] border-[#007DFE] rounded-bl-xl" />
              <span className="absolute bottom-0 right-0 w-7 h-7 border-b-[4px] border-r-[4px] border-[#007DFE] rounded-br-xl" />

              <QrCode className="w-10 h-10 text-white/30 mb-3" strokeWidth={1.7} />
              <p className="text-[12.5px] text-white/65 text-center leading-relaxed max-w-[205px]">
                Tap any QR Ph merchant below to simulate instant scan &amp; pay
              </p>
            </div>
          </div>

          {/* Simulate Merchant Scan */}
          <div className="text-[11.5px] font-bold tracking-[0.12em] uppercase text-white/55 mb-3">
            SIMULATE MERCHANT SCAN
          </div>

          <div className="space-y-3">
            {merchants.map((merchant) => (
              <button
                key={merchant.id}
                type="button"
                onClick={() => onSelectMerchant(merchant)}
                className="w-full flex items-center justify-between gap-3 bg-[#1A2C47] hover:bg-[#223859] border border-white/10 rounded-2xl px-4 py-3.5 text-left transition-colors active:scale-[0.99] cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#007DFE]/20 text-[#4DA3FF] flex items-center justify-center shrink-0">
                    <Store className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14.5px] font-bold text-white truncate">
                      {merchant.name}
                    </div>
                    <div className="text-[12px] text-white/55 truncate">{merchant.category}</div>
                  </div>
                </div>

                <div className="text-[15px] font-bold text-[#4DA3FF] tabular-nums shrink-0">
                  ₱{formatCurrency(merchant.amount, false)}
                </div>
              </button>
            ))}
          </div>
        </>
      ) : (
        /* My QR View */
        <div className="bg-white text-[#0F2744] rounded-3xl p-6 shadow-xl text-center">
          <div className="inline-flex items-center gap-2 text-[12px] font-bold text-[#0066CC] uppercase tracking-wider mb-1">
            <span>INSTAPAY</span>
            <span>·</span>
            <span>QR PH</span>
          </div>
          <h2 className="text-[18px] font-extrabold text-[#0F2744]">{fullName}</h2>
          <p className="text-[13px] text-[#64748B] font-mono-num mt-0.5">{mobileNumber}</p>

          <div className="my-6 flex items-center justify-center">
            <div className="p-4 rounded-2xl border-2 border-[#007DFE]/20 bg-[#F7FAFF]">
              {/* Crisp deterministic QR pattern SVG */}
              <svg viewBox="0 0 120 120" className="w-44 h-44" aria-label="Personal QR Ph Code">
                <rect width="120" height="120" fill="white" />
                {/* Position markers */}
                <rect x="8" y="8" width="28" height="28" rx="4" fill="none" stroke="#0F2744" strokeWidth="6" />
                <rect x="17" y="17" width="10" height="10" rx="2" fill="#007DFE" />
                <rect x="84" y="8" width="28" height="28" rx="4" fill="none" stroke="#0F2744" strokeWidth="6" />
                <rect x="93" y="17" width="10" height="10" rx="2" fill="#007DFE" />
                <rect x="8" y="84" width="28" height="28" rx="4" fill="none" stroke="#0F2744" strokeWidth="6" />
                <rect x="17" y="93" width="10" height="10" rx="2" fill="#007DFE" />
                {/* Data matrix */}
                <rect x="44" y="10" width="8" height="8" fill="#0F2744" />
                <rect x="60" y="10" width="8" height="8" fill="#0F2744" />
                <rect x="52" y="20" width="8" height="8" fill="#0F2744" />
                <rect x="68" y="22" width="8" height="8" fill="#0F2744" />
                <rect x="44" y="34" width="8" height="8" fill="#0F2744" />
                <rect x="12" y="46" width="8" height="8" fill="#0F2744" />
                <rect x="28" y="46" width="8" height="8" fill="#0F2744" />
                <rect x="12" y="62" width="8" height="8" fill="#0F2744" />
                <rect x="28" y="68" width="8" height="8" fill="#0F2744" />
                <rect x="76" y="48" width="8" height="8" fill="#0F2744" />
                <rect x="92" y="48" width="16" height="8" fill="#0F2744" />
                <rect x="82" y="64" width="8" height="8" fill="#0F2744" />
                <rect x="100" y="64" width="8" height="8" fill="#0F2744" />
                <rect x="44" y="82" width="8" height="8" fill="#0F2744" />
                <rect x="60" y="82" width="16" height="8" fill="#0F2744" />
                <rect x="88" y="84" width="8" height="8" fill="#0F2744" />
                <rect x="102" y="94" width="8" height="16" fill="#0F2744" />
                <rect x="46" y="98" width="16" height="8" fill="#0F2744" />
                <rect x="74" y="100" width="8" height="10" fill="#0F2744" />
                {/* Center G emblem */}
                <circle cx="60" cy="60" r="14" fill="#007DFE" />
                <text
                  x="60"
                  y="65"
                  textAnchor="middle"
                  fill="white"
                  fontSize="15"
                  fontWeight="800"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  G
                </text>
              </svg>
            </div>
          </div>

          <p className="text-[12.5px] text-[#64748B] mb-4">
            Show this QR code to receive money from GCash or any InstaPay bank.
          </p>

          <button
            type="button"
            onClick={handleCopyMobile}
            className="w-full py-3 rounded-xl bg-[#EAF3FF] hover:bg-[#DCEBFE] text-[#0066CC] text-[13.5px] font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Number' : 'Copy Account Number'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
