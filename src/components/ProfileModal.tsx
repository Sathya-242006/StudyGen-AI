import React from 'react';
import { X, User, Award, Target, BookOpen } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileModalProps {
  profile: UserProfile;
  onClose: () => void;
  onUpdate: (profile: UserProfile) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  profile,
  onClose,
  onUpdate
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-6 bg-orange-500 text-white relative">
          <button onClick={onClose} className="absolute right-4 top-4 p-2 hover:bg-white/20 rounded-full transition-colors">
            <X size={20} />
          </button>
          <div className="flex flex-col items-center pt-4 pb-2">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4 border-2 border-white/30">
              <User size={40} />
            </div>
            <h2 className="text-2xl font-bold">{profile.name || 'Java Learner'}</h2>
            <p className="text-orange-100 text-sm">Level: {profile.level.charAt(0).toUpperCase() + profile.level.slice(1)}</p>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Name Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Display Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => onUpdate({ ...profile, name: e.target.value })}
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              placeholder="Your name"
            />
          </div>

          {/* Proficiency Level */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Java Proficiency</label>
            <div className="grid grid-cols-3 gap-2">
              {(['beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => onUpdate({ ...profile, level: lvl })}
                  className={`p-2 rounded-lg border text-xs capitalize transition-all ${
                    profile.level === lvl ? 'bg-orange-50 border-orange-500 text-orange-700' : 'bg-zinc-50 border-zinc-200 text-zinc-500'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Learning Goal */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Learning Goal</label>
            <textarea
              value={profile.goal}
              onChange={(e) => onUpdate({ ...profile, goal: e.target.value })}
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              placeholder="What are you trying to achieve with Java?"
            />
          </div>

          {/* Stats (Mock) */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100 flex items-center gap-3">
              <Award className="text-orange-500" size={20} />
              <div>
                <p className="text-xs text-zinc-500">Badges</p>
                <p className="text-sm font-bold">12 Earned</p>
              </div>
            </div>
            <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100 flex items-center gap-3">
              <Target className="text-orange-500" size={20} />
              <div>
                <p className="text-xs text-zinc-500">Streak</p>
                <p className="text-sm font-bold">5 Days</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-zinc-50 border-t border-zinc-100">
          <button
            onClick={onClose}
            className="w-full py-3 bg-zinc-800 text-white rounded-xl font-semibold hover:bg-zinc-900 transition-all"
          >
            Save Profile
          </button>
        </div>
      </div>
    </div>
  );
};
