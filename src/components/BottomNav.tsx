import React from 'react';
import { Home, Mail, QrCode, ReceiptText, CircleUserRound } from 'lucide-react';
import { RouteView } from '../types';

interface BottomNavProps {
  activeRoute: RouteView;
  unreadCount: number;
  onNavigate: (route: RouteView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeRoute,
  unreadCount,
  onNavigate,
}) => {
  const navItemClass = (isActive: boolean) =>
    `flex flex-col items-center justify-center min-h-[52px] min-w-[48px] transition-colors cursor-pointer select-none ${
      isActive ? 'text-[#0066CC]' : 'text-[#8C98A9] hover:text-[#5B6B82]'
    }`;

  return (
    <nav
      aria-label="Primary Navigation"
      className="sticky bottom-0 z-30 w-full bg-white border-t border-[#E4EAF2] px-2 pb-1.5 pt-1 shadow-[0_-4px_16px_rgba(15,39,68,0.04)]"
    >
      <div className="grid grid-cols-5 items-end">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={navItemClass(activeRoute === 'home')}
        >
          <Home className="w-[22px] h-[22px]" strokeWidth={activeRoute === 'home' ? 2.3 : 1.8} />
          <span className={`text-[11px] mt-1 leading-none ${activeRoute === 'home' ? 'font-bold' : 'font-medium'}`}>
            Home
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('inbox')}
          className={navItemClass(activeRoute === 'inbox')}
        >
          <div className="relative">
            <Mail className="w-[22px] h-[22px]" strokeWidth={activeRoute === 'inbox' ? 2.3 : 1.8} />
            {unreadCount > 0 && (
              <span
                aria-label={`${unreadCount} unread notifications`}
                className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#E02424] border-2 border-white"
              />
            )}
          </div>
          <span className={`text-[11px] mt-1 leading-none ${activeRoute === 'inbox' ? 'font-bold' : 'font-medium'}`}>
            Inbox
          </span>
        </button>

        <div className="flex flex-col items-center justify-end pb-0.5">
          <button
            type="button"
            onClick={() => onNavigate('qr')}
            aria-label="QR Ph"
            className="flex flex-col items-center group cursor-pointer select-none"
          >
            <div
              className={`w-[56px] h-[56px] -mt-7 rounded-full bg-white flex items-center justify-center shadow-[0_4px_14px_rgba(0,125,254,0.2)] transition-transform active:scale-95 ${
                activeRoute === 'qr'
                  ? 'border-[2.5px] border-[#0066CC] ring-4 ring-[#007DFE]/15'
                  : 'border-[2.5px] border-[#007DFE]'
              }`}
            >
              <QrCode className="w-7 h-7 text-[#007DFE]" strokeWidth={1.9} />
            </div>
            <span
              className={`text-[11px] mt-1 leading-none ${
                activeRoute === 'qr' ? 'text-[#0066CC] font-bold' : 'text-[#7C899C] font-medium'
              }`}
            >
              QR
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('transactions')}
          className={navItemClass(activeRoute === 'transactions')}
        >
          <ReceiptText
            className="w-[22px] h-[22px]"
            strokeWidth={activeRoute === 'transactions' ? 2.3 : 1.8}
          />
          <span
            className={`text-[11px] mt-1 leading-none ${
              activeRoute === 'transactions' ? 'font-bold' : 'font-medium'
            }`}
          >
            Transactions
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className={navItemClass(activeRoute === 'profile')}
        >
          <CircleUserRound
            className="w-[22px] h-[22px]"
            strokeWidth={activeRoute === 'profile' ? 2.3 : 1.8}
          />
          <span
            className={`text-[11px] mt-1 leading-none ${
              activeRoute === 'profile' ? 'font-bold' : 'font-medium'
            }`}
          >
            Profile
          </span>
        </button>
      </div>
    </nav>
  );
};
