import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  HelpCircle,
  QrCode,
  ShieldCheck,
  Sparkles,
  Store,
  X,
} from 'lucide-react';
import { ActiveModal, ExpressContact, RouteView, WalletAppState } from '../types';
import { formatCurrency } from '../utils/format';

interface ActionModalsProps {
  modal: ActiveModal;
  state: WalletAppState;
  onClose: () => void;
  onSendMoney: (recipient: string, phone: string, amount: number, message?: string) => void;
  onCashIn: (source: string, amount: number) => void;
  onBuyLoad: (mobile: string, promoLabel: string, amount: number) => void;
  onBankTransfer: (bankName: string, accountNo: string, amount: number) => void;
  onPayBill: (biller: string, accountNo: string, amount: number) => void;
  onQrPay: (merchantName: string, amount: number) => void;
  onGSaveTransfer: (bankKey: 'saveUp1' | 'saveUp2', direction: 'deposit' | 'withdraw', amount: number) => void;
  onInvest: (amount: number, fundName: string) => void;
  onBorrow: (amount: number) => void;
  onClaimShakePrize: (amount: number) => void;
  onNavigate: (route: RouteView) => void;
  onOpenModal: (modal: ActiveModal) => void;
  onShowToast: (msg: string) => void;
}

export const ActionModals: React.FC<ActionModalsProps> = ({
  modal,
  state,
  onClose,
  onSendMoney,
  onCashIn,
  onBuyLoad,
  onBankTransfer,
  onPayBill,
  onQrPay,
  onGSaveTransfer,
  onInvest,
  onBorrow,
  onClaimShakePrize,
  onNavigate,
  onOpenModal,
  onShowToast,
}) => {
  const [sendRecipient, setSendRecipient] = useState(
    modal?.type === 'send' && modal.preselectedContact
      ? modal.preselectedContact.name
      : state.contacts[0]?.name || 'Roger'
  );
  const [sendPhone, setSendPhone] = useState(
    modal?.type === 'send' && modal.preselectedContact
      ? modal.preselectedContact.phone
      : state.contacts[0]?.phone || '+63 917 554 1289'
  );
  const [sendAmount, setSendAmount] = useState('500');
  const [sendNote, setSendNote] = useState('');

  const [cashInSource, setCashInSource] = useState('BPI Online');
  const [cashInAmount, setCashInAmount] = useState('1000');

  const [loadMobile, setLoadMobile] = useState(state.mobileNumber);
  const [loadPromo, setLoadPromo] = useState('Go+99');
  const [loadAmount, setLoadAmount] = useState(99);

  const [transferBank, setTransferBank] = useState('BPI');
  const [transferAcct, setTransferAcct] = useState('1029 4481 92');
  const [transferAmount, setTransferAmount] = useState('1000');

  const [biller, setBiller] = useState('Meralco');
  const [billAcct, setBillAcct] = useState('4821 9031 22');
  const [billAmount, setBillAmount] = useState('1250');

  const [gsaveDir, setGsaveDir] = useState<'deposit' | 'withdraw'>('deposit');
  const [gsaveAmt, setGsaveAmt] = useState('500');

  const [investFund, setInvestFund] = useState('ATRAM Peso Money Market');
  const [investAmt, setInvestAmt] = useState('1000');

  const [loanAmt, setLoanAmt] = useState('5000');

  const [pin1, setPin1] = useState('');
  const [pin2, setPin2] = useState('');

  const [shakeClaimed, setShakeClaimed] = useState<number | null>(null);

  if (!modal) return null;

  const SheetWrapper: React.FC<{ title: string; children: React.ReactNode }> = ({
    title,
    children,
  }) => (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B1B32]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#EEF2F7]">
          <h3 className="text-[16.5px] font-extrabold text-[#0F2744]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full hover:bg-[#F1F5F9] flex items-center justify-center text-[#64748B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );

  // 1. Express Send
  if (modal.type === 'send') {
    const amt = parseFloat(sendAmount) || 0;
    const handleSend = (e: React.FormEvent) => {
      e.preventDefault();
      if (amt <= 0) return;
      if (amt > state.availableBalance) {
        onShowToast('Insufficient wallet balance');
        return;
      }
      onSendMoney(sendRecipient.trim() || 'Recipient', sendPhone.trim(), amt, sendNote.trim());
    };

    return (
      <SheetWrapper title="Express Send">
        <form onSubmit={handleSend} className="space-y-4">
          {state.contacts.length > 0 && (
            <div>
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B] mb-2">
                Express Send Contacts
              </div>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {state.contacts.map((c: ExpressContact) => {
                  const selected = sendPhone === c.phone;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSendRecipient(c.name);
                        setSendPhone(c.phone);
                      }}
                      className={`px-3 py-2 rounded-xl border text-left shrink-0 transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#007DFE] bg-[#EAF3FF] text-[#0052B4]'
                          : 'border-[#DCE5F1] bg-white text-[#0F2744]'
                      }`}
                    >
                      <div className="text-[12.5px] font-bold">{c.name}</div>
                      <div className="font-mono-num text-[11px] opacity-75">{c.phone}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
                Recipient Name
              </label>
              <input
                type="text"
                value={sendRecipient}
                onChange={(e) => setSendRecipient(e.target.value)}
                className="w-full rounded-xl border border-[#DCE5F1] px-3 py-2.5 text-[14px] font-medium text-[#0F2744]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
                Mobile Number
              </label>
              <input
                type="text"
                value={sendPhone}
                onChange={(e) => setSendPhone(e.target.value)}
                className="w-full rounded-xl border border-[#DCE5F1] px-3 py-2.5 font-mono-num text-[13px] text-[#0F2744]"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[12px] text-[#5B6B82] mb-1">
              <span>Amount (₱)</span>
              <span className="tabular-nums">
                Available: ₱{formatCurrency(state.availableBalance, true)}
              </span>
            </div>
            <input
              type="number"
              step="0.01"
              min="1"
              value={sendAmount}
              onChange={(e) => setSendAmount(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5F1] px-4 py-3 text-[20px] font-extrabold text-[#0F2744] tabular-nums"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
              Message (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Dinner share"
              value={sendNote}
              onChange={(e) => setSendNote(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 text-[13.5px] text-[#0F2744]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#007DFE] hover:bg-[#0068E0] text-white font-bold py-3.5 rounded-full shadow-sm cursor-pointer"
          >
            Send ₱{formatCurrency(amt, true)}
          </button>
        </form>
      </SheetWrapper>
    );
  }

  // 2. Cash In
  if (modal.type === 'cashin') {
    const amt = parseFloat(cashInAmount) || 0;
    return (
      <SheetWrapper title="Cash In to Wallet">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (amt <= 0) return;
            onCashIn(cashInSource, amt);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1.5">
              Select Cash In Channel
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['BPI Online', 'UnionBank', '7-Eleven CLiQQ', 'Instapay Bank'].map((src) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setCashInSource(src)}
                  className={`py-2.5 px-3 rounded-xl border text-[13px] font-bold transition-colors cursor-pointer ${
                    cashInSource === src
                      ? 'border-[#007DFE] bg-[#EAF3FF] text-[#0066CC]'
                      : 'border-[#DCE5F1] text-[#0F2744]'
                  }`}
                >
                  {src}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">Amount (₱)</label>
            <input
              type="number"
              step="0.01"
              min="1"
              value={cashInAmount}
              onChange={(e) => setCashInAmount(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5F1] px-4 py-3 text-[20px] font-extrabold text-[#0F2744] tabular-nums"
            />
            <div className="flex gap-2 mt-2">
              {[500, 1000, 2500, 5000].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setCashInAmount(String(v))}
                  className="bg-[#EAF3FF] text-[#0066CC] text-[12px] font-bold px-3 py-1 rounded-full cursor-pointer"
                >
                  ₱{v.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#007DFE] hover:bg-[#0068E0] text-white font-bold py-3.5 rounded-full shadow-sm cursor-pointer"
          >
            Cash In ₱{formatCurrency(amt, true)}
          </button>
        </form>
      </SheetWrapper>
    );
  }

  // 3. Buy Load
  if (modal.type === 'load') {
    const promos = [
      { label: 'Go50', desc: '5GB All-Access · 3 Days', price: 50 },
      { label: 'Go+99', desc: '8GB + 8GB Choice · 7 Days', price: 99 },
      { label: 'GoUNLI149', desc: 'Unli Calls & Texts + 3GB', price: 149 },
      { label: 'Regular 100', desc: 'Standard Prepaid Load', price: 100 },
    ];
    return (
      <SheetWrapper title="Buy Load">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (loadAmount > state.availableBalance) {
              onShowToast('Insufficient wallet balance');
              return;
            }
            onBuyLoad(loadMobile, loadPromo, loadAmount);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
              Mobile Number
            </label>
            <input
              type="text"
              value={loadMobile}
              onChange={(e) => setLoadMobile(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 font-mono-num text-[14px] font-semibold text-[#0F2744]"
            />
          </div>

          <div className="space-y-2">
            {promos.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setLoadPromo(p.label);
                  setLoadAmount(p.price);
                }}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-left cursor-pointer ${
                  loadPromo === p.label
                    ? 'border-[#007DFE] bg-[#EAF3FF]'
                    : 'border-[#DCE5F1] bg-white'
                }`}
              >
                <div>
                  <div className="text-[14px] font-bold text-[#0F2744]">{p.label}</div>
                  <div className="text-[12px] text-[#64748B]">{p.desc}</div>
                </div>
                <div className="text-[14px] font-extrabold text-[#0066CC] tabular-nums">
                  ₱{p.price}
                </div>
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="w-full bg-[#007DFE] hover:bg-[#0068E0] text-white font-bold py-3.5 rounded-full shadow-sm cursor-pointer"
          >
            Pay ₱{formatCurrency(loadAmount, true)}
          </button>
        </form>
      </SheetWrapper>
    );
  }

  // 4. Bank Transfer
  if (modal.type === 'transfer') {
    const amt = parseFloat(transferAmount) || 0;
    return (
      <SheetWrapper title="Bank Transfer (InstaPay)">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (amt <= 0) return;
            if (amt > state.availableBalance) {
              onShowToast('Insufficient wallet balance');
              return;
            }
            onBankTransfer(transferBank, transferAcct, amt);
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-3 gap-2">
            {['BPI', 'BDO', 'UnionBank', 'Metrobank', 'RCBC', 'Landbank'].map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setTransferBank(b)}
                className={`py-2 px-2 rounded-xl border text-[12.5px] font-bold cursor-pointer ${
                  transferBank === b
                    ? 'border-[#007DFE] bg-[#EAF3FF] text-[#0066CC]'
                    : 'border-[#DCE5F1] text-[#0F2744]'
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
              Account Number
            </label>
            <input
              type="text"
              value={transferAcct}
              onChange={(e) => setTransferAcct(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 font-mono-num text-[14px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">Amount (₱)</label>
            <input
              type="number"
              step="0.01"
              min="1"
              value={transferAmount}
              onChange={(e) => setTransferAmount(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5F1] px-4 py-3 text-[20px] font-extrabold tabular-nums"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#007DFE] hover:bg-[#0068E0] text-white font-bold py-3.5 rounded-full cursor-pointer"
          >
            Transfer ₱{formatCurrency(amt, true)}
          </button>
        </form>
      </SheetWrapper>
    );
  }

  // 5. Pay Bills
  if (modal.type === 'bills') {
    const amt = parseFloat(billAmount) || 0;
    return (
      <SheetWrapper title="Pay Bills">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (amt <= 0) return;
            if (amt > state.availableBalance) {
              onShowToast('Insufficient wallet balance');
              return;
            }
            onPayBill(biller, billAcct, amt);
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-2">
            {['Meralco', 'Maynilad', 'PLDT Home', 'Globe Fiber'].map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBiller(b)}
                className={`py-2.5 px-3 rounded-xl border text-[13px] font-bold cursor-pointer ${
                  biller === b
                    ? 'border-[#007DFE] bg-[#EAF3FF] text-[#0066CC]'
                    : 'border-[#DCE5F1] text-[#0F2744]'
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
              Account / Reference Number
            </label>
            <input
              type="text"
              value={billAcct}
              onChange={(e) => setBillAcct(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 font-mono-num text-[14px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">Amount (₱)</label>
            <input
              type="number"
              step="0.01"
              min="1"
              value={billAmount}
              onChange={(e) => setBillAmount(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5F1] px-4 py-3 text-[20px] font-extrabold tabular-nums"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#007DFE] hover:bg-[#0068E0] text-white font-bold py-3.5 rounded-full cursor-pointer"
          >
            Pay Bill ₱{formatCurrency(amt, true)}
          </button>
        </form>
      </SheetWrapper>
    );
  }

  // 6. QR Merchant Confirm
  if (modal.type === 'qr-confirm') {
    const { merchant } = modal;
    return (
      <SheetWrapper title="Confirm QR Ph Payment">
        <div className="space-y-4">
          <div className="flex items-center gap-3 bg-[#F4F7FC] p-4 rounded-2xl">
            <div className="w-12 h-12 rounded-full bg-[#007DFE]/15 text-[#0066CC] flex items-center justify-center shrink-0">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[16px] font-extrabold text-[#0F2744]">{merchant.name}</div>
              <div className="text-[12.5px] text-[#64748B]">{merchant.category} · QR Ph</div>
            </div>
          </div>

          <div className="flex items-center justify-between py-3 border-y border-[#EEF2F7]">
            <span className="text-[13.5px] text-[#64748B]">Amount Due</span>
            <span className="text-[22px] font-extrabold text-[#0F2744] tabular-nums">
              ₱{formatCurrency(merchant.amount, true)}
            </span>
          </div>

          <div className="flex items-center justify-between text-[12.5px] text-[#64748B]">
            <span>Wallet Balance</span>
            <span className="font-bold text-[#0F2744] tabular-nums">
              ₱{formatCurrency(state.availableBalance, true)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              if (merchant.amount > state.availableBalance) {
                onShowToast('Insufficient wallet balance');
                return;
              }
              onQrPay(merchant.name, merchant.amount);
            }}
            className="w-full bg-[#007DFE] hover:bg-[#0068E0] text-white font-bold py-3.5 rounded-full shadow-sm cursor-pointer"
          >
            Pay ₱{formatCurrency(merchant.amount, true)}
          </button>
        </div>
      </SheetWrapper>
    );
  }

  // 7. GSave Partner Bank Deposit / Withdraw
  if (modal.type === 'gsave-bank') {
    const bank = state[modal.bankKey];
    const amt = parseFloat(gsaveAmt) || 0;
    return (
      <SheetWrapper title={bank.name}>
        <div className="space-y-4">
          <div className="bg-[#EAF3FF] rounded-2xl p-4 flex items-center justify-between">
            <div>
              <div className="text-[12px] text-[#0052B4] font-semibold">Current Savings</div>
              <div className="text-[22px] font-extrabold text-[#0F2744] tabular-nums mt-0.5">
                PHP {formatCurrency(bank.balance, true)}
              </div>
            </div>
            <span className="text-[12px] font-bold text-[#0066CC]">{bank.interestRate}</span>
          </div>

          <div className="grid grid-cols-2 gap-2 bg-[#F1F5F9] p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setGsaveDir('deposit')}
              className={`py-2 rounded-lg text-[13px] font-bold cursor-pointer ${
                gsaveDir === 'deposit' ? 'bg-white text-[#0066CC] shadow-sm' : 'text-[#64748B]'
              }`}
            >
              Deposit from Wallet
            </button>
            <button
              type="button"
              onClick={() => setGsaveDir('withdraw')}
              className={`py-2 rounded-lg text-[13px] font-bold cursor-pointer ${
                gsaveDir === 'withdraw' ? 'bg-white text-[#0066CC] shadow-sm' : 'text-[#64748B]'
              }`}
            >
              Withdraw to Wallet
            </button>
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">Amount (₱)</label>
            <input
              type="number"
              step="0.01"
              min="1"
              value={gsaveAmt}
              onChange={(e) => setGsaveAmt(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5F1] px-4 py-3 text-[20px] font-extrabold tabular-nums"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              if (amt <= 0) return;
              if (gsaveDir === 'deposit' && amt > state.availableBalance) {
                onShowToast('Insufficient wallet balance');
                return;
              }
              if (gsaveDir === 'withdraw' && amt > bank.balance) {
                onShowToast('Insufficient savings balance');
                return;
              }
              onGSaveTransfer(modal.bankKey, gsaveDir, amt);
            }}
            className="w-full bg-[#007DFE] hover:bg-[#0068E0] text-white font-bold py-3.5 rounded-full cursor-pointer"
          >
            {gsaveDir === 'deposit' ? 'Deposit' : 'Withdraw'} ₱{formatCurrency(amt, true)}
          </button>
        </div>
      </SheetWrapper>
    );
  }

  // 8. Reset Card PIN
  if (modal.type === 'reset-pin') {
    return (
      <SheetWrapper title="Reset GCash Card PIN">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pin1.length !== 6 || pin1 !== pin2) {
              onShowToast('Enter matching 6-digit PINs');
              return;
            }
            onShowToast('GCash Card PIN updated');
            onClose();
          }}
          className="space-y-4"
        >
          <p className="text-[13px] text-[#64748B]">
            Set a new 6-digit PIN for ATM withdrawals and Visa card purchases.
          </p>
          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">New 6-Digit PIN</label>
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={pin1}
              onChange={(e) => setPin1(e.target.value.replace(/\D/g, ''))}
              placeholder="••••••"
              className="w-full rounded-xl border border-[#DCE5F1] px-4 py-3 font-mono-num text-[18px] tracking-[0.4em]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">Confirm PIN</label>
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={pin2}
              onChange={(e) => setPin2(e.target.value.replace(/\D/g, ''))}
              placeholder="••••••"
              className="w-full rounded-xl border border-[#DCE5F1] px-4 py-3 font-mono-num text-[18px] tracking-[0.4em]"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#007DFE] hover:bg-[#0068E0] text-white font-bold py-3.5 rounded-full cursor-pointer"
          >
            Update PIN
          </button>
        </form>
      </SheetWrapper>
    );
  }

  // 9. GStocks / Invest
  if (modal.type === 'gstocks') {
    const amt = parseFloat(investAmt) || 0;
    return (
      <SheetWrapper title="GInvest & GStocks PH">
        <div className="space-y-4">
          <div className="bg-[#EAF3FF] rounded-2xl p-4">
            <div className="text-[12px] font-semibold text-[#0052B4]">Total Invested Portfolio</div>
            <div className="text-[24px] font-extrabold text-[#0F2744] tabular-nums mt-0.5">
              ₱{formatCurrency(state.totalInvested, true)}
            </div>
          </div>

          <div className="space-y-2">
            {[
              { name: 'ATRAM Peso Money Market', ytd: '+4.82% YTD' },
              { name: 'PSEi Index Tracker Fund', ytd: '+9.15% YTD' },
              { name: 'Global Technology Feeder Fund', ytd: '+18.40% YTD' },
            ].map((f) => (
              <button
                key={f.name}
                type="button"
                onClick={() => setInvestFund(f.name)}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-left cursor-pointer ${
                  investFund === f.name ? 'border-[#007DFE] bg-[#EAF3FF]' : 'border-[#DCE5F1]'
                }`}
              >
                <span className="text-[13.5px] font-bold text-[#0F2744]">{f.name}</span>
                <span className="text-[12px] font-bold text-[#0E946E]">{f.ytd}</span>
              </button>
            ))}
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
              Investment Amount (₱)
            </label>
            <input
              type="number"
              step="100"
              min="50"
              value={investAmt}
              onChange={(e) => setInvestAmt(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5F1] px-4 py-3 text-[20px] font-extrabold tabular-nums"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              if (amt <= 0) return;
              if (amt > state.availableBalance) {
                onShowToast('Insufficient wallet balance');
                return;
              }
              onInvest(amt, investFund);
            }}
            className="w-full bg-[#007DFE] hover:bg-[#0068E0] text-white font-bold py-3.5 rounded-full cursor-pointer"
          >
            Buy Units · ₱{formatCurrency(amt, true)}
          </button>
        </div>
      </SheetWrapper>
    );
  }

  // 10. GLoan
  if (modal.type === 'gloan') {
    const amt = parseFloat(loanAmt) || 0;
    return (
      <SheetWrapper title="GLoan Credit">
        <div className="space-y-4">
          <div className="bg-[#007DFE] text-white rounded-2xl p-4">
            <div className="text-[11px] uppercase tracking-wider opacity-85">Available Credit Limit</div>
            <div className="text-[26px] font-extrabold tabular-nums mt-1">
              ₱{formatCurrency(state.gLoanCreditLimit, true)}
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
              Borrow Amount (₱)
            </label>
            <input
              type="number"
              step="500"
              min="1000"
              max={state.gLoanCreditLimit}
              value={loanAmt}
              onChange={(e) => setLoanAmt(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5F1] px-4 py-3 text-[20px] font-extrabold tabular-nums"
            />
          </div>

          <div className="rounded-xl bg-[#F4F7FC] p-3 text-[12.5px] text-[#55657B] space-y-1">
            <div className="flex justify-between">
              <span>Term</span>
              <span className="font-bold text-[#0F2744]">9 Months</span>
            </div>
            <div className="flex justify-between">
              <span>Monthly Interest</span>
              <span className="font-bold text-[#0F2744]">1.59%</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (amt <= 0 || amt > state.gLoanCreditLimit) {
                onShowToast('Enter an amount within your credit limit');
                return;
              }
              onBorrow(amt);
            }}
            className="w-full bg-[#007DFE] hover:bg-[#0068E0] text-white font-bold py-3.5 rounded-full cursor-pointer"
          >
            Disburse ₱{formatCurrency(amt, true)} to Wallet
          </button>
        </div>
      </SheetWrapper>
    );
  }

  // 11. Transaction Receipt
  if (modal.type === 'receipt') {
    const tx = modal.transaction;
    const isPos = tx.amount >= 0;
    return (
      <SheetWrapper title="Transaction Receipt">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#E6F9F0] text-[#0E946E] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <div>
            <div className="text-[13px] text-[#64748B]">{tx.title}</div>
            <div className="text-[28px] font-extrabold text-[#0F2744] tabular-nums mt-1">
              {isPos ? '+' : '-'}₱{formatCurrency(Math.abs(tx.amount), true)}
            </div>
          </div>

          <div className="bg-[#F4F7FC] rounded-2xl p-4 text-left space-y-2.5 text-[13px]">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Date &amp; Time</span>
              <span className="font-semibold text-[#0F2744]">
                {tx.group}, {tx.time}
              </span>
            </div>
            {tx.recipientOrSource && (
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">Details</span>
                <span className="font-semibold text-[#0F2744] text-right">
                  {tx.recipientOrSource}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#64748B]">Ref No.</span>
              <span className="font-mono-num font-bold text-[#0066CC]">{tx.referenceNo}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full bg-[#007DFE] text-white font-bold py-3 rounded-full cursor-pointer"
          >
            Done
          </button>
        </div>
      </SheetWrapper>
    );
  }

  // 12. Statement Export
  if (modal.type === 'statement') {
    const handleDownloadCsv = () => {
      const header = 'Group,Time,Description,Amount,ReferenceNo\n';
      const rows = state.transactions
        .map((t) => `"${t.group}","${t.time}","${t.title}",${t.amount},"${t.referenceNo}"`)
        .join('\n');
      const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'gcash-transaction-history.csv';
      a.click();
      URL.revokeObjectURL(url);
      onShowToast('Transaction History CSV downloaded');
      onClose();
    };
    return (
      <SheetWrapper title="Transaction History Statement">
        <div className="space-y-4">
          <p className="text-[13.5px] text-[#55657B]">
            Export your {state.transactions.length} recorded transactions as of Dec 10, 2026 in CSV
            format.
          </p>
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="w-full bg-[#007DFE] hover:bg-[#0068E0] text-white font-bold py-3.5 rounded-full flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Statement (CSV)</span>
          </button>
        </div>
      </SheetWrapper>
    );
  }

  // 13. Shake Everyday Promo
  if (modal.type === 'shake') {
    const handleShake = () => {
      const prizes = [10, 25, 50, 100];
      const won = prizes[Math.floor(Math.random() * prizes.length)];
      setShakeClaimed(won);
      onClaimShakePrize(won);
    };
    return (
      <SheetWrapper title="Merry G Shake Everyday">
        <div className="text-center space-y-4">
          <div className="rounded-2xl bg-[radial-gradient(circle_at_center,#8F152B,#4B0714)] text-white p-6">
            <Sparkles className="w-9 h-9 mx-auto text-[#FDE68A] mb-2" />
            <div className="text-[20px] font-black italic">SHAKE EVERYDAY!</div>
            <p className="text-[13px] text-white/85 mt-1">
              {shakeClaimed
                ? `Congrats! You won ₱${shakeClaimed}.00 GCash Credits!`
                : 'Tap below to shake and claim instant GCash holiday credits.'}
            </p>
          </div>
          {!shakeClaimed ? (
            <button
              type="button"
              onClick={handleShake}
              className="w-full bg-[#B91C1C] hover:bg-[#991B1B] text-white font-bold py-3.5 rounded-full cursor-pointer"
            >
              Shake Now
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="w-full bg-[#007DFE] text-white font-bold py-3.5 rounded-full cursor-pointer"
            >
              Awesome!
            </button>
          )}
        </div>
      </SheetWrapper>
    );
  }

  // 14. No Signal Pay / Commute / GCrypto / Merry G / Help / View All / Info
  if (modal.type === 'nosignal') {
    return (
      <SheetWrapper title="No Signal Pay">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#EAF3FF] text-[#0066CC]">
            <QrCode className="w-9 h-9" />
          </div>
          <p className="text-[13.5px] text-[#55657B]">
            Offline payment token ready for {state.fullName}. Present at supported merchants even
            with zero mobile data.
          </p>
          <div className="font-mono-num text-[18px] font-bold tracking-widest bg-[#F4F7FC] py-3 rounded-xl text-[#0F2744]">
            8841 2093 4412
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-[#007DFE] text-white font-bold py-3 rounded-full cursor-pointer"
          >
            Done
          </button>
        </div>
      </SheetWrapper>
    );
  }

  if (modal.type === 'commute') {
    return (
      <SheetWrapper title="Commute Pass">
        <div className="space-y-3">
          <div className="rounded-2xl bg-[#007DFE] text-white p-4">
            <div className="text-[12px] opacity-85">MRT / LRT / P2P QR Ticket</div>
            <div className="text-[20px] font-extrabold mt-1">Ready to Board</div>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('qr');
            }}
            className="w-full bg-[#007DFE] text-white font-bold py-3 rounded-full cursor-pointer"
          >
            Open QR Scanner
          </button>
        </div>
      </SheetWrapper>
    );
  }

  if (modal.type === 'gcrypto') {
    return (
      <SheetWrapper title="GCrypto">
        <div className="space-y-3">
          {[
            { symbol: 'BTC', name: 'Bitcoin', price: '₱5,410,200' },
            { symbol: 'ETH', name: 'Ethereum', price: '₱214,850' },
            { symbol: 'USDC', name: 'USD Coin', price: '₱58.40' },
          ].map((coin) => (
            <div
              key={coin.symbol}
              className="flex items-center justify-between p-3.5 rounded-xl border border-[#E6ECF4]"
            >
              <div>
                <div className="text-[14px] font-bold text-[#0F2744]">{coin.name}</div>
                <div className="text-[12px] text-[#64748B]">{coin.symbol}</div>
              </div>
              <div className="text-[14px] font-bold text-[#0066CC] tabular-nums">{coin.price}</div>
            </div>
          ))}
        </div>
      </SheetWrapper>
    );
  }

  if (modal.type === 'merryg') {
    return (
      <SheetWrapper title="Merry G Holiday Rewards">
        <div className="space-y-4 text-center">
          <p className="text-[13.5px] text-[#55657B]">
            Send holiday angpao via Express Send or Shake Everyday for a chance to win up to
            ₱100,000 GCash credits and a BYD car.
          </p>
          <button
            type="button"
            onClick={() => onOpenModal({ type: 'shake' })}
            className="w-full bg-[#007DFE] text-white font-bold py-3 rounded-full cursor-pointer"
          >
            Go to Shake Everyday
          </button>
        </div>
      </SheetWrapper>
    );
  }

  if (modal.type === 'viewall') {
    const services = [
      { label: 'Express Send', action: () => onOpenModal({ type: 'send' }) },
      { label: 'GSave', action: () => { onClose(); onNavigate('gsave'); } },
      { label: 'GCash Card', action: () => { onClose(); onNavigate('card'); } },
      { label: 'GInsure', action: () => { onClose(); onNavigate('ginsure'); } },
      { label: 'GLoan', action: () => onOpenModal({ type: 'gloan' }) },
      { label: 'GStocks PH', action: () => onOpenModal({ type: 'gstocks' }) },
      { label: 'Pay Bills', action: () => onOpenModal({ type: 'bills' }) },
      { label: 'Edit Wallet & Profile', action: () => { onClose(); onNavigate('edit-account'); } },
    ];
    return (
      <SheetWrapper title="All GCash Services">
        <div className="grid grid-cols-2 gap-2.5">
          {services.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={s.action}
              className="p-3.5 rounded-xl border border-[#E6ECF4] hover:border-[#007DFE] bg-[#F8FAFD] text-left text-[13.5px] font-bold text-[#0F2744] cursor-pointer"
            >
              {s.label}
            </button>
          ))}
        </div>
      </SheetWrapper>
    );
  }

  if (modal.type === 'help') {
    return (
      <SheetWrapper title="GCash Help Center">
        <div className="space-y-3 text-[13.5px] text-[#55657B]">
          <div className="flex items-start gap-2.5 bg-[#EAF3FF] p-3.5 rounded-xl text-[#0F2744]">
            <HelpCircle className="w-5 h-5 text-[#0066CC] shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">Need quick wallet adjustments?</div>
              <div className="text-[12.5px] text-[#55657B] mt-0.5">
                Go to Profile &rarr; Edit Money &amp; Profile Details to customize balances, partner
                savings, contacts, or simulate incoming transfers.
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2.5 bg-[#F4F7FC] p-3.5 rounded-xl">
            <ShieldCheck className="w-5 h-5 text-[#0E946E] shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-[#0F2744]">Account Status: Fully Verified</div>
              <div className="text-[12.5px] mt-0.5">
                Monthly Wallet Limit: ₱{formatCurrency(state.monthlyLimitMax, true)}
              </div>
            </div>
          </div>
        </div>
      </SheetWrapper>
    );
  }

  if (modal.type === 'info') {
    return (
      <SheetWrapper title={modal.title}>
        <p className="text-[14px] text-[#55657B] leading-relaxed">{modal.body}</p>
      </SheetWrapper>
    );
  }

  return null;
};
