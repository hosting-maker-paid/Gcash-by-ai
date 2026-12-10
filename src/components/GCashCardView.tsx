import React, { useState } from 'react';
import { Check, Copy, Lock, Unlock, Wifi } from 'lucide-react';
import { CardStatus } from '../types';
import { SubPageHeader } from './SubPageHeader';

interface GCashCardViewProps {
  cardStatus: CardStatus;
  virtualCardNumber: string;
  onBack: () => void;
  onToggleLock: () => void;
  onToggleDeactivate: () => void;
  onResetPin: () => void;
  onCopyCardNumber: () => void;
  onOpenInfo: () => void;
}

export const GCashCardView: React.FC<GCashCardViewProps> = ({
  cardStatus,
  virtualCardNumber,
  onBack,
  onToggleLock,
  onToggleDeactivate,
  onResetPin,
  onCopyCardNumber,
  onOpenInfo,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(virtualCardNumber.replace(/\s+/g, '')).catch(() => {});
    setCopied(true);
    onCopyCardNumber();
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-[#F5F8FD] min-h-full pb-10">
      <SubPageHeader title="GCash Card" onBack={onBack} onInfo={onOpenInfo} />

      <div className="px-4 pt-3">
        {/* Deactivate / Reactivate Top Right Action */}
        <div className="flex justify-end mb-2">
          <button
            type="button"
            onClick={onToggleDeactivate}
            className="text-[14px] font-bold text-[#0066CC] hover:underline px-2 py-1 cursor-pointer"
          >
            {cardStatus === 'Deactivated' ? 'Reactivate' : 'Deactivate'}
          </button>
        </div>

        {/* Vertical Navy Visa Card */}
        <div className="flex justify-center my-2">
          <div
            className={`relative w-[224px] h-[318px] rounded-[20px] overflow-hidden shadow-[0_14px_30px_rgba(6,27,68,0.28)] transition-all ${
              cardStatus === 'Active' ? 'opacity-100' : 'opacity-75 grayscale-[30%]'
            }`}
            style={{
              background:
                'radial-gradient(circle at 50% 62%, #004BB5 0%, #072A63 48%, #04193D 100%)',
            }}
          >
            {/* Concentric G Rings Watermark */}
            <svg
              viewBox="0 0 224 318"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <circle cx="112" cy="186" r="108" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="18" />
              <circle cx="112" cy="186" r="76" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="18" />
              <path
                d="M148 160C138 148 126 142 112 142C87 142 68 161 68 186C68 211 87 230 112 230C134 230 150 216 154 195H114V177H172C173 181 174 185 174 189C174 224 148 250 112 250C76 250 48 222 48 186C48 150 76 122 112 122C132 122 149 130 162 144L148 160Z"
                fill="rgba(0, 125, 254, 0.42)"
              />
            </svg>

            {/* NFC Contactless Symbol */}
            <div className="relative z-10 flex flex-col items-center pt-5">
              <Wifi className="w-5 h-5 text-white/90" strokeWidth={2.2} />

              {/* Gold EMV Chip */}
              <div
                className="mt-3.5 w-11 h-8 rounded-[6px] shadow-inner border border-[#B78823]/40"
                style={{
                  background: 'linear-gradient(135deg, #F6DC78 0%, #D9A738 55%, #C69024 100%)',
                }}
              />
            </div>

            {cardStatus !== 'Active' && (
              <div className="relative z-10 mt-6 flex justify-center">
                <span className="bg-black/55 text-white text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full">
                  {cardStatus}
                </span>
              </div>
            )}

            {/* VISA Mark bottom-left */}
            <div className="absolute bottom-5 left-5 z-10 text-white font-black italic text-[22px] tracking-tight">
              VISA
            </div>
          </div>
        </div>

        {/* Reset Card PIN & Lock Card Buttons */}
        <div className="grid grid-cols-2 gap-3.5 mt-6">
          <button
            type="button"
            onClick={onResetPin}
            className="bg-white rounded-2xl border border-[#E6ECF4] py-4 px-3 shadow-[0_2px_10px_rgba(15,39,68,0.03)] hover:border-[#007DFE]/40 transition-colors flex flex-col items-center justify-center gap-2 cursor-pointer"
          >
            <Lock className="w-5 h-5 text-[#1E3557]" strokeWidth={1.9} />
            <span className="text-[13.5px] font-semibold text-[#0F2744]">Reset Card PIN</span>
          </button>

          <button
            type="button"
            onClick={onToggleLock}
            disabled={cardStatus === 'Deactivated'}
            className="bg-white rounded-2xl border border-[#E6ECF4] py-4 px-3 shadow-[0_2px_10px_rgba(15,39,68,0.03)] hover:border-[#007DFE]/40 disabled:opacity-50 transition-colors flex flex-col items-center justify-center gap-2 cursor-pointer"
          >
            {cardStatus === 'Locked' ? (
              <Unlock className="w-5 h-5 text-[#0066CC]" strokeWidth={1.9} />
            ) : (
              <Lock className="w-5 h-5 text-[#1E3557]" strokeWidth={1.9} />
            )}
            <span className="text-[13.5px] font-semibold text-[#0F2744]">
              {cardStatus === 'Locked' ? 'Unlock Card' : 'Lock Card'}
            </span>
          </button>
        </div>

        {/* Card Status & Virtual Account Number Card */}
        <div className="mt-5 bg-white rounded-2xl border border-[#E6ECF4] px-5 py-4 shadow-[0_2px_10px_rgba(15,39,68,0.03)]">
          <div className="pb-3.5 border-b border-[#EEF2F7]">
            <div className="text-[12.5px] text-[#7D8C9F] font-medium">Card Status</div>
            <div
              className={`text-[15.5px] font-bold mt-1 ${
                cardStatus === 'Active'
                  ? 'text-[#0F2744]'
                  : cardStatus === 'Locked'
                  ? 'text-[#D97706]'
                  : 'text-[#DC2626]'
              }`}
            >
              {cardStatus}
            </div>
          </div>

          <div className="pt-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[12.5px] text-[#7D8C9F] font-medium">
                Virtual Account Number
              </div>
              <div className="font-mono-num text-[15px] font-bold text-[#0F2744] mt-1 tracking-wide">
                {virtualCardNumber}
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy Virtual Account Number"
              className="w-10 h-10 rounded-xl hover:bg-[#EAF3FF] text-[#64748B] hover:text-[#0066CC] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#0E946E]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
