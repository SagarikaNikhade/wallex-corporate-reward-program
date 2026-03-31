// app/hooks/useRecognition.ts
import { useState, useCallback } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_SERVER_URL;

interface Recognition {
  _id: string;
  senderName: string;
  senderRole: string;
  senderDepartment: string;
  senderAvatar: string;
  recipientName: string;
  recipientRole: string;
  recipientDepartment: string;
  recipientAvatar: string;
  message: string;
  categoryName: string;
  categoryIcon: string;
  points: number;
  likesCount: number;
  commentsCount: number;
  createdAt: string;
  expiresAt: string;
  isActive: boolean;
}

interface Category {
  _id: string;
  name: string;
  description: string;
  icon: string;
  defaultPoints: number;
  bgColor: string;
}

export const useRecognition = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getToken = () => localStorage.getItem('token');
  const getHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`,
  });

  // Fetch all recognitions
  const fetchRecognitions = useCallback(async (filters?: {
    type?: 'all' | 'received' | 'sent';
    category?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters?.type) params.append('type', filters.type);
      if (filters?.category) params.append('category', filters.category);
      if (filters?.search) params.append('search', filters.search);
      if (filters?.page) params.append('page', filters.page.toString());
      if (filters?.limit) params.append('limit', filters.limit.toString());

      const response = await fetch(
        `${API_BASE}/recognitions?${params.toString()}`,
        { headers: getHeaders() }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      return data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Send recognition
  const sendRecognition = useCallback(async (data: {
    recipientId: string;
    message: string;
    categoryId: string;
    points: number;
    expiresAt: Date;
  }) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/recognitions/send`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      return result;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Toggle like
  const toggleLike = useCallback(async (recognitionId: string) => {
    try {
      const response = await fetch(`${API_BASE}/recognitions/${recognitionId}/like`, {
        method: 'POST',
        headers: getHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      return result;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Add comment
  const addComment = useCallback(async (recognitionId: string, comment: string) => {
    try {
      const response = await fetch(`${API_BASE}/recognitions/${recognitionId}/comments`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ comment }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      return result;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Get comments
  const getComments = useCallback(async (recognitionId: string) => {
    try {
      const response = await fetch(`${API_BASE}/recognitions/${recognitionId}/comments`, {
        headers: getHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Get user points
  const getUserPoints = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/recognitions/points/me`, {
        headers: getHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Get leaderboard
  const getLeaderboard = useCallback(async (type: 'points' | 'recognitions' = 'points', limit = 10) => {
    try {
      const response = await fetch(
        `${API_BASE}/recognitions/stats/leaderboard?type=${type}&limit=${limit}`,
        { headers: getHeaders() }
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Get stats
  const getStats = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/recognitions/stats/overview`, {
        headers: getHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Get categories
  const getCategories = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/recognitions/categories`, {
        headers: getHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Get notifications
  const getNotifications = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/recognitions/notifications`, {
        headers: getHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      return result.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Mark notification as read
  const markNotificationRead = useCallback(async (notificationId: string) => {
    try {
      const response = await fetch(`${API_BASE}/recognitions/notifications/${notificationId}/read`, {
        method: 'PUT',
        headers: getHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      return result;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  return {
    loading,
    error,
    fetchRecognitions,
    sendRecognition,
    toggleLike,
    addComment,
    getComments,
    getUserPoints,
    getLeaderboard,
    getStats,
    getCategories,
    getNotifications,
    markNotificationRead,
  };
};