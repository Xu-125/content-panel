import { useState, useEffect } from 'react';
import { contentApi } from '@/api';

export function useAdminStatus() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    contentApi
      .getAdminStatus()
      .then((res) => {
        if (!cancelled) {
          setIsAdmin(res.isAdmin);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsAdmin(false);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { isAdmin, loading };
}
