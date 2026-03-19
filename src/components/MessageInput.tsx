import React, { useState, KeyboardEvent, useRef } from 'react';
import { useChat } from '../context/ChatContext';
import { Plus, Smile, Paperclip, Send, X, File as FileIcon } from 'lucide-react';

const MessageInput: React.FC = () => {
  const { activeChannel, sendMessage } = useChat();
  const [content, setContent] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (content.trim() || selectedFile) {
      sendMessage(content.trim(), selectedFile);
      setContent('');
      setSelectedFile(null);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!activeChannel) return null;

  return (
    <div style={{ padding: '0 24px 24px' }}>
      <div style={{
        backgroundColor: 'var(--bg-input)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '8px 12px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 'var(--shadow-sm)',
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
      }}
      tabIndex={0}
      onFocus={(e) => {
        e.currentTarget.style.borderColor = 'var(--text-tertiary)';
      }}
      onBlur={(e) => {
        e.currentTarget.style.borderColor = 'var(--border-color)';
      }}>
        
        {/* Formatting / Toolbar area mock */}
        <div style={{ display: 'flex', gap: '12px', paddingBottom: '8px', borderBottom: '1px solid var(--border-color-strong)' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: 'var(--bg-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text-secondary)' }}>B</span>
          </div>
          <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: 'var(--bg-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '12px', fontStyle: 'italic', color: 'var(--text-secondary)' }}>I</span>
          </div>
          <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: 'var(--bg-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'line-through' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>S</span>
          </div>
        </div>

        {/* Selected File Preview */}
        {selectedFile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', margin: '8px 0', width: 'fit-content' }}>
            <FileIcon size={16} style={{ color: 'var(--text-tertiary)' }} />
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {selectedFile.name}
            </span>
            <X 
              size={16} 
              style={{ cursor: 'pointer', color: 'var(--text-tertiary)' }} 
              onClick={() => setSelectedFile(null)}
            />
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'flex-start', paddingTop: '8px', gap: '8px' }}>
          <input
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`#${activeChannel.name} へ送信`}
            style={{
              flex: 1,
              backgroundColor: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary)',
              fontSize: '15px',
              minHeight: '24px'
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileSelect} 
              style={{ display: 'none' }} 
            />
            <Plus size={20} style={{ color: 'var(--text-tertiary)', cursor: 'pointer' }} className="hover:text-primary transition" onClick={() => fileInputRef.current?.click()} />
            <Smile size={20} style={{ color: 'var(--text-tertiary)', cursor: 'pointer' }} />
            <Paperclip size={18} style={{ color: 'var(--text-tertiary)', cursor: 'pointer' }} onClick={() => fileInputRef.current?.click()} />
          </div>
          <div 
            onClick={handleSend}
            style={{
              backgroundColor: (content.trim() || selectedFile) ? 'var(--status-online)' : 'var(--bg-surface)',
              color: (content.trim() || selectedFile) ? '#fff' : 'var(--text-tertiary)',
              padding: '6px 12px',
              borderRadius: 'var(--radius-md)',
              cursor: (content.trim() || selectedFile) ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s',
              fontSize: '13px',
              fontWeight: 600
            }}>
            <Send size={16} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default MessageInput;
