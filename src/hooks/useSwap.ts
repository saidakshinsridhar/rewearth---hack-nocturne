import { useState, useEffect } from 'react';
import { api, type Swap, type ChatMessage } from '../services/api';

export function useSwap(swapId: number | null) {
  const [swap, setSwap] = useState<Swap | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (swapId) {
      loadSwap(swapId);
      loadMessages(swapId);
    }
  }, [swapId]);

  const loadSwap = async (id: number) => {
    try {
      setLoading(true);
      const data = await api.getSwap(id);
      setSwap(data);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (id: number) => {
    try {
      const data = await api.getSwapMessages(id);
      setMessages(data);
    } catch (err: any) {
      console.error('Failed to load messages:', err);
    }
  };

  const refresh = () => {
    if (swapId) {
      loadSwap(swapId);
      loadMessages(swapId);
    }
  };

  return { swap, messages, loading, error, refresh };
}
