import React from 'react';

export function GCashLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="17.5" cy="20" r="13.5" fill="#007DFE" />
      <path
        d="M23.2 15.8C21.8 14.3 19.8 13.4 17.5 13.4C13.8 13.4 10.9 16.3 10.9 20C10.9 23.7 13.8 26.6 17.5 26.6C20.9 26.6 23.4 24.4 23.8 21.3H17.8V18.8H26.4C26.5 19.3 26.6 19.8 26.6 20.4C26.6 25.5 22.8 29.2 17.5 29.2C12.3 29.2 8.2 25.1 8.2 20C8.2 14.9 12.3 10.8 17.5 10.8C20.5 10.8 23.1 12 24.9 14L23.2 15.8Z"
        fill="white"
      />
      <path
        d="M32.4 14.4C34.1 16 35.1 17.9 35.1 20C35.1 22.1 34.1 24 32.4 25.6"
        stroke="#4BA3FF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M35.5 11.8C37.9 14 39.2 16.9 39.2 20C39.2 23.1 37.9 26 35.5 28.2"
        stroke="#8AC4FF"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SendIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <line x1="4" y1="15" x2="10" y2="15" stroke="#5EA9FF" strokeWidth="2" strokeLinecap="round" />
      <line x1="2" y1="20" x2="10" y2="20" stroke="#5EA9FF" strokeWidth="2" strokeLinecap="round" />
      <line x1="5" y1="25" x2="10" y2="25" stroke="#5EA9FF" strokeWidth="2" strokeLinecap="round" />
      <rect x="12" y="11" width="23" height="18" rx="3" stroke="#0066CC" strokeWidth="2.2" fill="white" />
      <text
        x="23.5"
        y="24.5"
        textAnchor="middle"
        fill="#0066CC"
        fontSize="12.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        ₱
      </text>
    </svg>
  );
}

export function LoadIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="11" y="6" width="16" height="28" rx="3" stroke="#0066CC" strokeWidth="2.2" fill="white" />
      <line x1="16.5" y1="30" x2="21.5" y2="30" stroke="#0066CC" strokeWidth="2" strokeLinecap="round" />
      <text
        x="17"
        y="23"
        textAnchor="middle"
        fill="#0066CC"
        fontSize="12"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        ₱
      </text>
      <path d="M33 19H23" stroke="#0066CC" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M26.5 15.5L23 19L26.5 22.5" stroke="#0066CC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TransferIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M20 7L7 14.5H33L20 7Z" stroke="#0066CC" strokeWidth="2.2" strokeLinejoin="round" fill="white" />
      <line x1="11.5" y1="15.5" x2="11.5" y2="29" stroke="#0066CC" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="17" y1="15.5" x2="17" y2="29" stroke="#0066CC" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="23" y1="15.5" x2="23" y2="29" stroke="#0066CC" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="28.5" y1="15.5" x2="28.5" y2="29" stroke="#0066CC" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="7" y1="30.5" x2="33" y2="30.5" stroke="#0066CC" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function BillsIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M11 8C11 6.89543 11.8954 6 13 6H28C29.1046 6 30 6.89543 30 8V33L26.5 30.5L23.5 33L20.5 30.5L17.5 33L14.5 30.5L11 33V8Z"
        stroke="#0066CC"
        strokeWidth="2.1"
        strokeLinejoin="round"
        fill="white"
      />
      <circle cx="11.5" cy="13" r="4.5" fill="#007DFE" />
      <path d="M9.6 13L10.9 14.3L13.5 11.7" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <text
        x="24.5"
        y="16"
        textAnchor="middle"
        fill="#0066CC"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        ₱
      </text>
      <line x1="15.5" y1="21" x2="26" y2="21" stroke="#5EA9FF" strokeWidth="2" strokeLinecap="round" />
      <line x1="15.5" y1="25.5" x2="23.5" y2="25.5" stroke="#5EA9FF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function GStocksIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="14" stroke="#85B9F5" strokeWidth="2.2" fill="#EDF5FF" />
      <path
        d="M18 11C19.2 12.2 21.5 13 21.2 15.2C20.9 17.4 17.5 18 17 20.3C16.5 22.5 19.5 23.8 19 26.8C18.6 28.8 16.5 29.8 15.5 30.5"
        stroke="#B8D8FA"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M10 24L16.5 17.5L21 21.5L29.5 13" stroke="#0066CC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24.5 13H29.5V18" stroke="#0066CC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CardsIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="10" width="21" height="14" rx="2.5" stroke="#0066CC" strokeWidth="2.1" fill="white" />
      <rect x="12" y="15" width="22" height="15" rx="2.5" stroke="#0066CC" strokeWidth="2.1" fill="white" />
      <circle cx="17.5" cy="21" r="2.6" stroke="#0066CC" strokeWidth="1.5" />
      <line x1="16" y1="26" x2="29" y2="26" stroke="#5EA9FF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function NoSignalPayIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="9" y="7" width="16" height="26" rx="3" stroke="#0066CC" strokeWidth="2.2" fill="white" />
      <text
        x="17"
        y="24"
        textAnchor="middle"
        fill="#0066CC"
        fontSize="12"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        ₱
      </text>
      <path d="M28.5 15.5C30.2 17.2 30.2 22.8 28.5 24.5" stroke="#5EA9FF" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M32 12.5C34.8 15.5 34.8 24.5 32 27.5" stroke="#5EA9FF" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function CommuteIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M8 14V9.5C8 8.67 8.67 8 9.5 8H14" stroke="#5EA9FF" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M26 8H30.5C31.33 8 32 8.67 32 9.5V14" stroke="#5EA9FF" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M8 26V30.5C8 31.33 8.67 32 9.5 32H14" stroke="#5EA9FF" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M26 32H30.5C31.33 32 32 31.33 32 30.5V26" stroke="#5EA9FF" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="13" y="12" width="14" height="14" rx="2.5" stroke="#0052B4" strokeWidth="2.2" fill="white" />
      <line x1="13" y1="20" x2="27" y2="20" stroke="#0052B4" strokeWidth="1.8" />
      <circle cx="16.5" cy="23" r="1.2" fill="#0052B4" />
      <circle cx="23.5" cy="23" r="1.2" fill="#0052B4" />
      <line x1="15.5" y1="26.5" x2="15.5" y2="28.5" stroke="#0052B4" strokeWidth="2" strokeLinecap="round" />
      <line x1="24.5" y1="26.5" x2="24.5" y2="28.5" stroke="#0052B4" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MerryGIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="merryGrad" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#A91D34" />
          <stop offset="100%" stopColor="#5C0918" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill="url(#merryGrad)" />
      {/* Gift box */}
      <rect x="14" y="21" width="20" height="14" rx="2" fill="#F8FAFC" />
      <rect x="12.5" y="17.5" width="23" height="5" rx="1.5" fill="#FFFFFF" />
      <rect x="22" y="17.5" width="4" height="17.5" fill="#C92A3E" />
      <rect x="14" y="24.5" width="20" height="3.2" fill="#C92A3E" />
      <path d="M24 17.5C21.5 14 17 13.8 17.5 16.5C18 18.2 21.5 18 24 17.5Z" fill="#E1364C" />
      <path d="M24 17.5C26.5 14 31 13.8 30.5 16.5C30 18.2 26.5 18 24 17.5Z" fill="#E1364C" />
      <circle cx="11" cy="14" r="1.2" fill="#FDE68A" />
      <circle cx="37" cy="16" r="1" fill="#FDE68A" />
    </svg>
  );
}

export function GSaveExploreIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="21" cy="14" r="6" fill="#0066CC" />
      <text
        x="21"
        y="17.5"
        textAnchor="middle"
        fill="white"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        ₱
      </text>
      <path
        d="M14 25C14 20.5 18 18 24.5 18C31 18 35 21 35 26C35 28.5 34 30.8 32 32.3V36H28V33.6C26.8 33.9 25.6 34 24.5 34C23.1 34 21.8 33.8 20.6 33.4V36H16.6V31.5C15.1 30.1 14 27.9 14 25Z"
        stroke="#0066CC"
        strokeWidth="2.3"
        strokeLinejoin="round"
        fill="white"
      />
      <path d="M35 24.5H38V28.5H34.5" stroke="#0066CC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5 23.5C11 23 10 21 11.5 19.5" stroke="#0066CC" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="30" cy="24" r="1.4" fill="#0066CC" />
    </svg>
  );
}

export function GLoanExploreIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <line x1="7" y1="14" x2="14" y2="14" stroke="#85B9F5" strokeWidth="2" strokeLinecap="round" />
      <line x1="9" y1="18.5" x2="14" y2="18.5" stroke="#85B9F5" strokeWidth="2" strokeLinecap="round" />
      <line x1="7" y1="23" x2="14" y2="23" stroke="#85B9F5" strokeWidth="2" strokeLinecap="round" />
      <rect x="16" y="11" width="21" height="14" rx="2.5" stroke="#0066CC" strokeWidth="2.2" fill="white" />
      <text
        x="26.5"
        y="21.5"
        textAnchor="middle"
        fill="#0066CC"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        ₱
      </text>
      <path
        d="M9 32.5H20.5L26 30H35C36.2 30 37 31.2 36.2 32.3L31 37H14.5L9 35.5V32.5Z"
        stroke="#85B9F5"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="white"
      />
    </svg>
  );
}

export function GCryptoExploreIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="14.5" stroke="#0066CC" strokeWidth="3.2" strokeDasharray="38 8 18 8" strokeLinecap="round" />
      <circle cx="24" cy="24" r="9" stroke="#0066CC" strokeWidth="3.2" strokeDasharray="24 7 10 7" strokeLinecap="round" />
      <path d="M24 24H33" stroke="#0066CC" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="24" cy="24" r="2.8" fill="#0066CC" />
    </svg>
  );
}

export function GInsureExploreIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 10L12 15V24C12 31.5 17 37.5 24 40C31 37.5 36 31.5 36 24V15L24 10Z"
        stroke="#0066CC"
        strokeWidth="2.3"
        strokeLinejoin="round"
        fill="white"
      />
      <circle cx="24" cy="21" r="4" fill="#9BC9FA" />
      <path d="M17 32C18 28.5 20.8 27 24 27C27.2 27 30 28.5 31 32" fill="#9BC9FA" />
      <path d="M35 12H41M38 9V15" stroke="#0066CC" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function GiftBoxGraphic({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="56" rx="18" ry="4" fill="rgba(15, 39, 68, 0.12)" />
      <rect x="14" y="25" width="36" height="28" rx="3" fill="#F8F4EF" stroke="#E2D9CE" strokeWidth="1" />
      <rect x="11" y="19" width="42" height="9" rx="2.5" fill="#FFFFFF" stroke="#E2D9CE" strokeWidth="1" />
      <rect x="28" y="19" width="8" height="34" fill="#A91D2E" />
      <rect x="14" y="34" width="36" height="6" fill="#A91D2E" />
      <path d="M32 19C26.5 11 17 11 18.5 16.5C19.5 19.5 26 19.5 32 19Z" fill="#C4283B" />
      <path d="M32 19C37.5 11 47 11 45.5 16.5C44.5 19.5 38 19.5 32 19Z" fill="#C4283B" />
      <circle cx="32" cy="18.5" r="3.2" fill="#8C1423" />
    </svg>
  );
}

export function PhilippinesFlag({ className = 'w-6 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 18" className={className} aria-hidden="true">
      <rect width="28" height="9" fill="#0038A8" />
      <rect y="9" width="28" height="9" fill="#CE1126" />
      <polygon points="0,0 13,9 0,18" fill="#FFFFFF" />
      <circle cx="4.8" cy="9" r="2" fill="#FCD116" />
      <circle cx="2" cy="3.2" r="0.7" fill="#FCD116" />
      <circle cx="2" cy="14.8" r="0.7" fill="#FCD116" />
      <circle cx="10.2" cy="9" r="0.7" fill="#FCD116" />
    </svg>
  );
}
