import React from 'react';
import { useChat } from '../context/ChatContext';
import { Hash, Search, Bell, HelpCircle } from 'lucide-react';

const Header: React.FC = () => {
  const { activeChannel } = useChat();

  return (
    <div style={{
      height: '60px',
      backgroundColor: 'var(--bg-main)',
      borderBottom: '1px solid var(--border-color)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      flexShrink: 0
    }}>
      {/* Channel Info */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Hash size={20} style={{ color: 'var(--text-secondary)' }} />
          <h2 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
            {activeChannel?.name || 'チャンネルを選択'}
          </h2>
        </div>
        {activeChannel?.description && (
          <span style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '2px' }}>
            {activeChannel.description}
          </span>
        )}
      </div>

      {/* Global Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '4px 12px',
          width: '300px',
          transition: 'border-color 0.2s'
        }}>
          <Search size={16} color="var(--text-tertiary)" />
          <input 
            type="text" 
            placeholder="検索..." 
            style={{
              backgroundColor: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary)',
              padding: '4px 8px',
              width: '100%',
              fontSize: '14px'
            }}
          />
        </div>
        
        <Bell size={20} style={{ color: 'var(--text-secondary)', cursor: 'pointer' }} />
        <HelpCircle size={20} style={{ color: 'var(--text-secondary)', cursor: 'pointer' }} />
      </div>
    </div>
  );
};

export default Header;
