import { useState, useEffect } from 'react';
import { api, type User } from '../services/api';

export function useUser(userId: number | null) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (userId) {
      loadUser(userId);
    }
  }, [userId]);

  const loadUser = async (id: number) => {
    try {
      setLoading(true);
      const data = await api.getUser(id);
      setUser(data);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const refresh = () => {
    if (userId) {
      loadUser(userId);
    }
  };

  return { user, loading, error, refresh };
}
