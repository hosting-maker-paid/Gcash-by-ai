import React from 'react';
import { ChevronRight } from 'lucide-react';
import { SaveUpAccount } from '../types';
import { formatCurrency } from '../utils/format';
import { SubPageHeader } from './SubPageHeader';

interface GSaveViewProps {
  saveUp1: SaveUpAccount;
  saveUp2: SaveUpAccount;
  onBack: () => void;
  onSelectBank: (bankKey: 'saveUp1' | 'saveUp2') => void;
  onOpenInfo: () => void;
}

export const GSaveView: React.FC<GSaveViewProps> = ({
  saveUp1,
  saveUp2,
  onBack,
  onSelectBank,
  onOpenInfo,
}) => {
  const totalSavings = saveUp1.balance + saveUp2.balance;
  const banks: Array<{ key: 'saveUp1' | 'saveUp2'; account: SaveUpAccount }> = [
    { key: 'saveUp1', account: saveUp1 },
    { key: 'saveUp2', account: saveUp2 },
  ];

  return (
    <div className="bg-[#F5F8FD] min-h-full pb-10">
      <SubPageHeader title="GSave" onBack={onBack} onInfo={onOpenInfo} />

      <div className="px-4 pt-4">
        {/* Total Savings Card */}
        <div className="bg-[#007DFE] rounded-2xl px-5 py-5 text-white shadow-[0_8px_22px_rgba(0,125,254,0.2)]">
          <div className="text-[11px] font-semibold tracking-[0.08em] uppercase text-white/85">
            TOTAL SAVINGS BALANCE
          </div>
          <div className="mt-2 text-[30px] font-bold tracking-tight tabular-nums leading-none flex items-baseline gap-2">
            <span>₱</span>
            <span>{formatCurrency(totalSavings, true)}</span>
          </div>
        </div>

        {/* Partner Banks */}
        <h2 className="text-[16.5px] font-extrabold text-[#0F2744] mt-6 mb-3">Partner Banks</h2>

        <div className="space-y-3">
          {banks.map(({ key, account }) => (
            <button
              key={account.id}
              type="button"
              onClick={() => onSelectBank(key)}
              className="w-full text-left bg-white rounded-2xl border border-[#E6ECF4] px-5 py-4 shadow-[0_2px_10px_rgba(15,39,68,0.03)] hover:border-[#007DFE]/40 transition-colors flex items-center justify-between gap-3 cursor-pointer"
            >
              <div>
                {account.badge && (
                  <div className="text-[11px] font-bold tracking-[0.05em] uppercase text-[#0066CC] mb-1">
                    {account.badge}
                  </div>
                )}
                <div className="text-[16px] font-bold text-[#0F2744]">{account.name}</div>
                <div className="text-[14px] font-semibold text-[#0066CC] tabular-nums mt-1.5">
                  PHP {formatCurrency(account.balance, true)}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#0066CC] shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
