export type RouteView =
  | 'home'
  | 'inbox'
  | 'qr'
  | 'transactions'
  | 'profile'
  | 'gsave'
  | 'card'
  | 'ginsure'
  | 'edit-account';

export type HomeTab = 'wallet' | 'save' | 'borrow' | 'invest';

export type CardStatus = 'Active' | 'Locked' | 'Deactivated';

export interface SaveUpAccount {
  id: string;
  badge?: string;
  name: string;
  balance: number;
  interestRate: string;
}

export interface ExpressContact {
  id: string;
  name: string;
  phone: string; // e.g., "+63 917 554 1289"
}

export interface TransactionItem {
  id: string;
  group: 'Today' | 'Yesterday' | 'Earlier';
  time: string;
  title: string;
  amount: number; // positive for credit, negative for debit
  referenceNo: string;
  category?: string;
  recipientOrSource?: string;
}

export interface InboxNotification {
  id: string;
  type: 'cashin' | 'promo' | 'interest';
  title: string;
  timestamp: string;
  body: string;
  ref?: string;
  unread: boolean;
}

export interface InsurancePolicy {
  id: string;
  title: string;
  provider: string;
  coverage: string;
  price: number;
  active: boolean;
}

export interface MerchantQR {
  id: string;
  name: string;
  category: string;
  amount: number;
}

export interface WalletAppState {
  fullName: string;
  mobileNumber: string;
  availableBalance: number;
  hideBalances: boolean;
  saveUp1: SaveUpAccount;
  saveUp2: SaveUpAccount;
  gLoanCreditLimit: number;
  totalInvested: number;
  monthlyLimitUsed: number;
  monthlyLimitMax: number;
  cardStatus: CardStatus;
  virtualCardNumber: string;
  contacts: ExpressContact[];
  transactions: TransactionItem[];
  inbox: InboxNotification[];
  policies: InsurancePolicy[];
}

export type ActiveModal =
  | null
  | { type: 'send'; preselectedContact?: ExpressContact }
  | { type: 'cashin' }
  | { type: 'load' }
  | { type: 'transfer' }
  | { type: 'bills' }
  | { type: 'gstocks' }
  | { type: 'nosignal' }
  | { type: 'commute' }
  | { type: 'gloan' }
  | { type: 'gcrypto' }
  | { type: 'merryg' }
  | { type: 'shake' }
  | { type: 'help' }
  | { type: 'viewall' }
  | { type: 'receipt'; transaction: TransactionItem }
  | { type: 'statement' }
  | { type: 'qr-confirm'; merchant: MerchantQR }
  | { type: 'gsave-bank'; bankKey: 'saveUp1' | 'saveUp2' }
  | { type: 'reset-pin' }
  | { type: 'info'; title: string; body: string };
