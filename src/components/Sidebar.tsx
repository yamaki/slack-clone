import React from 'react';
import { useChat } from '../context/ChatContext';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { Hash, MessageCircle, ChevronDown, Plus, LogOut } from 'lucide-react';

const Sidebar: React.FC = () => {
  const { channels, directMessages, activeChannel, setActiveChannel, user } = useChat();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <div style={{
      width: '260px',
      backgroundColor: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      color: 'var(--text-secondary)'
    }}>
      {/* Workspace Header */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        cursor: 'pointer'
      }}>
        <h1 style={{ color: 'var(--text-primary)', fontSize: '18px', fontWeight: 600, margin: 0 }}>ワークスペース</h1>
        <ChevronDown size={18} />
      </div>

      <div style={{ padding: '16px 12px', flex: 1, overflowY: 'auto' }}>
        
        {/* Channels Section */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ 
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
            padding: '0 8px 8px', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' 
          }}>
            <span>チャンネル</span>
            <Plus size={16} style={{ cursor: 'pointer' }} />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {channels.map(channel => {
              const isActive = activeChannel?.id === channel.id;
              return (
                <div 
                  key={channel.id}
                  onClick={() => setActiveChannel(channel)}
                  style={{
                    display: 'flex', alignItems: 'center', padding: '6px 8px',
                    borderRadius: 'var(--radius-md)', cursor: 'pointer',
                    backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                    color: isActive ? 'var(--text-primary)' : 'inherit',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'var(--bg-sidebar-hover)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <Hash size={16} style={{ marginRight: '8px', opacity: isActive ? 1 : 0.7 }} />
                  <span style={{ fontSize: '15px', fontWeight: isActive ? 500 : 400 }}>{channel.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Direct Messages Section */}
        <div>
          <div style={{ 
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
            padding: '0 8px 8px', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' 
          }}>
            <span>ダイレクトメッセージ</span>
            <Plus size={16} style={{ cursor: 'pointer' }} />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {directMessages.map(dm => {
              const isActive = activeChannel?.id === dm.id;
              return (
                <div 
                  key={dm.id}
                  onClick={() => setActiveChannel(dm)}
                  style={{
                    display: 'flex', alignItems: 'center', padding: '6px 8px',
                    borderRadius: 'var(--radius-md)', cursor: 'pointer',
                    backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                    color: isActive ? 'var(--text-primary)' : 'inherit',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'var(--bg-sidebar-hover)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <MessageCircle size={16} style={{ marginRight: '8px', opacity: isActive ? 1 : 0.7 }} />
                  <span style={{ fontSize: '15px', fontWeight: isActive ? 500 : 400 }}>{dm.name}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
      
      {/* User Footer */}
      <div style={{
        padding: '16px',
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ position: 'relative' }}>
               <img src={user?.photoURL || "https://i.pravatar.cc/150"} alt="avatar" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
               <div style={{ position: 'absolute', bottom: -2, right: -2, width: '10px', height: '10px', backgroundColor: 'var(--status-online)', borderRadius: '50%', border: '2px solid var(--bg-sidebar)' }}></div>
            </div>
            <span style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 500, maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user?.displayName || 'User'}
            </span>
         </div>
         <LogOut size={18} style={{ cursor: 'pointer', color: 'var(--text-tertiary)' }} onClick={handleLogout} title="ログアウト" />
      </div>

    </div>
  );
};

export default Sidebar;
