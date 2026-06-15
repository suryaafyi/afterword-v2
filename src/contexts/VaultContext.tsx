import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

export interface Recipient {
  id: string;
  name: string;
  relationship: string | null;
  personal_message: string | null;
  voice_note_url: string | null;
}

export interface RecentEntry {
  id: string;
  type: 'story' | 'memory';
  title: string;
  created_at: string;
}

interface VaultContextValue {
  storiesCount: number;
  memoriesCount: number;
  recipients: Recipient[];
  recentEntries: RecentEntry[];
  loading: boolean;
  refetch: () => void;
}

const VaultContext = createContext<VaultContextValue | null>(null);

export function VaultProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [storiesCount, setStoriesCount] = useState(0);
  const [memoriesCount, setMemoriesCount] = useState(0);
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [recentEntries, setRecentEntries] = useState<RecentEntry[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAll = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);

    const [storiesRes, memoriesRes, recipientsRes, recentStoriesRes, recentMemoriesRes] =
      await Promise.all([
        supabase.from('stories').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
        supabase.from('memories').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
        supabase.from('recipients').select('id, name, relationship, personal_message, voice_note_url').eq('user_id', user.id),
        supabase.from('stories').select('id, title, created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(2),
        supabase.from('memories').select('id, title, created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(2),
      ]);

    setStoriesCount(storiesRes.count ?? 0);
    setMemoriesCount(memoriesRes.count ?? 0);
    setRecipients(recipientsRes.data ?? []);

    const combined: RecentEntry[] = [
      ...(recentStoriesRes.data ?? []).map((s) => ({ ...s, type: 'story' as const })),
      ...(recentMemoriesRes.data ?? []).map((m) => ({ ...m, type: 'memory' as const })),
    ]
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 2);

    setRecentEntries(combined);
    setLoading(false);
  }, [user?.id]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return (
    <VaultContext.Provider value={{ storiesCount, memoriesCount, recipients, recentEntries, loading, refetch: fetchAll }}>
      {children}
    </VaultContext.Provider>
  );
}

export function useVault() {
  const ctx = useContext(VaultContext);
  if (!ctx) throw new Error('useVault must be used within VaultProvider');
  return ctx;
}
