import React from 'react';
import {
  ChevronRight,
  CreditCard,
  Pencil,
  ShieldCheck,
  SlidersHorizontal,
  Wallet,
} from 'lucide-react';
import { RouteView, WalletAppState } from '../types';
import {
  formatCurrency,
  getInitials,
  maskMobileNumber,
} from '../utils/format';

interface ProfileViewProps {
  state: WalletAppState;
  onNavigate: (route: RouteView) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ state, onNavigate }) => {
  const totalSavings = state.saveUp1.balance + state.saveUp2.balance;
  const activePoliciesCount = state.policies.filter((p) => p.active).length;

  const menuRows = [
    {
      icon: <SlidersHorizontal className="w-[18px] h-[18px]" />,
      title: 'Edit Money & Profile Details',
      subtitle: 'Set custom balance, name, or simulate incoming funds',
      onClick: () => onNavigate('edit-account'),
    },
    {
      icon: <CreditCard className="w-[18px] h-[18px]" />,
      title: 'My Linked Cards',
      subtitle: 'GCash Visa Card & Bank Accounts',
      onClick: () => onNavigate('card'),
    },
    {
      icon: <Wallet className="w-[18px] h-[18px]" />,
      title: 'GSave Account',
      subtitle: 'Manage high-interest savings',
      onClick: () => onNavigate('gsave'),
    },
    {
      icon: <ShieldCheck className="w-[18px] h-[18px]" />,
      title: 'GInsure Protection',
      subtitle: `${activePoliciesCount} active ${activePoliciesCount === 1 ? 'policy' : 'policies'}`,
      onClick: () => onNavigate('ginsure'),
    },
  ];

  return (
    <div className="bg-[#F5F8FD] min-h-full pb-8">
      {/* Blue Profile Header */}
      <div className="bg-gradient-to-br from-[#007DFE] to-[#0068E0] px-5 pt-7 pb-6 text-white">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-14 h-14 rounded-full bg-white text-[#0066CC] flex items-center justify-center text-[19px] font-extrabold shadow-sm shrink-0">
              {getInitials(state.fullName)}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h1 className="text-[19px] font-extrabold tracking-tight truncate">
                  {state.fullName}
                </h1>
                {/* Verified badge */}
                <span
                  aria-label="Fully Verified"
                  className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#22C55E] text-white text-[10px] font-bold shrink-0"
                >
                  ✓
                </span>
              </div>

              <div className="font-mono-num text-[13px] text-white/90 mt-0.5 tracking-wide">
                {maskMobileNumber(state.mobileNumber)}
              </div>

              <div className="text-[12px] text-white/85 font-medium mt-0.5">
                Fully Verified · Mode
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('edit-account')}
            aria-label="Edit Money and Profile Details"
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors shrink-0 cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Account Summary Card */}
      <div className="px-4 pt-4">
        <div className="bg-white rounded-2xl border border-[#E6ECF4] p-4 shadow-[0_2px_12px_rgba(15,39,68,0.03)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11.5px] font-bold tracking-[0.08em] uppercase text-[#5B6B82]">
              ACCOUNT SUMMARY
            </span>
            <button
              type="button"
              onClick={() => onNavigate('edit-account')}
              className="text-[12.5px] font-bold text-[#0066CC] hover:underline cursor-pointer"
            >
              Edit Balances
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#F4F7FC] p-3">
              <div className="text-[11.5px] text-[#64748B] font-medium">Main Wallet</div>
              <div className="text-[16.5px] font-extrabold text-[#0F2744] tabular-nums mt-1">
                ₱{formatCurrency(state.availableBalance, true)}
              </div>
            </div>

            <div className="rounded-xl bg-[#F4F7FC] p-3">
              <div className="text-[11.5px] text-[#64748B] font-medium">GSave Balance</div>
              <div className="text-[16.5px] font-extrabold text-[#0066CC] tabular-nums mt-1">
                ₱{formatCurrency(totalSavings, true)}
              </div>
            </div>
          </div>

          <div className="mt-3.5 pt-3 border-t border-[#EEF2F7] flex items-center justify-between text-[12.5px]">
            <span className="text-[#64748B]">Monthly Wallet Limit</span>
            <span className="font-bold text-[#0F2744] tabular-nums">
              ₱{formatCurrency(state.monthlyLimitUsed, true)} / ₱
              {formatCurrency(state.monthlyLimitMax, true)}
            </span>
          </div>
        </div>

        {/* Grouped Menu List Card */}
        <div className="mt-4 bg-white rounded-2xl border border-[#E6ECF4] overflow-hidden shadow-[0_2px_12px_rgba(15,39,68,0.03)]">
          {menuRows.map((row, idx) => (
            <button
              key={row.title}
              type="button"
              onClick={row.onClick}
              className={`w-full flex items-center justify-between gap-3 px-4 py-4 text-left hover:bg-[#F8FAFD] transition-colors cursor-pointer ${
                idx < menuRows.length - 1 ? 'border-b border-[#EEF2F7]' : ''
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#EAF3FF] text-[#0066CC] flex items-center justify-center shrink-0">
                  {row.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-[14.5px] font-bold text-[#0F2744] truncate">
                    {row.title}
                  </div>
                  <div className="text-[12.5px] text-[#64748B] truncate mt-0.5">
                    {row.subtitle}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8E9BAE] shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
