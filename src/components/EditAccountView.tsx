import React, { useState } from 'react';
import { Check, CheckCircle2, Plus, Trash2, UserPlus } from 'lucide-react';
import { ExpressContact, WalletAppState } from '../types';
import { formatCurrency, formatPhPhoneDisplay } from '../utils/format';
import { PhilippinesFlag } from './Icons';
import { SubPageHeader } from './SubPageHeader';

interface EditAccountViewProps {
  state: WalletAppState;
  onBack: () => void;
  onSaveChanges: (updates: {
    availableBalance: number;
    saveUp1Name: string;
    saveUp1Balance: number;
    saveUp2Name: string;
    saveUp2Balance: number;
    fullName: string;
    mobileNumber: string;
  }) => void;
  onAddContact: (name: string, phone: string) => void;
  onDeleteContact: (id: string) => void;
  onSimulateIncoming: (sender: string, amount: number) => void;
  onOpenInfo: () => void;
}

export const EditAccountView: React.FC<EditAccountViewProps> = ({
  state,
  onBack,
  onSaveChanges,
  onAddContact,
  onDeleteContact,
  onSimulateIncoming,
  onOpenInfo,
}) => {
  const [balanceStr, setBalanceStr] = useState(String(state.availableBalance));
  const [save1Name, setSave1Name] = useState(state.saveUp1.name);
  const [save1BalStr, setSave1BalStr] = useState(String(state.saveUp1.balance));
  const [save2Name, setSave2Name] = useState(state.saveUp2.name);
  const [save2BalStr, setSave2BalStr] = useState(String(state.saveUp2.balance));
  const [fullName, setFullName] = useState(state.fullName);
  const [mobileNumber, setMobileNumber] = useState(state.mobileNumber);

  // Express Send Contacts inputs
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');

  // Simulate Incoming Money inputs
  const [simSender, setSimSender] = useState('Carlo Mendoza');
  const [simAmountStr, setSimAmountStr] = useState('1500');

  const parsedBalance = Math.max(0, parseFloat(balanceStr) || 0);

  const handleQuickAddBalance = (delta: number) => {
    const next = Math.round((parsedBalance + delta) * 100) / 100;
    setBalanceStr(String(next));
  };

  const handleSubmitEditor = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveChanges({
      availableBalance: Math.max(0, parseFloat(balanceStr) || 0),
      saveUp1Name: save1Name.trim() || '#MySaveUp by BPI',
      saveUp1Balance: Math.max(0, parseFloat(save1BalStr) || 0),
      saveUp2Name: save2Name.trim() || 'GSave by CIMB',
      saveUp2Balance: Math.max(0, parseFloat(save2BalStr) || 0),
      fullName: fullName.trim() || 'Juan Dela Cruz',
      mobileNumber: mobileNumber.trim() || '0917 842 9301',
    });
  };

  const handleAddContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = contactName.trim();
    const cleanPhone = contactPhone.trim();
    if (!cleanName || !cleanPhone) return;
    onAddContact(cleanName, formatPhPhoneDisplay(cleanPhone));
    setContactName('');
    setContactPhone('');
  };

  const handleSimulateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(simAmountStr);
    if (!simSender.trim() || isNaN(amt) || amt <= 0) return;
    onSimulateIncoming(simSender.trim(), amt);
    setBalanceStr(String(Math.round((parsedBalance + amt) * 100) / 100));
  };

  return (
    <div className="bg-[#F5F8FD] min-h-full pb-12">
      <SubPageHeader title="Edit Money & Account" onBack={onBack} onInfo={onOpenInfo} />

      <div className="px-4 pt-4 space-y-5">
        {/* Card 1: Wallet Balance Editor */}
        <form
          onSubmit={handleSubmitEditor}
          className="bg-white rounded-2xl border border-[#E6ECF4] p-4 shadow-[0_2px_12px_rgba(15,39,68,0.03)]"
        >
          <div className="text-[11.5px] font-bold tracking-[0.08em] uppercase text-[#0052B4] mb-3">
            WALLET BALANCE EDITOR
          </div>

          <label className="block text-[12.5px] font-medium text-[#5B6B82] mb-1.5">
            Available Balance (₱)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={balanceStr}
            onChange={(e) => setBalanceStr(e.target.value)}
            className="w-full rounded-xl border border-[#DCE5F1] px-4 py-3 text-[22px] font-extrabold text-[#0F2744] tabular-nums focus:outline-none focus:border-[#007DFE]"
          />

          {/* Quick-Add Chips */}
          <div className="flex flex-wrap gap-2 mt-3">
            {[
              { label: '+₱500', val: 500 },
              { label: '+₱1,000', val: 1000 },
              { label: '+₱5,000', val: 5000 },
              { label: '+₱25,000', val: 25000 },
            ].map((chip) => (
              <button
                key={chip.val}
                type="button"
                onClick={() => handleQuickAddBalance(chip.val)}
                className="bg-[#EAF3FF] hover:bg-[#DCEBFE] text-[#0066CC] text-[12.5px] font-bold px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="mt-2.5 mb-4">
            <span className="inline-block bg-[#F1F5F9] text-[#55657B] text-[12.5px] font-bold tabular-nums px-3.5 py-1 rounded-full">
              ₱{formatCurrency(parsedBalance, true)}
            </span>
          </div>

          {/* 2-Column Save Up & Profile Inputs */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
                Save Up 1 Name
              </label>
              <input
                type="text"
                value={save1Name}
                onChange={(e) => setSave1Name(e.target.value)}
                className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 text-[13.5px] font-medium text-[#0F2744] focus:outline-none focus:border-[#007DFE]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
                Save Up 2 Name
              </label>
              <input
                type="text"
                value={save2Name}
                onChange={(e) => setSave2Name(e.target.value)}
                className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 text-[13.5px] font-medium text-[#0F2744] focus:outline-none focus:border-[#007DFE]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
                Balance (₱)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={save1BalStr}
                onChange={(e) => setSave1BalStr(e.target.value)}
                className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 text-[14px] font-bold text-[#0F2744] tabular-nums focus:outline-none focus:border-[#007DFE]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
                Balance (₱)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={save2BalStr}
                onChange={(e) => setSave2BalStr(e.target.value)}
                className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 text-[14px] font-bold text-[#0F2744] tabular-nums focus:outline-none focus:border-[#007DFE]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 text-[14px] font-medium text-[#0F2744] focus:outline-none focus:border-[#007DFE]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#5B6B82] mb-1">
                Mobile Number
              </label>
              <input
                type="text"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 font-mono-num text-[13.5px] font-medium text-[#0F2744] focus:outline-none focus:border-[#007DFE]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-4 w-full bg-[#007DFE] hover:bg-[#0068E0] text-white font-bold text-[14.5px] py-3 rounded-full flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-all cursor-pointer"
          >
            <Check className="w-4 h-4" strokeWidth={2.5} />
            <span>Save Changes</span>
          </button>
        </form>

        {/* Card 2: Express Send Contacts */}
        <div className="bg-white rounded-2xl border border-[#E6ECF4] p-4 shadow-[0_2px_12px_rgba(15,39,68,0.03)]">
          <div className="flex items-center gap-2 text-[11.5px] font-bold tracking-[0.08em] uppercase text-[#0052B4] mb-3.5">
            <UserPlus className="w-4 h-4" />
            <span>EXPRESS SEND CONTACTS</span>
          </div>

          <form onSubmit={handleAddContactSubmit} className="space-y-2.5">
            <input
              type="text"
              placeholder="Contact Name (e.g. Roger)"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 text-[13.5px] text-[#0F2744] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#007DFE]"
            />

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-xl border border-[#DCE5F1] px-2.5 py-2.5 bg-white shrink-0">
                <PhilippinesFlag className="w-5 h-3.5 rounded-[2px]" />
                <span className="text-[12.5px] font-semibold text-[#0F2744]">PH (+63)</span>
              </div>

              <input
                type="tel"
                placeholder="09XX XXX XXXX"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="flex-1 min-w-0 rounded-xl border border-[#DCE5F1] px-3 py-2.5 font-mono-num text-[13px] text-[#0F2744] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#007DFE]"
              />

              <button
                type="submit"
                className="bg-[#007DFE] hover:bg-[#0068E0] text-white text-[13px] font-bold px-4 py-2.5 rounded-xl shrink-0 transition-colors cursor-pointer"
              >
                Add
              </button>
            </div>
          </form>

          {/* Contacts List */}
          <div className="mt-4 divide-y divide-[#EEF2F7] border border-[#EEF2F7] rounded-xl overflow-hidden">
            {state.contacts.map((contact: ExpressContact) => (
              <div
                key={contact.id}
                className="flex items-center justify-between gap-3 px-3.5 py-3 bg-white"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <PhilippinesFlag className="w-5 h-3.5 rounded-[2px] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[14px] font-bold text-[#0F2744] truncate">
                      {contact.name}
                    </div>
                    <div className="font-mono-num text-[12px] text-[#64748B] mt-0.5">
                      {contact.phone}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onDeleteContact(contact.id)}
                  aria-label={`Remove ${contact.name}`}
                  className="p-2 text-[#94A3B8] hover:text-[#DC2626] rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: Simulate Incoming Money */}
        <form
          onSubmit={handleSimulateSubmit}
          className="bg-white rounded-2xl border border-[#E6ECF4] p-4 shadow-[0_2px_12px_rgba(15,39,68,0.03)]"
        >
          <div className="flex items-center gap-2 text-[11.5px] font-bold tracking-[0.08em] uppercase text-[#0C7A5B] mb-3.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>SIMULATE INCOMING MONEY</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              value={simSender}
              onChange={(e) => setSimSender(e.target.value)}
              placeholder="Sender Name"
              className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 text-[14px] font-medium text-[#0F2744] focus:outline-none focus:border-[#0E946E]"
            />
            <input
              type="number"
              step="0.01"
              min="1"
              value={simAmountStr}
              onChange={(e) => setSimAmountStr(e.target.value)}
              placeholder="Amount"
              className="w-full rounded-xl border border-[#DCE5F1] px-3.5 py-2.5 text-[14px] font-bold text-[#0F2744] tabular-nums focus:outline-none focus:border-[#0E946E]"
            />
          </div>

          <button
            type="submit"
            className="mt-3.5 w-full bg-[#0E946E] hover:bg-[#0B7D5C] text-white font-bold text-[14.5px] py-3 rounded-full flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.99] transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" strokeWidth={2.5} />
            <span>Receive Money Now</span>
          </button>
        </form>
      </div>
    </div>
  );
};
