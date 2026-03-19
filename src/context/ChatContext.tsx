import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { auth, db, storage } from '../firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { collection, onSnapshot, query, addDoc, orderBy, serverTimestamp, getDocs } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Channel, Message, User, mockDirectMessages, mockUsers } from '../data/mockData';

interface ChatContextType {
  channels: Channel[];
  directMessages: Channel[];
  activeChannel: Channel | null;
  setActiveChannel: (channel: Channel) => void;
  messages: Message[];
  sendMessage: (content: string, file?: File | null) => Promise<void>;
  getUser: (userId: string) => User | undefined;
  user: FirebaseUser | null;
  initializing: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [initializing, setInitializing] = useState(true);
  
  const [channels, setChannels] = useState<Channel[]>([]);
  const [activeChannel, setActiveChannel] = useState<Channel | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  // Auth State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (initializing) setInitializing(false);
    });
    return unsubscribe;
  }, [initializing]);

  // Initial seeding wrapper for missing channels (mock to real init)
  const initializeChannelsIfEmpty = async () => {
    const channelsRef = collection(db, 'channels');
    const snapshot = await getDocs(channelsRef);
    if (snapshot.empty) {
      const initialChannels = [
        { name: 'general', description: '全社向けの案内事項や業務上の共有チャンネルです。' },
        { name: 'development', description: '技術的な議論、PR、デプロイなどについて話します。' },
        { name: 'design', description: 'UI/UXのモックアップやデザインシステムの議論用です。' },
        { name: 'random', description: '業務外の話題や雑談用のチャンネルです。' },
      ];
      for (const ch of initialChannels) {
        await addDoc(channelsRef, ch);
      }
    }
  };

  // Channels Listener
  useEffect(() => {
    if (!user) return;
    initializeChannelsIfEmpty();

    const q = query(collection(db, 'channels'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const dbChannels: Channel[] = [];
      querySnapshot.forEach((doc) => {
        dbChannels.push({ id: doc.id, name: doc.data().name, description: doc.data().description });
      });
      setChannels(dbChannels);
      if (!activeChannel && dbChannels.length > 0) {
        const generalChannel = dbChannels.find(c => c.name === 'general') || dbChannels[0];
        setActiveChannel(generalChannel);
      }
    });
    return unsubscribe;
  }, [user]);

  // Messages Listener for the Active Channel
  useEffect(() => {
    if (!user || !activeChannel) return;

    const q = query(
      collection(db, 'messages'),
      orderBy('timestamp', 'asc')
    );
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const dbMessages: Message[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        if (data.channelId === activeChannel.id) {
          dbMessages.push({
            id: doc.id,
            channelId: data.channelId,
            userId: data.userId,
            content: data.content,
            timestamp: data.timestamp?.toDate()?.toISOString() || new Date().toISOString(),
            fileUrl: data.fileUrl,
            fileName: data.fileName
          });
        }
      });
      setMessages(dbMessages);
    });

    return unsubscribe;
  }, [activeChannel?.id, user]);

  const sendMessage = async (content: string, file?: File | null) => {
    if (!activeChannel || !user) return;
    if (!content.trim() && !file) return;
    
    let fileUrl = null;
    let fileName = null;

    if (file) {
      try {
        const storageRef = ref(storage, `uploads/${activeChannel.id}/${Date.now()}_${file.name}`);
        const snapshot = await uploadBytes(storageRef, file);
        fileUrl = await getDownloadURL(snapshot.ref);
        fileName = file.name;
      } catch (error) {
        console.error("File upload failed:", error);
        alert("ファイルのアップロードに失敗しました");
        return; // Stop sending if file upload fails
      }
    }

    const messageData: any = {
      channelId: activeChannel.id,
      userId: user.uid,
      content,
      timestamp: serverTimestamp(),
    };

    if (fileUrl) {
      messageData.fileUrl = fileUrl;
      messageData.fileName = fileName;
    }

    await addDoc(collection(db, 'messages'), messageData);
  };

  const getUser = (userId: string) => {
    if (userId === user?.uid) {
      return {
        id: user.uid,
        name: user.displayName || 'Unknown',
        avatar: user.photoURL || 'https://i.pravatar.cc/150',
        status: 'online' as const
      };
    }
    // Fallback to mock users for old messages if they exist
    return mockUsers[userId] || { id: userId, name: 'Unknown User', avatar: 'https://i.pravatar.cc/150', status: 'offline' };
  };

  return (
    <ChatContext.Provider
      value={{
        channels,
        directMessages: mockDirectMessages,
        activeChannel,
        setActiveChannel,
        messages,
        sendMessage,
        getUser,
        user,
        initializing
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
