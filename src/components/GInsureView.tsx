import React from 'react';
import { Shield } from 'lucide-react';
import { InsurancePolicy } from '../types';
import { SubPageHeader } from './SubPageHeader';

interface GInsureViewProps {
  policies: InsurancePolicy[];
  onBack: () => void;
  onActivatePolicy: (policyId: string) => void;
  onOpenInfo: () => void;
}

export const GInsureView: React.FC<GInsureViewProps> = ({
  policies,
  onBack,
  onActivatePolicy,
  onOpenInfo,
}) => {
  return (
    <div className="bg-[#F5F8FD] min-h-full pb-10">
      <SubPageHeader title="GInsure" onBack={onBack} onInfo={onOpenInfo} />

      <div className="px-4 pt-4 space-y-3.5">
        {policies.map((policy) => (
          <div
            key={policy.id}
            className="bg-white rounded-2xl border border-[#E6ECF4] px-4 py-4 shadow-[0_2px_10px_rgba(15,39,68,0.03)] flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Shield className="w-[18px] h-[18px] text-[#0052B4] shrink-0" strokeWidth={2.2} />
                <h2 className="text-[15px] font-bold text-[#0F2744] leading-snug">
                  {policy.title}
                </h2>
              </div>
              <p className="text-[12.5px] text-[#64748B] mt-1">
                {policy.provider} · {policy.coverage}
              </p>
            </div>

            {policy.active ? (
              <span className="bg-[#E6F9F0] text-[#0A8754] text-[12.5px] font-bold px-3.5 py-1.5 rounded-full shrink-0">
                Active
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onActivatePolicy(policy.id)}
                className="bg-[#007DFE] hover:bg-[#0068E0] text-white text-[13px] font-bold px-4 py-1.5 rounded-full shadow-sm active:scale-95 transition-all shrink-0 cursor-pointer"
              >
                ₱{policy.price}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
