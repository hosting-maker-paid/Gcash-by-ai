import React, { useState } from 'react';
import { ArrowDownLeft, Bell, CheckCheck, Tag } from 'lucide-react';
import { InboxNotification } from '../types';

interface InboxViewProps {
  messages: InboxNotification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
}

export const InboxView: React.FC<InboxViewProps> = ({
  messages,
  onMarkRead,
  onMarkAllRead,
}) => {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const unreadCount = messages.filter((m) => m.unread).length;
  const visibleMessages = filter === 'unread' ? messages.filter((m) => m.unread) : messages;

  const renderIcon = (type: InboxNotification['type']) => {
    if (type === 'cashin') {
      return (
        <div className="w-10 h-10 rounded-full bg-[#E8F8F0] text-[#0E946E] flex items-center justify-center shrink-0">
          <ArrowDownLeft className="w-5 h-5" />
        </div>
      );
    }
    if (type === 'promo') {
      return (
        <div className="w-10 h-10 rounded-full bg-[#EAF3FF] text-[#0066CC] flex items-center justify-center shrink-0">
          <Tag className="w-4 h-4" />
        </div>
      );
    }
    return (
      <div className="w-10 h-10 rounded-full bg-[#FEF4E6] text-[#D97706] flex items-center justify-center shrink-0">
        <Bell className="w-4 h-4" />
      </div>
    );
  };

  return (
    <div className="bg-[#F5F8FD] min-h-full pb-8">
      {/* Blue Inbox Header */}
      <div className="bg-[#007DFE] px-5 pt-6 pb-5 text-white">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-[22px] font-extrabold tracking-tight leading-tight">Inbox</h1>
            <p className="text-[13px] text-white/85 mt-0.5">
              {unreadCount} unread {unreadCount === 1 ? 'notification' : 'notifications'}
            </p>
          </div>

          <button
            type="button"
            onClick={onMarkAllRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-1.5 bg-white/20 hover:bg-white/25 disabled:opacity-60 text-white text-[12.5px] font-semibold px-3.5 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap"
          >
            <CheckCheck className="w-4 h-4" />
            <span>Mark all read</span>
          </button>
        </div>

        <div className="flex items-center gap-2.5 mt-5">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
              filter === 'all'
                ? 'bg-white text-[#0066CC] shadow-sm'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            All ({messages.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`px-4 py-1.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
              filter === 'unread'
                ? 'bg-white text-[#0066CC] shadow-sm'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </div>

      {/* Notification Cards */}
      <div className="px-4 pt-4 space-y-3">
        {visibleMessages.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E6ECF4] p-8 text-center">
            <p className="text-[15px] font-bold text-[#0F2744]">No unread notifications</p>
            <p className="text-[13px] text-[#64748B] mt-1">
              You are all caught up on your wallet updates.
            </p>
          </div>
        ) : (
          visibleMessages.map((msg) => (
            <button
              key={msg.id}
              type="button"
              onClick={() => onMarkRead(msg.id)}
              className={`w-full text-left bg-white rounded-2xl border p-4 shadow-[0_2px_10px_rgba(15,39,68,0.03)] transition-all cursor-pointer ${
                msg.unread ? 'border-[#CFE3FA] hover:border-[#007DFE]/50' : 'border-[#E6ECF4]'
              }`}
            >
              <div className="flex items-start gap-3.5">
                {renderIcon(msg.type)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[15px] font-bold text-[#0F2744] leading-snug">
                      {msg.title}
                    </h3>
                    <span className="text-[12px] text-[#8E9BAE] whitespace-nowrap shrink-0">
                      {msg.timestamp}
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[#55657B] leading-relaxed mt-1.5">
                    {msg.body}
                  </p>
                  {msg.ref && (
                    <div className="mt-2 font-mono-num text-[12px] font-semibold text-[#0066CC]">
                      Ref: {msg.ref}
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};
