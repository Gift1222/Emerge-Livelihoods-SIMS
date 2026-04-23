import { createContext, useContext, useState, ReactNode } from 'react';
import type { Notification } from '../types';

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'notificationId' | 'createdAt'>) => void;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

// Mock notifications for demonstration
const mockNotifications: Notification[] = [
  {
    notificationId: 'notif-1',
    userId: '2',
    message: 'Your laptop assignment request has been approved by System Administrator',
    type: 'approval',
    isRead: false,
    createdAt: new Date().toISOString(),
    relatedRequestId: 'req-001',
  },
  {
    notificationId: 'notif-2',
    userId: '2',
    message: 'Your desk request has been rejected. Reason: Currently out of stock',
    type: 'rejection',
    isRead: false,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    relatedRequestId: 'req-002',
  },
  {
    notificationId: 'notif-3',
    userId: '2',
    message: 'New equipment has been assigned to you: MacBook Pro 14"',
    type: 'assignment',
    isRead: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const addNotification = (notification: Omit<Notification, 'notificationId' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      notificationId: `notif-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(n =>
        n.notificationId === notificationId ? { ...n, isRead: true } : n
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(n => ({ ...n, isRead: true }))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        clearNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
