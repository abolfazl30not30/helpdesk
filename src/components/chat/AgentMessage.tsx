'use client';

import { useState, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { HiThumbUp, HiThumbDown, HiOutlineDatabase } from 'react-icons/hi';
import { Button, Tooltip } from 'antd';
import type { ConversationMessage } from '@/src/types/chatUi';

interface AgentMessageProps {
  message: ConversationMessage;
}

export default function AgentMessage({ message }: AgentMessageProps) {
  const [showTime, setShowTime] = useState(false);

  const formatTime = (date: Date) => {
    const now = new Date();
    const messageDate = new Date(date);

    const isToday = messageDate.toDateString() === now.toDateString();
    const isYesterday = new Date(now.setDate(now.getDate() - 1)).toDateString() === messageDate.toDateString();

    const time = new Intl.DateTimeFormat('fa-IR', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);

    if (isToday) {
      return `امروز، ${time}`;
    } else if (isYesterday) {
      return `دیروز، ${time}`;
    } else {
      const dateStr = new Intl.DateTimeFormat('fa-IR', {
        month: 'long',
        day: 'numeric',
      }).format(date);
      return `${dateStr}، ${time}`;
    }
  };

  return (
    <div className="flex justify-start mb-6 animate-fade-in">
      <div className="max-w-[80%] lg:max-w-[70%]">
        <div
          className="relative group"
          onMouseEnter={() => setShowTime(true)}
          onMouseLeave={() => setShowTime(false)}
        >
          {/* Time shown above message on hover */}
          {showTime && (
            <div className="absolute -top-6 right-0 text-xs text-[#64748b] animate-fade-in whitespace-nowrap">
              {formatTime(message.timestamp)}
            </div>
          )}
          {/* Message content rendered as markdown */}
          <div className="text-[#1e293b] text-sm leading-relaxed mb-3 prose prose-sm prose-headings:text-[#0f172a] prose-strong:text-[#0f172a] prose-p:mb-3 prose-ul:mb-3 prose-ol:mb-3 prose-li:marker:text-[#0039b4]" dir="rtl">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({ children }: { children?: ReactNode }) => (
                  <p className="mb-3 leading-relaxed text-[#1e293b]">{children}</p>
                ),
                ul: ({ children }: { children?: ReactNode }) => (
                  <ul className="list-disc pr-4 space-y-1 text-[#1e293b]">{children}</ul>
                ),
                ol: ({ children }: { children?: ReactNode }) => (
                  <ol className="list-decimal pr-4 space-y-1 text-[#1e293b]">{children}</ol>
                ),
                code: ({
                  inline,
                  children,
                }: {
                  inline?: boolean;
                  children?: ReactNode;
                }) =>
                  inline ? (
                    <code className="bg-[#f1f5f9] px-1 py-0.5 rounded text-[#0f172a]">{children}</code>
                  ) : (
                    <pre className="bg-[#0f172a] text-white p-3 rounded-xl overflow-auto" dir="ltr">
                      <code>{children}</code>
                    </pre>
                  ),
                a: ({ children, href }: { children?: ReactNode; href?: string }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#2563eb] underline underline-offset-4"
                  >
                    {children}
                  </a>
                ),
                h2: ({ children }: { children?: ReactNode }) => (
                  <h2 className="text-base font-bold text-[#0f172a] mt-4 mb-2">{children}</h2>
                ),
                h3: ({ children }: { children?: ReactNode }) => (
                  <h3 className="text-sm font-bold text-[#0f172a] mt-3 mb-2">{children}</h3>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        </div>
        
        {/* Action Buttons with Tooltips */}
        <div className="flex gap-1.5">
          <Tooltip title="پسندیدم" placement="bottom">
            <Button
              type="text"
              icon={<HiThumbUp className="w-3.5 h-3.5" />}
              disabled
              className={`
                !flex !items-center !justify-center !w-7 !h-7 !rounded-lg
                !transition-all !duration-200
                !p-0 !bg-transparent !border-none !shadow-none !min-w-0
                !text-[#cbd5e1]
              `}
            />
          </Tooltip>
          <Tooltip title="نپسندیدم" placement="bottom">
            <Button
              type="text"
              icon={<HiThumbDown className="w-3.5 h-3.5" />}
              disabled
              className={`
                !flex !items-center !justify-center !w-7 !h-7 !rounded-lg
                !transition-all !duration-200
                !p-0 !bg-transparent !border-none !shadow-none !min-w-0
                !text-[#cbd5e1]
              `}
            />
          </Tooltip>
          <Tooltip title="بروزرسانی پایگاه دانش" placement="bottom">
            <Button
              type="text"
              icon={<HiOutlineDatabase className="w-3.5 h-3.5" />}
              disabled
              className="
                !flex !items-center !justify-center !w-7 !h-7 !rounded-lg
                !text-[#cbd5e1]
                !transition-all !duration-200
                !p-0 !border-none !shadow-none !min-w-0
              "
            />
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
