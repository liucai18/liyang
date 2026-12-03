import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Appointment, Conversation, ThemeMode } from '../types';
import { Icon, SafeImage } from './Common';

interface MessagesViewProps {
  theme: ThemeMode;
  appointments: Appointment[];
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (convId: string | null) => void;
  onSendMessage: (convId: string, text: string) => void;
  onOpenPet: (petId: string) => void;
  onConfirmAppointment: (aptId: string) => void;
  onShowToast: (msg: string) => void;
}

export const MessagesView: React.FC<MessagesViewProps> = ({
  theme,
  appointments,
  conversations,
  activeConversationId,
  onSelectConversation,
  onSendMessage,
  onOpenPet,
  onConfirmAppointment,
  onShowToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedApt, setSelectedApt] = useState<Appointment | null>(null);
  const [draft, setDraft] = useState('');

  const filteredConversations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.lastMessage.toLowerCase().includes(q) ||
        c.searchKeywords.toLowerCase().includes(q)
    );
  }, [conversations, searchQuery]);

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeConversationId) || null,
    [conversations, activeConversationId]
  );

  const messageListRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  }, [activeConversation?.id, activeConversation?.messages.length]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConversation || !draft.trim()) return;
    onSendMessage(activeConversation.id, draft.trim());
    setDraft('');
  };

  return (
    <div className="flex flex-col w-full gap-5">
      {/* Main list & desktop split chat container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left pane: Search + Appointments + Conversation List (hidden on mobile when a chat is open) */}
        <div
          className={`lg:col-span-5 flex flex-col gap-5 ${
            activeConversation ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Search Input */}
          <div className="relative flex items-center w-full">
            <Icon
              name="search"
              className="absolute left-4 text-on-surface-variant text-[20px] pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索救助站、救助人或聊天记录"
              aria-label="搜索救助站、救助人或聊天记录"
              className="w-full h-12 pl-11 pr-10 rounded-2xl bg-surface-container-low text-on-surface placeholder:text-outline text-[14px] focus:outline-none focus:bg-surface-container-lowest focus:shadow-[0_8px_24px_rgba(45,37,32,0.08)] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="清空搜索"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 p-1 text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <Icon name="close" className="text-[18px]" />
              </button>
            )}
          </div>

          {/* Upcoming Appointments */}
          <section className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Icon
                  name="event_available"
                  filled
                  className="text-accent-action text-[18px]"
                />
                <h2 className="text-[15px] font-semibold text-on-surface">
                  待见面预约
                </h2>
              </div>
              <span className="text-[11px] font-medium text-on-surface-variant bg-secondary-container px-2.5 py-0.5 rounded-full tabular-nums">
                {appointments.length} 项行程
              </span>
            </div>

            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5 lg:mx-0 lg:px-0">
              {appointments.map((apt) => (
                <button
                  key={apt.id}
                  type="button"
                  onClick={() => setSelectedApt(apt)}
                  className={`shrink-0 w-[82%] max-w-[300px] p-4 rounded-2xl flex items-center gap-3 text-left active:scale-[0.98] transition-transform cursor-pointer ${
                    apt.isConfirmed
                      ? 'bg-surface-container-lowest shadow-[var(--shadow-card)]'
                      : 'bg-surface-container-low shadow-[0_6px_20px_rgba(45,37,32,0.04)]'
                  }`}
                >
                  <SafeImage
                    src={apt.petThumb}
                    alt={apt.petName}
                    fallbackLabel={apt.petName}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex flex-col min-w-0 flex-1 gap-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-medium shrink-0 tabular-nums ${
                          apt.isConfirmed
                            ? 'bg-primary-fixed text-on-primary-fixed-variant'
                            : 'bg-secondary-container text-on-secondary-container'
                        }`}
                      >
                        {apt.timeBadge}
                      </span>
                      <span
                        className={`text-[11px] font-medium truncate ${
                          apt.isConfirmed ? 'text-tertiary' : 'text-on-surface-variant'
                        }`}
                      >
                        {apt.statusText}
                      </span>
                    </div>
                    <p className="text-[15px] font-semibold text-on-surface truncate">
                      {apt.title}
                    </p>
                    <p className="text-[12px] text-on-surface-variant truncate">
                      {apt.subtitle}
                    </p>
                  </div>
                  <Icon name="chevron_right" className="text-outline text-[20px] shrink-0" />
                </button>
              ))}
            </div>
          </section>

          {/* All Conversations */}
          <section className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-on-surface">全部消息</h2>
              <span className="text-[11px] text-outline">按时间排序</span>
            </div>

            {filteredConversations.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 px-4 text-center gap-2 rounded-2xl bg-surface-container-lowest shadow-[var(--shadow-card)]">
                <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-outline">
                  <Icon name="pets" className="text-[28px]" />
                </div>
                <p className="text-[15px] font-semibold text-on-surface">
                  没有找到相关对话
                </p>
                <p className="text-[13px] text-on-surface-variant">
                  试试搜索救助站名称或宠物昵称吧
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredConversations.map((conv) => {
                  const isActive = conv.id === activeConversation?.id;
                  const avatarSrc =
                    theme === 'warm' ? conv.avatarWarm : conv.avatarNature;
                  return (
                    <button
                      key={conv.id}
                      type="button"
                      onClick={() => onSelectConversation(conv.id)}
                      className={`w-full p-4 rounded-2xl flex items-center gap-3.5 text-left active:scale-[0.99] transition-all cursor-pointer ${
                        conv.isSystem
                          ? 'bg-surface-container-low'
                          : 'bg-surface-container-lowest shadow-[var(--shadow-card)]'
                      } ${isActive ? 'ring-2 ring-accent-action' : ''}`}
                    >
                      {conv.isSystem ? (
                        <div className="w-14 h-14 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                          <Icon
                            name="notifications_active"
                            filled
                            className="text-primary text-[26px]"
                          />
                        </div>
                      ) : (
                        <div className="relative shrink-0">
                          <SafeImage
                            src={avatarSrc}
                            alt={conv.title}
                            fallbackLabel={conv.title.slice(0, 2)}
                            className="w-14 h-14 rounded-full object-cover"
                          />
                          {conv.unreadCount > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-accent-action shadow-[0_2px_6px_rgba(255,126,95,0.45)]" />
                          )}
                        </div>
                      )}

                      <div className="flex flex-col min-w-0 flex-1 gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-[15px] font-semibold text-on-surface truncate">
                              {conv.title}
                            </span>
                            {conv.verified && (
                              <Icon
                                name="verified"
                                filled
                                className="text-tertiary text-[16px] shrink-0"
                              />
                            )}
                            {conv.tag && (
                              <span
                                className={`px-2 py-0.5 rounded-full text-[11px] font-medium shrink-0 ${
                                  conv.tagVariant === 'system'
                                    ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                                    : 'bg-secondary-container text-on-secondary-container'
                                }`}
                              >
                                {conv.tag}
                              </span>
                            )}
                          </div>
                          <span
                            className={`text-[11px] font-medium shrink-0 ${
                              conv.unreadCount > 0 ? 'text-primary' : 'text-outline'
                            }`}
                          >
                            {conv.timeLabel}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={`text-[14px] truncate ${
                              conv.unreadCount > 0
                                ? 'text-on-surface font-medium'
                                : 'text-on-surface-variant'
                            }`}
                          >
                            {conv.lastMessage}
                          </p>
                          {conv.unreadCount > 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-accent-action text-on-primary text-[11px] font-semibold shrink-0 tabular-nums">
                              {conv.unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Right pane: Interactive Chat Thread */}
        <div
          className={`lg:col-span-7 ${
            activeConversation ? 'flex' : 'hidden lg:flex'
          } flex-col bg-surface-container-lowest rounded-3xl shadow-[var(--shadow-card)] overflow-hidden min-h-[520px] lg:min-h-[600px]`}
        >
          {activeConversation ? (
            <>
              {/* Chat Header */}
              <div className="px-4 py-3.5 border-b border-outline-variant/20 flex items-center justify-between gap-3 bg-surface-container-low/50">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    aria-label="返回消息列表"
                    onClick={() => onSelectConversation(null)}
                    className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer shrink-0"
                  >
                    <Icon name="arrow_back_ios_new" className="text-[18px]" />
                  </button>
                  {activeConversation.isSystem ? (
                    <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                      <Icon
                        name="notifications_active"
                        filled
                        className="text-primary text-[20px]"
                      />
                    </div>
                  ) : (
                    <SafeImage
                      src={
                        theme === 'warm'
                          ? activeConversation.avatarWarm
                          : activeConversation.avatarNature
                      }
                      alt={activeConversation.title}
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <h3 className="text-[15px] font-semibold text-on-surface truncate">
                        {activeConversation.title}
                      </h3>
                      {activeConversation.verified && (
                        <Icon
                          name="verified"
                          filled
                          className="text-tertiary text-[15px] shrink-0"
                        />
                      )}
                    </div>
                    <p className="text-[11px] text-on-surface-variant truncate">
                      {activeConversation.isSystem
                        ? '官方领养服务通知'
                        : '在线 · 欢迎咨询宠物近况与见面预约'}
                    </p>
                  </div>
                </div>

                {activeConversation.petId && (
                  <button
                    type="button"
                    onClick={() => onOpenPet(activeConversation.petId!)}
                    className="px-3.5 py-2 rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold shrink-0 hover:opacity-90 cursor-pointer whitespace-nowrap"
                  >
                    查看宠物
                  </button>
                )}
              </div>

              {/* Message List */}
              <div
                ref={messageListRef}
                className="flex-1 p-4 md:p-5 flex flex-col gap-3.5 overflow-y-auto max-h-[420px]"
              >
                {activeConversation.messages.map((msg) => {
                  if (msg.sender === 'system') {
                    return (
                      <div key={msg.id} className="flex flex-col items-center gap-1 my-1">
                        <span className="text-[11px] text-outline tabular-nums">
                          {msg.timestamp}
                        </span>
                        <div className="max-w-[85%] rounded-2xl bg-surface-container-low px-4 py-3 text-[13px] text-on-surface-variant text-center">
                          {msg.text}
                        </div>
                      </div>
                    );
                  }

                  const isMe = msg.sender === 'me';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        isMe ? 'items-end' : 'items-start'
                      } gap-1`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed ${
                          isMe
                            ? 'bg-accent-action text-on-primary rounded-br-sm'
                            : 'bg-surface-container-low text-on-surface rounded-bl-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[11px] text-outline px-1 tabular-nums">
                        {msg.timestamp}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Quick replies + Input */}
              {!activeConversation.isSystem ? (
                <div className="p-3.5 border-t border-outline-variant/20 bg-surface-container-low/40 flex flex-col gap-2.5">
                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                    {[
                      '这周六下午方便看它吗？',
                      '需要提前准备什么证件？',
                      '平时喂食习惯是什么？',
                    ].map((quickText) => (
                      <button
                        key={quickText}
                        type="button"
                        onClick={() => onSendMessage(activeConversation.id, quickText)}
                        className="shrink-0 px-3 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant/30 text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                      >
                        {quickText}
                      </button>
                    ))}
                  </div>
                  <form onSubmit={handleSend} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="输入想咨询救助站的问题..."
                      className="flex-1 h-11 px-4 rounded-full bg-surface-container-lowest border border-outline-variant/30 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-accent-action/40"
                    />
                    <button
                      type="submit"
                      disabled={!draft.trim()}
                      aria-label="发送消息"
                      className="h-11 px-5 rounded-full bg-accent-action text-on-primary text-sm font-semibold disabled:opacity-45 transition-opacity cursor-pointer shrink-0 flex items-center gap-1"
                    >
                      <span>发送</span>
                      <Icon name="send" className="text-[16px]" />
                    </button>
                  </form>
                </div>
              ) : (
                <div className="p-4 border-t border-outline-variant/20 text-center text-xs text-on-surface-variant bg-surface-container-low/40">
                  系统通知仅作进度提醒，如需咨询请联系对应救助站
                </div>
              )}
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center gap-3">
              <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <Icon name="chat_bubble" filled className="text-[30px]" />
              </div>
              <h3 className="text-[17px] font-semibold text-on-surface">
                选择左侧对话开始沟通
              </h3>
              <p className="text-[13px] text-on-surface-variant max-w-xs">
                点击任意救助站或救助人卡片即可查看聊天历史、预约线下见面或发送消息。
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Appointment Detail Modal */}
      {selectedApt && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setSelectedApt(null)}
        >
          <div
            className="w-full sm:max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-6 shadow-xl flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-on-surface">见面预约详情</h3>
              <button
                type="button"
                aria-label="关闭"
                onClick={() => setSelectedApt(null)}
                className="w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-surface-container-low">
              <SafeImage
                src={selectedApt.petThumb}
                alt={selectedApt.petName}
                className="w-14 h-14 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[16px] font-semibold text-on-surface">
                  {selectedApt.title}
                </p>
                <p className="text-[13px] text-on-surface-variant">
                  {selectedApt.timeBadge} · {selectedApt.statusText}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 text-[13px] text-on-surface-variant">
              <div className="flex items-start gap-2">
                <Icon name="location_on" className="text-[18px] text-accent-action shrink-0" />
                <span>地点：{selectedApt.location}</span>
              </div>
              <div className="flex items-start gap-2">
                <Icon name="info" className="text-[18px] text-accent-action shrink-0" />
                <span>注意事项：{selectedApt.notes}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  onOpenPet(selectedApt.petId);
                  setSelectedApt(null);
                }}
                className="flex-1 h-11 rounded-full bg-secondary-container text-on-secondary-container text-sm font-semibold cursor-pointer"
              >
                查看「{selectedApt.petName}」
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!selectedApt.isConfirmed) {
                    onConfirmAppointment(selectedApt.id);
                    onShowToast('已确认准时赴约');
                  } else {
                    onShowToast('预约已确认，记得准时前往哦');
                  }
                  setSelectedApt(null);
                }}
                className="flex-1 h-11 rounded-full bg-accent-action text-on-primary text-sm font-semibold cursor-pointer"
              >
                {selectedApt.isConfirmed ? '知道了' : '确认赴约'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
