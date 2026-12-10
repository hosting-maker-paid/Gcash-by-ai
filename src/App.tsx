import React, { useEffect, useState } from 'react';
import { ActionModals } from './components/ActionModals';
import { BottomNav } from './components/BottomNav';
import { EditAccountView } from './components/EditAccountView';
import { GCashCardView } from './components/GCashCardView';
import { GInsureView } from './components/GInsureView';
import { GSaveView } from './components/GSaveView';
import { HomeView } from './components/HomeView';
import { InboxView } from './components/InboxView';
import { ProfileView } from './components/ProfileView';
import { QrPhView } from './components/QrPhView';
import { TransactionsView } from './components/TransactionsView';
import { INITIAL_STATE, QR_MERCHANTS, STORAGE_KEY } from './data/initialState';
import { ActiveModal, HomeTab, RouteView, WalletAppState } from './types';
import { formatCurrency, generateRefNo, getCurrentTimeLabel } from './utils/format';

function loadSavedState(): WalletAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<WalletAppState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      saveUp1: { ...INITIAL_STATE.saveUp1, ...(parsed.saveUp1 || {}) },
      saveUp2: { ...INITIAL_STATE.saveUp2, ...(parsed.saveUp2 || {}) },
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : INITIAL_STATE.contacts,
      transactions: Array.isArray(parsed.transactions)
        ? parsed.transactions
        : INITIAL_STATE.transactions,
      inbox: Array.isArray(parsed.inbox) ? parsed.inbox : INITIAL_STATE.inbox,
      policies: Array.isArray(parsed.policies) ? parsed.policies : INITIAL_STATE.policies,
    };
  } catch {
    return INITIAL_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<WalletAppState>(loadSavedState);
  const [route, setRoute] = useState<RouteView>('home');
  const [previousMainRoute, setPreviousMainRoute] = useState<RouteView>('home');
  const [homeTab, setHomeTab] = useState<HomeTab>('wallet');
  const [modal, setModal] = useState<ActiveModal>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota issues
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const navigate = (next: RouteView) => {
    const mainRoutes: RouteView[] = ['home', 'inbox', 'qr', 'transactions', 'profile'];
    if (mainRoutes.includes(route)) {
      setPreviousMainRoute(route);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const unreadCount = state.inbox.filter((m) => m.unread).length;
  const showBottomNav = ['home', 'inbox', 'qr', 'transactions', 'profile'].includes(route);

  const handleSendMoney = (
    recipient: string,
    phone: string,
    amount: number,
    message?: string
  ) => {
    const ref = generateRefNo();
    const time = getCurrentTimeLabel();
    const newBal = Math.max(0, Math.round((state.availableBalance - amount) * 100) / 100);

    setState((prev) => ({
      ...prev,
      availableBalance: newBal,
      monthlyLimitUsed: prev.monthlyLimitUsed + amount,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          group: 'Today',
          time,
          title: `Send Money to ${recipient}`,
          amount: -amount,
          referenceNo: ref,
          category: 'Express Send',
          recipientOrSource: `${recipient} (${phone})${message ? ` · "${message}"` : ''}`,
        },
        ...prev.transactions,
      ],
      inbox: [
        {
          id: `inb-${Date.now()}`,
          type: 'cashin',
          title: 'Express Send Successful',
          timestamp: `Today, ${time}`,
          body: `You sent ₱ ${formatCurrency(amount, true)} to ${recipient}. Your new balance is ₱ ${formatCurrency(newBal, true)}. Ref No: ${ref}.`,
          ref,
          unread: true,
        },
        ...prev.inbox,
      ],
    }));

    setModal(null);
    showToast(`Sent ₱${formatCurrency(amount, true)} to ${recipient}`);
  };

  const handleCashIn = (source: string, amount: number) => {
    const ref = generateRefNo();
    const time = getCurrentTimeLabel();
    const newBal = Math.round((state.availableBalance + amount) * 100) / 100;

    setState((prev) => ({
      ...prev,
      availableBalance: newBal,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          group: 'Today',
          time,
          title: `Cash In via ${source}`,
          amount,
          referenceNo: ref,
          category: 'Cash In',
          recipientOrSource: source,
        },
        ...prev.transactions,
      ],
      inbox: [
        {
          id: `inb-${Date.now()}`,
          type: 'cashin',
          title: 'Cash In Successful',
          timestamp: `Today, ${time}`,
          body: `You received ₱ ${formatCurrency(amount, true)} via ${source}. Your new balance is ₱ ${formatCurrency(newBal, true)}. Ref No: ${ref}.`,
          ref,
          unread: true,
        },
        ...prev.inbox,
      ],
    }));

    setModal(null);
    showToast(`Cashed in ₱${formatCurrency(amount, true)}`);
  };

  const handleBuyLoad = (mobile: string, promoLabel: string, amount: number) => {
    const ref = generateRefNo();
    const time = getCurrentTimeLabel();
    const newBal = Math.max(0, Math.round((state.availableBalance - amount) * 100) / 100);

    setState((prev) => ({
      ...prev,
      availableBalance: newBal,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          group: 'Today',
          time,
          title: `Buy Load (${promoLabel})`,
          amount: -amount,
          referenceNo: ref,
          category: 'Buy Load',
          recipientOrSource: mobile,
        },
        ...prev.transactions,
      ],
    }));

    setModal(null);
    showToast(`Loaded ${promoLabel} to ${mobile}`);
  };

  const handleBankTransfer = (bankName: string, accountNo: string, amount: number) => {
    const ref = generateRefNo();
    const time = getCurrentTimeLabel();
    const newBal = Math.max(0, Math.round((state.availableBalance - amount) * 100) / 100);

    setState((prev) => ({
      ...prev,
      availableBalance: newBal,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          group: 'Today',
          time,
          title: `Bank Transfer to ${bankName}`,
          amount: -amount,
          referenceNo: ref,
          category: 'InstaPay Transfer',
          recipientOrSource: `${bankName} · ${accountNo}`,
        },
        ...prev.transactions,
      ],
    }));

    setModal(null);
    showToast(`Transferred ₱${formatCurrency(amount, true)} to ${bankName}`);
  };

  const handlePayBill = (biller: string, accountNo: string, amount: number) => {
    const ref = generateRefNo();
    const time = getCurrentTimeLabel();
    const newBal = Math.max(0, Math.round((state.availableBalance - amount) * 100) / 100);

    setState((prev) => ({
      ...prev,
      availableBalance: newBal,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          group: 'Today',
          time,
          title: `${biller} Bill Payment`,
          amount: -amount,
          referenceNo: ref,
          category: 'Pay Bills',
          recipientOrSource: `${biller} (${accountNo})`,
        },
        ...prev.transactions,
      ],
    }));

    setModal(null);
    showToast(`Paid ${biller} ₱${formatCurrency(amount, true)}`);
  };

  const handleQrPay = (merchantName: string, amount: number) => {
    const ref = generateRefNo();
    const time = getCurrentTimeLabel();
    const newBal = Math.max(0, Math.round((state.availableBalance - amount) * 100) / 100);

    setState((prev) => ({
      ...prev,
      availableBalance: newBal,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          group: 'Today',
          time,
          title: `QR Ph Pay · ${merchantName}`,
          amount: -amount,
          referenceNo: ref,
          category: 'QR Ph Payment',
          recipientOrSource: merchantName,
        },
        ...prev.transactions,
      ],
      inbox: [
        {
          id: `inb-${Date.now()}`,
          type: 'cashin',
          title: 'QR Ph Payment Successful',
          timestamp: `Today, ${time}`,
          body: `You paid ₱ ${formatCurrency(amount, true)} to ${merchantName} via QR Ph. Ref No: ${ref}.`,
          ref,
          unread: true,
        },
        ...prev.inbox,
      ],
    }));

    setModal(null);
    showToast(`Paid ₱${formatCurrency(amount, true)} to ${merchantName}`);
  };

  const handleGSaveTransfer = (
    bankKey: 'saveUp1' | 'saveUp2',
    direction: 'deposit' | 'withdraw',
    amount: number
  ) => {
    const ref = generateRefNo();
    const time = getCurrentTimeLabel();
    const bankName = state[bankKey].name;
    const isDeposit = direction === 'deposit';

    setState((prev) => ({
      ...prev,
      availableBalance: Math.round(
        (prev.availableBalance + (isDeposit ? -amount : amount)) * 100
      ) / 100,
      [bankKey]: {
        ...prev[bankKey],
        balance: Math.round((prev[bankKey].balance + (isDeposit ? amount : -amount)) * 100) / 100,
      },
      transactions: [
        {
          id: `tx-${Date.now()}`,
          group: 'Today',
          time,
          title: `${isDeposit ? 'GSave Deposit' : 'GSave Withdraw'} · ${bankName}`,
          amount: isDeposit ? -amount : amount,
          referenceNo: ref,
          category: 'GSave',
          recipientOrSource: bankName,
        },
        ...prev.transactions,
      ],
    }));

    setModal(null);
    showToast(
      `${isDeposit ? 'Deposited' : 'Withdrew'} ₱${formatCurrency(amount, true)} (${bankName})`
    );
  };

  const handleInvest = (amount: number, fundName: string) => {
    const ref = generateRefNo();
    const time = getCurrentTimeLabel();

    setState((prev) => ({
      ...prev,
      availableBalance: Math.round((prev.availableBalance - amount) * 100) / 100,
      totalInvested: Math.round((prev.totalInvested + amount) * 100) / 100,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          group: 'Today',
          time,
          title: `GInvest · ${fundName}`,
          amount: -amount,
          referenceNo: ref,
          category: 'GInvest',
          recipientOrSource: fundName,
        },
        ...prev.transactions,
      ],
    }));

    setModal(null);
    showToast(`Invested ₱${formatCurrency(amount, true)}`);
  };

  const handleBorrow = (amount: number) => {
    const ref = generateRefNo();
    const time = getCurrentTimeLabel();

    setState((prev) => ({
      ...prev,
      availableBalance: Math.round((prev.availableBalance + amount) * 100) / 100,
      gLoanCreditLimit: Math.max(0, prev.gLoanCreditLimit - amount),
      transactions: [
        {
          id: `tx-${Date.now()}`,
          group: 'Today',
          time,
          title: 'GLoan Disbursement',
          amount,
          referenceNo: ref,
          category: 'GLoan',
          recipientOrSource: 'GCash GLoan',
        },
        ...prev.transactions,
      ],
    }));

    setModal(null);
    showToast(`Disbursed ₱${formatCurrency(amount, true)} to wallet`);
  };

  const handleClaimShakePrize = (amount: number) => {
    const ref = generateRefNo();
    const time = getCurrentTimeLabel();
    setState((prev) => ({
      ...prev,
      availableBalance: Math.round((prev.availableBalance + amount) * 100) / 100,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          group: 'Today',
          time,
          title: 'Merry G Shake Everyday Prize',
          amount,
          referenceNo: ref,
          category: 'Promo Credit',
          recipientOrSource: 'Merry G Rewards',
        },
        ...prev.transactions,
      ],
    }));
  };

  const handleActivatePolicy = (policyId: string) => {
    const target = state.policies.find((p) => p.id === policyId);
    if (!target || target.active) return;
    if (target.price > state.availableBalance) {
      showToast('Insufficient wallet balance');
      return;
    }

    const ref = generateRefNo();
    const time = getCurrentTimeLabel();

    setState((prev) => ({
      ...prev,
      availableBalance: Math.round((prev.availableBalance - target.price) * 100) / 100,
      policies: prev.policies.map((p) => (p.id === policyId ? { ...p, active: true } : p)),
      transactions: [
        {
          id: `tx-${Date.now()}`,
          group: 'Today',
          time,
          title: `GInsure · ${target.title}`,
          amount: -target.price,
          referenceNo: ref,
          category: 'GInsure',
          recipientOrSource: target.provider,
        },
        ...prev.transactions,
      ],
    }));

    showToast(`${target.title} activated`);
  };

  const handleSimulateIncoming = (sender: string, amount: number) => {
    const ref = generateRefNo();
    const time = getCurrentTimeLabel();
    const newBal = Math.round((state.availableBalance + amount) * 100) / 100;

    setState((prev) => ({
      ...prev,
      availableBalance: newBal,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          group: 'Today',
          time,
          title: `Received from ${sender}`,
          amount,
          referenceNo: ref,
          category: 'Incoming Transfer',
          recipientOrSource: sender,
        },
        ...prev.transactions,
      ],
      inbox: [
        {
          id: `inb-${Date.now()}`,
          type: 'cashin',
          title: 'Money Received',
          timestamp: `Today, ${time}`,
          body: `You received ₱ ${formatCurrency(amount, true)} from ${sender}. Your new balance is ₱ ${formatCurrency(newBal, true)}. Ref No: ${ref}.`,
          ref,
          unread: true,
        },
        ...prev.inbox,
      ],
    }));

    showToast(`Received ₱${formatCurrency(amount, true)} from ${sender}`);
  };

  return (
    <div className="min-h-dvh w-full bg-[#E6EDF6] flex justify-center">
      {/* Mobile-first app frame matching the screenshots identically */}
      <div className="relative w-full max-w-[440px] min-h-dvh bg-[#F5F8FD] shadow-[0_0_40px_rgba(15,39,68,0.1)] flex flex-col">
        <main className="flex-1">
          {route === 'home' && (
            <HomeView
              state={state}
              activeTab={homeTab}
              onTabChange={setHomeTab}
              onToggleHideBalances={() =>
                setState((prev) => ({ ...prev, hideBalances: !prev.hideBalances }))
              }
              onNavigate={navigate}
              onOpenModal={setModal}
            />
          )}

          {route === 'inbox' && (
            <InboxView
              messages={state.inbox}
              onMarkRead={(id) =>
                setState((prev) => ({
                  ...prev,
                  inbox: prev.inbox.map((m) => (m.id === id ? { ...m, unread: false } : m)),
                }))
              }
              onMarkAllRead={() =>
                setState((prev) => ({
                  ...prev,
                  inbox: prev.inbox.map((m) => ({ ...m, unread: false })),
                }))
              }
            />
          )}

          {route === 'qr' && (
            <QrPhView
              fullName={state.fullName}
              mobileNumber={state.mobileNumber}
              merchants={QR_MERCHANTS}
              onSelectMerchant={(merchant) => setModal({ type: 'qr-confirm', merchant })}
              onCopySuccess={showToast}
            />
          )}

          {route === 'transactions' && (
            <TransactionsView
              transactions={state.transactions}
              onSelectTransaction={(tx) => setModal({ type: 'receipt', transaction: tx })}
              onOpenStatement={() => setModal({ type: 'statement' })}
            />
          )}

          {route === 'profile' && <ProfileView state={state} onNavigate={navigate} />}

          {route === 'gsave' && (
            <GSaveView
              saveUp1={state.saveUp1}
              saveUp2={state.saveUp2}
              onBack={() => navigate(previousMainRoute)}
              onSelectBank={(bankKey) => setModal({ type: 'gsave-bank', bankKey })}
              onOpenInfo={() =>
                setModal({
                  type: 'info',
                  title: 'About GSave',
                  body: 'Earn up to 4.5% interest p.a. with PDIC-insured partner banks (#MySaveUp by BPI and GSave by CIMB) with zero maintaining balance.',
                })
              }
            />
          )}

          {route === 'card' && (
            <GCashCardView
              cardStatus={state.cardStatus}
              virtualCardNumber={state.virtualCardNumber}
              onBack={() => navigate(previousMainRoute)}
              onToggleLock={() =>
                setState((prev) => {
                  const next = prev.cardStatus === 'Locked' ? 'Active' : 'Locked';
                  showToast(`GCash Card ${next}`);
                  return { ...prev, cardStatus: next };
                })
              }
              onToggleDeactivate={() =>
                setState((prev) => {
                  const next = prev.cardStatus === 'Deactivated' ? 'Active' : 'Deactivated';
                  showToast(`GCash Card ${next}`);
                  return { ...prev, cardStatus: next };
                })
              }
              onResetPin={() => setModal({ type: 'reset-pin' })}
              onCopyCardNumber={() => showToast('Virtual Account Number copied')}
              onOpenInfo={() =>
                setModal({
                  type: 'info',
                  title: 'GCash Visa Card',
                  body: 'Use your GCash Visa Card for tap-to-pay retail checkouts, online shopping, and ATM withdrawals nationwide and abroad.',
                })
              }
            />
          )}

          {route === 'ginsure' && (
            <GInsureView
              policies={state.policies}
              onBack={() => navigate(previousMainRoute)}
              onActivatePolicy={handleActivatePolicy}
              onOpenInfo={() =>
                setModal({
                  type: 'info',
                  title: 'GInsure Protection',
                  body: 'Protect your health, family, and mobile device with affordable micro-insurance plans billed directly from your GCash wallet.',
                })
              }
            />
          )}

          {route === 'edit-account' && (
            <EditAccountView
              state={state}
              onBack={() => navigate('profile')}
              onSaveChanges={(updates) => {
                setState((prev) => ({
                  ...prev,
                  availableBalance: updates.availableBalance,
                  fullName: updates.fullName,
                  mobileNumber: updates.mobileNumber,
                  saveUp1: {
                    ...prev.saveUp1,
                    name: updates.saveUp1Name,
                    balance: updates.saveUp1Balance,
                  },
                  saveUp2: {
                    ...prev.saveUp2,
                    name: updates.saveUp2Name,
                    balance: updates.saveUp2Balance,
                  },
                }));
                showToast('Wallet & account details saved');
              }}
              onAddContact={(name, phone) => {
                setState((prev) => ({
                  ...prev,
                  contacts: [
                    ...prev.contacts,
                    { id: `c-${Date.now()}`, name, phone },
                  ],
                }));
                showToast(`Added ${name} to Express Send Contacts`);
              }}
              onDeleteContact={(id) => {
                setState((prev) => ({
                  ...prev,
                  contacts: prev.contacts.filter((c) => c.id !== id),
                }));
                showToast('Contact removed');
              }}
              onSimulateIncoming={handleSimulateIncoming}
              onOpenInfo={() =>
                setModal({
                  type: 'info',
                  title: 'Edit Money & Account',
                  body: 'Customize your wallet balance, partner bank savings, display name, Express Send contacts, or simulate incoming transfers instantly.',
                })
              }
            />
          )}
        </main>

        {showBottomNav && (
          <BottomNav activeRoute={route} unreadCount={unreadCount} onNavigate={navigate} />
        )}

        {/* Toast Banner */}
        {toast && (
          <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#0F2744] text-white text-[13px] font-semibold px-4 py-2.5 rounded-full shadow-lg whitespace-nowrap">
            {toast}
          </div>
        )}

        <ActionModals
          modal={modal}
          state={state}
          onClose={() => setModal(null)}
          onSendMoney={handleSendMoney}
          onCashIn={handleCashIn}
          onBuyLoad={handleBuyLoad}
          onBankTransfer={handleBankTransfer}
          onPayBill={handlePayBill}
          onQrPay={handleQrPay}
          onGSaveTransfer={handleGSaveTransfer}
          onInvest={handleInvest}
          onBorrow={handleBorrow}
          onClaimShakePrize={handleClaimShakePrize}
          onNavigate={navigate}
          onOpenModal={setModal}
          onShowToast={showToast}
        />
      </div>
    </div>
  );
}
