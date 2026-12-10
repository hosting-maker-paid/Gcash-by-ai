import React, { useRef, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { ActiveModal, HomeTab, RouteView, WalletAppState } from '../types';
import { formatCurrency } from '../utils/format';
import {
  BillsIcon,
  CardsIcon,
  CommuteIcon,
  GCashLogo,
  GCryptoExploreIcon,
  GiftBoxGraphic,
  GLoanExploreIcon,
  GInsureExploreIcon,
  GSaveExploreIcon,
  GStocksIcon,
  LoadIcon,
  MerryGIcon,
  NoSignalPayIcon,
  SendIcon,
  TransferIcon,
} from './Icons';

interface HomeViewProps {
  state: WalletAppState;
  activeTab: HomeTab;
  onTabChange: (tab: HomeTab) => void;
  onToggleHideBalances: () => void;
  onNavigate: (route: RouteView) => void;
  onOpenModal: (modal: ActiveModal) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  state,
  activeTab,
  onTabChange,
  onToggleHideBalances,
  onNavigate,
  onOpenModal,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Center the main "Shake Everyday" promo card slightly so left/right cards peek just like the screenshot
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = 96;
    }
  }, []);

  const totalSavings = state.saveUp1.balance + state.saveUp2.balance;

  const tabMeta: Record<
    HomeTab,
    { label: string; amount: number; ctaLabel: string; onCta: () => void }
  > = {
    wallet: {
      label: 'AVAILABLE BALANCE',
      amount: state.availableBalance,
      ctaLabel: '+ Cash In',
      onCta: () => onOpenModal({ type: 'cashin' }),
    },
    save: {
      label: 'TOTAL SAVINGS',
      amount: totalSavings,
      ctaLabel: '+ Deposit',
      onCta: () => onNavigate('gsave'),
    },
    borrow: {
      label: 'GLOAN CREDIT LIMIT',
      amount: state.gLoanCreditLimit,
      ctaLabel: 'Apply Now',
      onCta: () => onOpenModal({ type: 'gloan' }),
    },
    invest: {
      label: 'TOTAL INVESTED',
      amount: state.totalInvested,
      ctaLabel: 'Invest Now',
      onCta: () => onOpenModal({ type: 'gstocks' }),
    },
  };

  const currentMeta = tabMeta[activeTab];

  const quickActions = [
    { label: 'Send', icon: <SendIcon className="w-10 h-10" />, onClick: () => onOpenModal({ type: 'send' }) },
    { label: 'Load', icon: <LoadIcon className="w-10 h-10" />, onClick: () => onOpenModal({ type: 'load' }) },
    { label: 'Transfer', icon: <TransferIcon className="w-10 h-10" />, onClick: () => onOpenModal({ type: 'transfer' }) },
    { label: 'Bills', icon: <BillsIcon className="w-10 h-10" />, onClick: () => onOpenModal({ type: 'bills' }) },
    { label: 'GStocks PH', icon: <GStocksIcon className="w-10 h-10" />, onClick: () => onOpenModal({ type: 'gstocks' }) },
    { label: 'Cards', icon: <CardsIcon className="w-10 h-10" />, onClick: () => onNavigate('card') },
    { label: 'No Signal Pay', icon: <NoSignalPayIcon className="w-10 h-10" />, onClick: () => onOpenModal({ type: 'nosignal' }) },
    { label: 'Commute', icon: <CommuteIcon className="w-10 h-10" />, onClick: () => onOpenModal({ type: 'commute' }) },
  ];

  const exploreItems = [
    {
      label: 'Merry G',
      icon: <MerryGIcon className="w-11 h-11" />,
      onClick: () => onOpenModal({ type: 'merryg' }),
    },
    {
      label: 'GSave',
      icon: <GSaveExploreIcon className="w-11 h-11" />,
      onClick: () => onNavigate('gsave'),
    },
    {
      label: 'GLoan',
      icon: <GLoanExploreIcon className="w-11 h-11" />,
      onClick: () => onOpenModal({ type: 'gloan' }),
    },
    {
      label: 'GCrypto',
      icon: <GCryptoExploreIcon className="w-11 h-11" />,
      onClick: () => onOpenModal({ type: 'gcrypto' }),
    },
    {
      label: 'GInsure',
      badge: 'Win BYD!',
      icon: <GInsureExploreIcon className="w-11 h-11" />,
      onClick: () => onNavigate('ginsure'),
    },
  ];

  return (
    <div className="bg-[#F5F8FD] pb-5">
      {/* Top Hero Header with Festive Ornaments */}
      <div className="relative bg-white pt-4 px-4 pb-3 overflow-hidden">
        {/* Decorative glossy ornaments matching screenshots */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 left-[21%] w-6 h-6 rounded-full bg-[radial-gradient(circle_at_35%_30%,#8F1D2C,#3A050D)] shadow-sm"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1.5 z-0"
        >
          <GiftBoxGraphic className="w-14 h-14 opacity-95" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[13%] top-[34px] w-8 h-8 rounded-full bg-[radial-gradient(circle_at_35%_30%,#1C56B5,#061B44)] z-0"
        />

        <div className="relative z-10 flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <GCashLogo className="w-8 h-8" />
            <span className="text-[20px] font-bold tracking-tight text-[#0B2240]">Hello!</span>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal({ type: 'help' })}
            className="bg-[#007DFE] hover:bg-[#006CE0] text-white text-[12px] font-bold tracking-wider px-5 py-2 rounded-full shadow-sm active:scale-95 transition-all cursor-pointer"
          >
            HELP
          </button>
        </div>

        {/* 4-Tab Bar + Blue Balance Card */}
        <div className="relative z-10">
          <div className="grid grid-cols-4 rounded-t-xl overflow-hidden border border-[#DCE5F1] border-b-0 bg-white">
            {(['wallet', 'save', 'borrow', 'invest'] as HomeTab[]).map((tab, idx) => {
              const isActive = activeTab === tab;
              const labelMap: Record<HomeTab, string> = {
                wallet: 'Wallet',
                save: 'Save',
                borrow: 'Borrow',
                invest: 'Invest',
              };
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onTabChange(tab)}
                  className={`py-2.5 text-[14px] transition-colors cursor-pointer whitespace-nowrap ${
                    idx < 3 ? 'border-r border-[#E6ECF4]' : ''
                  } ${
                    isActive
                      ? 'bg-[#007DFE] text-white font-bold'
                      : 'bg-white text-[#1E3557] font-semibold hover:bg-[#F5F9FF]'
                  }`}
                >
                  {labelMap[tab]}
                </button>
              );
            })}
          </div>

          <div className="bg-gradient-to-br from-[#007DFE] to-[#0068E0] rounded-b-2xl px-5 py-5 text-white shadow-[0_8px_22px_rgba(0,125,254,0.22)]">
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-white/90">
                {currentMeta.label}
              </span>
              <button
                type="button"
                onClick={onToggleHideBalances}
                aria-label={state.hideBalances ? 'Show balance' : 'Hide balance'}
                className="p-1 -m-1 text-white/90 hover:text-white cursor-pointer"
              >
                {state.hideBalances ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="text-[29px] sm:text-[32px] font-bold tracking-tight tabular-nums leading-none flex items-baseline gap-1.5">
                <span className="font-semibold">₱</span>
                <span>
                  {state.hideBalances ? '••••••' : formatCurrency(currentMeta.amount, true)}
                </span>
              </div>

              <button
                type="button"
                onClick={currentMeta.onCta}
                className="bg-white text-[#0066CC] hover:bg-[#F0F7FF] text-[13px] font-bold px-4 py-2 rounded-full shadow-sm active:scale-95 transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                {currentMeta.ctaLabel}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 8-Icon Quick Actions White Card */}
      <div className="px-4 mt-3">
        <div className="bg-white rounded-2xl border border-[#EBF0F7] shadow-[0_6px_22px_rgba(15,39,68,0.06)] px-2 py-5 grid grid-cols-4 gap-y-5">
          {quickActions.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="flex flex-col items-center justify-start gap-1.5 min-h-[68px] px-1 group cursor-pointer active:scale-95 transition-transform"
            >
              <div className="flex items-center justify-center h-10">{item.icon}</div>
              <span className="text-[11.5px] font-medium text-[#1E3557] leading-tight text-center group-hover:text-[#0066CC]">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Explore the App */}
      <div className="mt-6 px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[18px] font-extrabold text-[#0B2240] tracking-tight">
            Explore the App
          </h2>
          <button
            type="button"
            onClick={() => onOpenModal({ type: 'viewall' })}
            className="text-[14px] font-bold text-[#0066CC] hover:underline cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-5 gap-1">
          {exploreItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="relative flex flex-col items-center justify-start pt-2 pb-1 group cursor-pointer active:scale-95 transition-transform"
            >
              {item.badge && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 bg-[#C81E1E] text-white text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap shadow-sm">
                  {item.badge}
                </span>
              )}
              <div className="flex items-center justify-center h-12">{item.icon}</div>
              <span className="text-[11.5px] font-medium text-[#1E3557] mt-1 whitespace-nowrap group-hover:text-[#0066CC]">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Promo Carousel */}
      <div
        ref={carouselRef}
        className="mt-5 flex gap-3 overflow-x-auto no-scrollbar px-4 snap-x snap-mandatory"
      >
        {/* Left Card */}
        <button
          type="button"
          onClick={() => onOpenModal({ type: 'merryg' })}
          className="snap-start shrink-0 w-[135px] text-left group cursor-pointer"
        >
          <div className="h-[152px] rounded-2xl bg-gradient-to-br from-[#6B0D1D] via-[#4A0815] to-[#23030A] p-3 relative overflow-hidden flex flex-col justify-between shadow-sm">
            <div className="text-white/80 text-[10px] font-semibold">Merry G</div>
            <div className="self-end">
              <GiftBoxGraphic className="w-14 h-14 -mr-2 -mb-1" />
            </div>
            <div className="text-white font-extrabold text-[13px] leading-tight">
              Share holiday gifts!
            </div>
          </div>
          <div className="mt-2">
            <div className="text-[13px] font-bold text-[#0052B4] truncate">Merry G Hits!</div>
            <div className="text-[11.5px] text-[#5B6B82] truncate">Send festive angpao</div>
          </div>
        </button>

        {/* Main Center Promo Card (Shake Everyday) */}
        <button
          type="button"
          onClick={() => onOpenModal({ type: 'shake' })}
          className="snap-center shrink-0 w-[295px] text-left group cursor-pointer"
        >
          <div className="h-[152px] rounded-2xl bg-[radial-gradient(circle_at_72%_45%,#8F152B_0%,#5B0B1B_62%,#3B0510_100%)] p-4 relative overflow-hidden flex flex-col justify-between shadow-md">
            {/* Left Copy */}
            <div className="relative z-10 max-w-[148px]">
              <div className="text-white font-black text-[18px] leading-[1.08] tracking-tight italic">
                SHAKE
                <br />
                EVERYDAY
              </div>
              <div className="text-white/95 font-bold text-[9.5px] tracking-wide mt-1 uppercase">
                FOR A CHANCE TO WIN!
              </div>
            </div>

            <div className="relative z-10 text-[6.5px] text-white/65 leading-tight max-w-[190px]">
              Terms &amp; conditions apply. Per DTI Fair Trade Permit No. FTEB-205251 Series of 2025.
            </div>

            {/* Right Visual Collage: Phone, Car badge, Red Ornament ₱100K, Gift */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-2 bottom-2 w-[142px]"
            >
              {/* Tilted Smartphone */}
              <div className="absolute right-4 top-2 w-[74px] h-[126px] rounded-[14px] bg-gradient-to-b from-[#007DFE] to-[#004EB3] border-[3px] border-[#1A2942] rotate-[10deg] shadow-lg overflow-hidden flex flex-col items-center justify-center p-1.5">
                <div className="w-7 h-1 rounded-full bg-white/30 mb-1.5" />
                <div className="bg-white rounded-md px-1.5 py-0.5 text-[7px] font-black text-[#0052B4] tracking-tight mb-1">
                  BYD
                </div>
                <div className="text-[7px] text-white/90 font-bold text-center leading-tight">
                  HYBRID CAR
                </div>
              </div>

              {/* Floating ₱10 voucher chips */}
              <div className="absolute left-0 top-5 bg-[#4DA3FF] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded shadow -rotate-12">
                ₱10
              </div>
              <div className="absolute right-1 bottom-2 bg-[#4DA3FF] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded shadow rotate-12">
                ₱10
              </div>

              {/* Red Christmas Bauble ₱100K */}
              <div className="absolute right-0 top-[44px] w-[54px] h-[54px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#E0243C,#7D0A1B)] border border-white/25 shadow-lg flex flex-col items-center justify-center text-white text-center leading-none p-1">
                <span className="text-[6.5px] font-bold uppercase opacity-90">UP TO</span>
                <span className="text-[11px] font-black tracking-tight mt-0.5">₱100K</span>
                <span className="text-[5.5px] font-bold uppercase opacity-90 mt-0.5">GCASH CREDITS</span>
              </div>

              {/* Snowflake */}
              <div className="absolute right-1 top-3 text-white/80 text-[13px]">❄</div>

              {/* Gift box bottom */}
              <GiftBoxGraphic className="absolute left-2 -bottom-2 w-12 h-12" />
            </div>
          </div>

          <div className="mt-2">
            <div className="text-[13.5px] font-bold text-[#0052B4] group-hover:underline">
              Shake to win big prizes!
            </div>
            <div className="text-[12px] text-[#5B6B82]">
              May chance manalo ng BYD, ₱100K &amp; more!
            </div>
          </div>
        </button>

        {/* Right Card */}
        <button
          type="button"
          onClick={() => onOpenModal({ type: 'send' })}
          className="snap-start shrink-0 w-[160px] text-left group cursor-pointer"
        >
          <div className="h-[152px] rounded-2xl bg-gradient-to-br from-[#6B0D1D] to-[#3B0510] p-4 flex flex-col justify-between shadow-sm">
            <div className="text-white/90 text-[11px] font-bold uppercase tracking-wider">
              Express Send
            </div>
            <div className="text-white font-extrabold text-[15px] leading-snug">
              Win a brand new car!
            </div>
          </div>
          <div className="mt-2">
            <div className="text-[13.5px] font-bold text-[#0052B4] truncate">
              Win a brand new ride!
            </div>
            <div className="text-[12px] text-[#5B6B82] truncate">Every send earns entries</div>
          </div>
        </button>
      </div>
    </div>
  );
};
