import React from 'react';
import { 
  MessageSquarePlus, 
  History, 
  Settings, 
  User, 
  LogOut,
  Coffee,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { ChatSession } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onNewChat: () => void;
  onSelectSession: (id: string) => void;
  onOpenSettings: () => void;
  onOpenProfile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  sessions,
  currentSessionId,
  onNewChat,
  onSelectSession,
  onOpenSettings,
  onOpenProfile
}) => {
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  return (
    <div 
      className={cn(
        "h-screen bg-zinc-900 text-zinc-300 flex flex-col transition-all duration-300 border-r border-zinc-800",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-zinc-800">
        {!isCollapsed && (
          <div className="flex items-center gap-2 font-bold text-white">
            <Coffee className="w-6 h-6 text-orange-500" />
            <span>StudyGen AI</span>
          </div>
        )}
        {isCollapsed && <Coffee className="w-6 h-6 text-orange-500 mx-auto" />}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 hover:bg-zinc-800 rounded-md transition-colors"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <button
          onClick={onNewChat}
          className={cn(
            "w-full flex items-center gap-3 bg-zinc-800 hover:bg-zinc-700 text-white p-3 rounded-xl transition-all border border-zinc-700/50 shadow-lg",
            isCollapsed ? "justify-center px-0" : "px-4"
          )}
        >
          <MessageSquarePlus size={20} className="text-orange-400" />
          {!isCollapsed && <span className="font-medium">New Java Session</span>}
        </button>
      </div>

      {/* History */}
      <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1">
        {!isCollapsed && <div className="px-3 py-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Recent Chats</div>}
        {sessions.map((session) => (
          <button
            key={session.id}
            onClick={() => onSelectSession(session.id)}
            className={cn(
              "w-full flex items-center gap-3 p-3 rounded-lg transition-colors group",
              currentSessionId === session.id 
                ? "bg-zinc-800 text-white" 
                : "hover:bg-zinc-800/50 text-zinc-400 hover:text-zinc-200",
              isCollapsed && "justify-center"
            )}
          >
            <History size={18} className={cn(currentSessionId === session.id ? "text-orange-400" : "text-zinc-500 group-hover:text-zinc-400")} />
            {!isCollapsed && (
              <span className="text-sm truncate text-left flex-1">{session.title}</span>
            )}
          </button>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-zinc-800 space-y-2">
        <button
          onClick={onOpenProfile}
          className={cn(
            "w-full flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white",
            isCollapsed && "justify-center"
          )}
        >
          <User size={20} />
          {!isCollapsed && <span className="text-sm">Profile</span>}
        </button>
        <button
          onClick={onOpenSettings}
          className={cn(
            "w-full flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white",
            isCollapsed && "justify-center"
          )}
        >
          <Settings size={20} />
          {!isCollapsed && <span className="text-sm">Settings</span>}
        </button>
      </div>
    </div>
  );
};
