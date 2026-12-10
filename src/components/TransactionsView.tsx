import React from 'react';
import { FileClock } from 'lucide-react';
import { TransactionItem } from '../types';
import { formatCurrency } from '../utils/format';

interface TransactionsViewProps {
  transactions: TransactionItem[];
  onSelectTransaction: (tx: TransactionItem) => void;
  onOpenStatement: () => void;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  transactions,
  onSelectTransaction,
  onOpenStatement,
}) => {
  const groups: Array<'Today' | 'Yesterday' | 'Earlier'> = ['Today', 'Yesterday', 'Earlier'];

  return (
    <div className="bg-white min-h-full pb-8">
      {/* Blue Header */}
      <div className="bg-[#007DFE] px-4 py-4 text-white text-center">
        <h1 className="text-[18px] font-bold tracking-tight">Transaction History</h1>
      </div>

      {/* As of date bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#E6ECF4] bg-white">
        <span className="text-[13.5px] font-semibold text-[#0F2744]">As of Dec 10, 2026</span>
        <button
          type="button"
          onClick={onOpenStatement}
          aria-label="Request Transaction History Statement"
          className="p-1.5 -mr-1.5 text-[#0052B4] hover:bg-[#EAF3FF] rounded-lg transition-colors cursor-pointer"
        >
          <FileClock className="w-5 h-5" />
        </button>
      </div>

      {/* Grouped Transactions */}
      <div>
        {groups.map((group) => {
          const items = transactions.filter((t) => t.group === group);
          if (items.length === 0) return null;

          return (
            <div key={group}>
              <div className="px-4 pt-5 pb-2">
                <h2 className="text-[17px] font-extrabold text-[#003882]">{group}</h2>
              </div>

              <div>
                {items.map((tx) => {
                  const isPositive = tx.amount >= 0;
                  const formattedAmount = `${isPositive ? '+' : '-'}${formatCurrency(
                    Math.abs(tx.amount),
                    true
                  )}`;

                  return (
                    <button
                      key={tx.id}
                      type="button"
                      onClick={() => onSelectTransaction(tx)}
                      className="w-full text-left px-4 py-3.5 border-b border-[#EDF1F7] hover:bg-[#F8FAFD] transition-colors flex items-end justify-between gap-4 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-[12px] text-[#8E9BAE] mb-1">{tx.time}</div>
                        <div className="text-[15.5px] font-medium text-[#0F2744] truncate">
                          {tx.title}
                        </div>
                      </div>

                      <div className="text-[15.5px] font-semibold text-[#0F2744] tabular-nums shrink-0">
                        {formattedAmount}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
