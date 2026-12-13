import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  UserRound,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Bell,
  CheckCheck,
  Trash2,
  X,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationContext";

import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();

  const {
    notifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearNotifications,
  } = useNotifications();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const navigate = useNavigate();

  // Show notifications belonging to the current user
  // and general notifications without a specific recipient.
  const visibleNotifications = notifications.filter(
    (notification) =>
      !notification.userEmail ||
      notification.userEmail.toLowerCase() ===
        user?.email?.toLowerCase()
  );

  const unreadCount = visibleNotifications.filter(
    (notification) => !notification.isRead
  ).length;

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setNotificationOpen(false);
    navigate("/");
  };

  const handleNotificationClick = (notification) => {
    if (!notification.isRead) {
      markAsRead(notification.id);
    }
  };

  const handleMarkAllRead = () => {
    markAllAsRead(user?.email);
  };

  const handleClearNotifications = () => {
    clearNotifications(user?.email);
  };

  const formatNotificationDate = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "";
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      <div className="top-bar">
        <div className="top-bar-content">
          <span>
            Galgotias College of Engineering and Technology
          </span>

          <span>Research & Development Portal</span>
        </div>
      </div>

      <header className="navbar">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <div className="brand-logo">GCET</div>

            <div>
              <h2>Research Portal</h2>
              <p>Research Equipment & Facilities</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="nav-links">
            <NavLink to="/" end>
              Home
            </NavLink>

            <NavLink to="/equipment">
              Equipment
            </NavLink>

            <NavLink to="/laboratories">
              Laboratories
            </NavLink>

            <NavLink to="/software">
              Software
            </NavLink>

            <NavLink to="/booking">
              Booking
            </NavLink>

            <NavLink to="/documents">
              SOP & Manuals
            </NavLink>

            <NavLink to="/services">
              Services
            </NavLink>

            <NavLink to="/collaboration">
              Collaboration
            </NavLink>
          </nav>

          {!user ? (
            <Link to="/login" className="login-btn">
              Login
            </Link>
          ) : (
            <div className="navbar-actions">

              {/* Notification Button */}
              <div className="notification-container">
                <button
                  className="notification-button"
                  onClick={() => {
                    setNotificationOpen(!notificationOpen);
                    setDropdownOpen(false);
                  }}
                  aria-label="Notifications"
                  aria-expanded={notificationOpen}
                >
                  <Bell size={21} />

                  {unreadCount > 0 && (
                    <span className="notification-badge">
                      {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                  )}
                </button>

                {notificationOpen && (
                  <div className="notification-dropdown">
                    <div className="notification-header">
                      <div>
                        <h3>Notifications</h3>
                        <p>
                          {unreadCount} unread notification
                          {unreadCount !== 1 ? "s" : ""}
                        </p>
                      </div>

                      <button
                        className="notification-close"
                        onClick={() => setNotificationOpen(false)}
                        aria-label="Close notifications"
                      >
                        <X size={19} />
                      </button>
                    </div>

                    {visibleNotifications.length > 0 && (
                      <div className="notification-actions">
                        <button onClick={handleMarkAllRead}>
                          <CheckCheck size={15} />
                          Mark all as read
                        </button>

                        <button onClick={handleClearNotifications}>
                          <Trash2 size={15} />
                          Clear all
                        </button>
                      </div>
                    )}

                    <div className="notification-list">
                      {visibleNotifications.length === 0 ? (
                        <div className="notification-empty">
                          <Bell size={30} />
                          <h4>No notifications yet</h4>
                          <p>
                            Updates about your activities will
                            appear here.
                          </p>
                        </div>
                      ) : (
                        visibleNotifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`notification-item ${
                              !notification.isRead ? "unread" : ""
                            }`}
                            onClick={() =>
                              handleNotificationClick(notification)
                            }
                          >
                            <div className="notification-item-content">
                              <div className="notification-item-heading">
                                <strong>
                                  {notification.title}
                                </strong>

                                {!notification.isRead && (
                                  <span className="notification-unread-dot" />
                                )}
                              </div>

                              <p>{notification.message}</p>

                              <div className="notification-meta">
                                <span>
                                  {notification.category}
                                </span>

                                <span>
                                  {formatNotificationDate(
                                    notification.createdAt
                                  )}
                                </span>
                              </div>
                            </div>

                            <button
                              className="notification-delete"
                              onClick={(event) => {
                                event.stopPropagation();
                                deleteNotification(notification.id);
                              }}
                              aria-label="Delete notification"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Dropdown */}
              <div className="profile-container">
                <button
                  className="profile-button"
                  onClick={() => {
                    setDropdownOpen(!dropdownOpen);
                    setNotificationOpen(false);
                  }}
                  aria-expanded={dropdownOpen}
                >
                  <UserRound size={20} />

                  <span>
                    {user.role === "admin"
                      ? "Admin"
                      : "My Account"}
                  </span>

                  <ChevronDown size={16} />
                </button>

                {dropdownOpen && (
                  <div className="profile-dropdown">
                    <div className="profile-info">
                      <strong>
                        {user.role === "admin"
                          ? "Administrator"
                          : "User"}
                      </strong>

                      <span>{user.email}</span>
                    </div>

                    <Link
                      to={
                        user.role === "admin"
                          ? "/admin-dashboard"
                          : "/dashboard"
                      }
                      onClick={() => setDropdownOpen(false)}
                    >
                      <LayoutDashboard size={17} />

                      {user.role === "admin"
                        ? "Admin Dashboard"
                        : "My Dashboard"}
                    </Link>

                    <button onClick={handleLogout}>
                      <LogOut size={17} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}

export default Navbar;