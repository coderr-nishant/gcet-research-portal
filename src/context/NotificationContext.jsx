import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const NotificationContext = createContext(null);

const STORAGE_KEY = "gcetNotifications";

// Safely retrieve notifications from localStorage.
const getSavedNotifications = () => {
  try {
    const savedNotifications = localStorage.getItem(STORAGE_KEY);

    if (!savedNotifications) {
      return [];
    }

    const parsedNotifications = JSON.parse(savedNotifications);

    return Array.isArray(parsedNotifications)
      ? parsedNotifications
      : [];
  } catch (error) {
    console.error("Unable to load notifications:", error);
    return [];
  }
};

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(
    getSavedNotifications
  );

  // Persist notification changes.
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(notifications)
      );
    } catch (error) {
      console.error("Unable to save notifications:", error);
    }
  }, [notifications]);

  // Add a new notification.
  const addNotification = (notificationData) => {
    if (!notificationData?.title || !notificationData?.message) {
      console.error(
        "Notification requires a title and message."
      );
      return null;
    }

    const newNotification = {
      id:
        typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `DEMO-NOT-${Date.now()}-${Math.random()
              .toString(36)
              .slice(2, 8)}`,

      title: notificationData.title,
      message: notificationData.message,
      type: notificationData.type || "info",
      category: notificationData.category || "General",
      userEmail: notificationData.userEmail || null,
      relatedId: notificationData.relatedId || null,
      isRead: false,
      createdAt: new Date().toISOString(),
    };

    setNotifications((previous) => [
      newNotification,
      ...previous,
    ]);

    return newNotification;
  };

  // Mark one notification as read.
  const markAsRead = (notificationId) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === notificationId
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  // Mark all notifications as read.
  const markAllAsRead = (userEmail = null) => {
    setNotifications((previous) =>
      previous.map((notification) => {
        const belongsToUser =
          !userEmail ||
          !notification.userEmail ||
          notification.userEmail === userEmail;

        return belongsToUser
          ? { ...notification, isRead: true }
          : notification;
      })
    );
  };

  // Delete one notification.
  const deleteNotification = (notificationId) => {
    setNotifications((previous) =>
      previous.filter(
        (notification) => notification.id !== notificationId
      )
    );
  };

  // Clear notifications for a particular user.
  const clearNotifications = (userEmail = null) => {
    if (!userEmail) {
      setNotifications([]);
      return;
    }

    setNotifications((previous) =>
      previous.filter(
        (notification) =>
          notification.userEmail &&
          notification.userEmail !== userEmail
      )
    );
  };

  // Count unread notifications.
  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  const value = {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearNotifications,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

// Custom hook.
export function useNotifications() {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      "useNotifications must be used inside NotificationProvider."
    );
  }

  return context;
}