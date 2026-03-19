export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
}

export interface Channel {
  id: string;
  name: string;
  description?: string;
  isPrivate?: boolean;
}

export interface Message {
  id: string;
  channelId: string;
  userId: string;
  content: string;
  timestamp: string;
  fileUrl?: string;
  fileName?: string;
}

export const currentUser: User = {
  id: 'u1',
  name: 'Takashi Yamaki',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  status: 'online',
};

export const mockUsers: Record<string, User> = {
  'u1': currentUser,
  'u2': { id: 'u2', name: 'Alice Smith', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e', status: 'online' },
  'u3': { id: 'u3', name: 'Bob Johnson', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704f', status: 'offline' },
  'u4': { id: 'u4', name: 'Charlie Davis', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704g', status: 'away' },
};

export const mockChannels: Channel[] = [
  { id: 'c1', name: 'general', description: '全社向けの案内事項や業務上の共有チャンネルです。' },
  { id: 'c2', name: 'development', description: '技術的な議論、PR、デプロイなどについて話します。' },
  { id: 'c3', name: 'design', description: 'UI/UXのモックアップやデザインシステムの議論用です。' },
  { id: 'c4', name: 'random', description: '業務外の話題や雑談用のチャンネルです。' },
];

export const mockDirectMessages: Channel[] = [
  { id: 'dm1', name: 'Alice Smith', isPrivate: true },
  { id: 'dm2', name: 'Bob Johnson', isPrivate: true },
];

export const initialMessages: Message[] = [
  { id: 'm1', channelId: 'c1', userId: 'u2', content: '新しいSlackクローンへようこそ！', timestamp: new Date(Date.now() - 86400000).toISOString() },
  { id: 'm2', channelId: 'c1', userId: 'u3', content: '素晴らしいですね！デザインがとても気に入りました。', timestamp: new Date(Date.now() - 82400000).toISOString() },
  { id: 'm3', channelId: 'c2', userId: 'u1', content: '最新のPRを確認した人はいますか？', timestamp: new Date(Date.now() - 3600000).toISOString() },
  { id: 'm4', channelId: 'c2', userId: 'u4', content: '今レビューしています。', timestamp: new Date(Date.now() - 1800000).toISOString() },
];
