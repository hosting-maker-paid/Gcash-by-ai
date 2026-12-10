import React from 'react';
import { ArrowLeft, Info } from 'lucide-react';

interface SubPageHeaderProps {
  title: string;
  onBack: () => void;
  onInfo?: () => void;
}

export const SubPageHeader: React.FC<SubPageHeaderProps> = ({ title, onBack, onInfo }) => {
  return (
    <header className="sticky top-0 z-20 bg-[#007DFE] text-white px-4 h-[56px] flex items-center justify-between">
      <button
        type="button"
        onClick={onBack}
        aria-label="Go back"
        className="w-10 h-10 -ml-2 flex items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5" strokeWidth={2.2} />
      </button>

      <h1 className="text-[17px] font-bold tracking-tight truncate px-2">{title}</h1>

      <button
        type="button"
        onClick={onInfo}
        aria-label="Information"
        className="w-10 h-10 -mr-2 flex items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
      >
        <Info className="w-5 h-5" strokeWidth={2} />
      </button>
    </header>
  );
};
