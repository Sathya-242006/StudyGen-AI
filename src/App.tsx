/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatInterface } from './components/ChatInterface';
import { SettingsModal } from './components/SettingsModal';
import { ProfileModal } from './components/ProfileModal';
import { ChatSession, Message, UserProfile, AppSettings } from './types';
import { getChatResponse, JAVA_TUTOR_INSTRUCTIONS } from './services/gemini';

export default function App() {
  // State
  const [sessions, setSessions] = React.useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [showSettings, setShowSettings] = React.useState(false);
  const [showProfile, setShowProfile] = React.useState(false);
  
  const [profile, setProfile] = React.useState<UserProfile>({
    name: 'Java Learner',
    level: 'beginner',
    goal: 'Learn Java for backend development'
  });

  const [settings, setSettings] = React.useState<AppSettings>({
    theme: 'light',
    fontSize: 'medium',
    autoSave: true
  });

  // Derived State
  const currentSession = sessions.find(s => s.id === currentSessionId) || null;

  // Handlers
  const handleNewChat = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: 'New Java Chat',
      messages: [],
      createdAt: Date.now()
    };
    setSessions([newSession, ...sessions]);
    setCurrentSessionId(newSession.id);
  };

  const handleSendMessage = async (content: string) => {
    if (!currentSessionId) {
      // Create a new session if none exists
      const newId = Date.now().toString();
      const newSession: ChatSession = {
        id: newId,
        title: content.slice(0, 30) + (content.length > 30 ? '...' : ''),
        messages: [],
        createdAt: Date.now()
      };
      
      const userMsg: Message = {
        id: Date.now().toString(),
        role: 'user',
        content,
        timestamp: Date.now()
      };

      const updatedSession = { ...newSession, messages: [userMsg] };
      setSessions([updatedSession, ...sessions]);
      setCurrentSessionId(newId);
      
      await processAIResponse(updatedSession, userMsg);
    } else {
      const userMsg: Message = {
        id: Date.now().toString(),
        role: 'user',
        content,
        timestamp: Date.now()
      };

      const updatedSessions = sessions.map(s => {
        if (s.id === currentSessionId) {
          return {
            ...s,
            messages: [...s.messages, userMsg],
            title: s.messages.length === 0 ? content.slice(0, 30) + (content.length > 30 ? '...' : '') : s.title
          };
        }
        return s;
      });

      setSessions(updatedSessions);
      const sessionToProcess = updatedSessions.find(s => s.id === currentSessionId)!;
      await processAIResponse(sessionToProcess, userMsg);
    }
  };

  const processAIResponse = async (session: ChatSession, lastUserMsg: Message) => {
    setIsLoading(true);
    try {
      const systemInstruction = `${JAVA_TUTOR_INSTRUCTIONS}\n\nUser Profile:\nName: ${profile.name}\nLevel: ${profile.level}\nGoal: ${profile.goal}`;
      const responseText = await getChatResponse(session.messages, systemInstruction);
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: responseText || "I'm sorry, I couldn't process that. Could you try again?",
        timestamp: Date.now()
      };

      setSessions(prev => prev.map(s => {
        if (s.id === session.id) {
          return { ...s, messages: [...s.messages, aiMsg] };
        }
        return s;
      }));
    } catch (error) {
      console.error("Failed to get AI response:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`flex h-screen overflow-hidden ${settings.theme === 'dark' ? 'dark' : ''}`}>
      <Sidebar 
        sessions={sessions}
        currentSessionId={currentSessionId}
        onNewChat={handleNewChat}
        onSelectSession={setCurrentSessionId}
        onOpenSettings={() => setShowSettings(true)}
        onOpenProfile={() => setShowProfile(true)}
      />
      
      <main className="flex-1 relative">
        <ChatInterface 
          messages={currentSession?.messages || []}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
        />
      </main>

      {showSettings && (
        <SettingsModal 
          settings={settings}
          onClose={() => setShowSettings(false)}
          onUpdate={setSettings}
        />
      )}

      {showProfile && (
        <ProfileModal 
          profile={profile}
          onClose={() => setShowProfile(false)}
          onUpdate={setProfile}
        />
      )}
    </div>
  );
}
