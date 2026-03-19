import React, { useEffect, useRef } from 'react';
import { useChat } from '../context/ChatContext';
import { File as FileIcon } from 'lucide-react';

const ChatArea: React.FC = () => {
  const { messages, getUser } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div style={{
      flex: 1,
      overflowY: 'auto',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }}>
      {messages.length === 0 ? (
        <div style={{
          display: 'flex',
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-tertiary)',
          fontSize: '14px'
        }}>
          まだメッセージはありません。会話を始めましょう！
        </div>
      ) : (
        messages.map((message) => {
          const user = getUser(message.userId);
          if (!user) return null;

          const date = new Date(message.timestamp);
          const timeString = isNaN(date.getTime()) ? '' : date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

          return (
            <div 
              key={message.id}
              className="animate-fade-in"
              style={{
                display: 'flex',
                gap: '12px',
                padding: '8px 16px',
                margin: '0 -16px',
                borderRadius: 'var(--radius-md)',
                transition: 'background-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-surface)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <img 
                src={user.avatar} 
                alt={user.name} 
                style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '15px' }}>{user.name}</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{timeString}</span>
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.5', whiteSpace: 'pre-wrap' }}>
                  {message.content}
                </div>
                {message.fileUrl && (
                  <div style={{ marginTop: '8px' }}>
                    {message.fileName?.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                      <img 
                        src={message.fileUrl} 
                        alt={message.fileName} 
                        style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: 'var(--radius-md)', objectFit: 'contain' }}
                        onLoad={scrollToBottom}
                      />
                    ) : (
                      <a 
                        href={message.fileUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '8px', 
                          padding: '12px', 
                          backgroundColor: 'var(--bg-input)', 
                          borderRadius: 'var(--radius-md)', 
                          textDecoration: 'none',
                          color: 'var(--text-primary)',
                          width: 'fit-content',
                          border: '1px solid var(--border-color)'
                        }}
                      >
                        <FileIcon size={20} style={{ color: 'var(--text-tertiary)' }} />
                        <span style={{ fontSize: '14px', fontWeight: 500 }}>{message.fileName || 'Attachment'}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatArea;
