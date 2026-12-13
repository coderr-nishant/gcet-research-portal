import {
  UserCircle,
  CalendarCheck,
  Wrench,
  Bookmark,
  Bell,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useBookings } from "../../context/BookingContext";
import { useServices } from "../../context/ServiceContext";
import { useNotifications } from "../../context/NotificationContext";
import { useEquipment } from "../../context/EquipmentContext";

import "./UserDashboard.css";

function UserDashboard() {
  const { user } = useAuth();

  const { bookings } = useBookings();
  const { serviceRequests } = useServices();
  const { notifications } = useNotifications();
  const { equipment } = useEquipment();

  // Filter bookings belonging to the logged-in user.
  const myBookings = bookings.filter(
    (booking) =>
      booking.email?.toLowerCase() === user?.email?.toLowerCase()
  );

  // Filter maintenance requests belonging to the logged-in user.
  const myServiceRequests = serviceRequests.filter(
    (request) =>
      (
        request.requesterEmail ||
        request.email ||
        ""
      ).toLowerCase() === user?.email?.toLowerCase()
  );

  // Filter notifications belonging to the logged-in user.
  const myNotifications = notifications.filter(
    (notification) =>
      notification.userEmail?.toLowerCase() ===
      user?.email?.toLowerCase()
  );

  // Display equipment from EquipmentContext.
  // Actual personal saved-equipment functionality is not implemented yet.
  const savedEquipment = equipment.slice(0, 2);

  return (
    <div className="user-dashboard container">

      {/* Dashboard Heading */}

      <div className="dashboard-heading">
        <div>
          <h1 className="page-title">User Dashboard</h1>

          <p className="page-description">
            View your research activities, bookings and service requests.
          </p>
        </div>
      </div>

      {/* User Profile */}

      <div className="user-profile-card">
        <UserCircle size={55} />

        <div>
          <h2>{user?.email || "Logged-in User"}</h2>

          <p>
            Email: {user?.email || "Not available"}
          </p>

          <p>
            Role: {user?.role === "admin" ? "Administrator" : "User"}
          </p>

          <p>
            Institution: Galgotias College of Engineering and Technology
          </p>
        </div>
      </div>

      {/* Dashboard Summary */}

      <div className="dashboard-summary">

        <div className="dashboard-summary-card">
          <CalendarCheck size={28} />
          <h3>{myBookings.length}</h3>
          <p>Total Bookings</p>
        </div>

        <div className="dashboard-summary-card">
          <Wrench size={28} />
          <h3>{myServiceRequests.length}</h3>
          <p>Service Requests</p>
        </div>

        <div className="dashboard-summary-card">
          <Bookmark size={28} />
          <h3>{savedEquipment.length}</h3>
          <p>Saved Equipment</p>
        </div>

      </div>

      {/* My Bookings */}

      <section className="dashboard-section">
        <h2>My Bookings</h2>

        {myBookings.length === 0 ? (
          <p className="dashboard-empty">
            You have not submitted any booking requests yet.
          </p>
        ) : (
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">

              <thead>
                <tr>
                  <th>Equipment</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {myBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.equipmentName}</td>
                    <td>{booking.date}</td>

                    <td>
                      {booking.startTime} - {booking.endTime}
                    </td>

                    <td>{booking.status}</td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </section>

      {/* My Service Requests */}

      <section className="dashboard-section">
        <h2>My Service Requests</h2>

        {myServiceRequests.length === 0 ? (
          <p className="dashboard-empty">
            You have not submitted any maintenance requests yet.
          </p>
        ) : (
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">

              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Equipment</th>
                  <th>Issue</th>
                  <th>Urgency</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {myServiceRequests.map((service) => (
                  <tr key={service.id}>
                    <td>{service.id}</td>
                    <td>{service.equipmentName}</td>
                    <td>{service.issueType}</td>
                    <td>{service.urgency}</td>
                    <td>{service.status}</td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </section>

      {/* Saved Equipment */}

      <section className="dashboard-section">
        <h2>Saved Equipment</h2>

        {savedEquipment.length === 0 ? (
          <p className="dashboard-empty">
            No equipment available.
          </p>
        ) : (
          <div className="saved-equipment-grid">

            {savedEquipment.map((item) => (
              <div
                className="saved-equipment-card"
                key={item.id}
              >
                <Bookmark size={20} />

                <h3>{item.name}</h3>

                <p>{item.department}</p>

                <p>Equipment ID: {item.id}</p>
              </div>
            ))}

          </div>
        )}

        <small>
          Equipment records are retrieved from EquipmentContext.
          Personal saved-equipment management is not implemented yet.
        </small>
      </section>

      {/* Notifications */}

      <section className="dashboard-section">
        <h2>
          <Bell size={20} /> Notifications
        </h2>

        {myNotifications.length === 0 ? (
          <p className="dashboard-empty">
            You have no notifications yet.
          </p>
        ) : (
          myNotifications.map((notification) => (
            <div
              className="dashboard-notification"
              key={notification.id}
            >
              <strong>{notification.title}</strong>

              <p>{notification.message}</p>

              <small>
                {new Date(notification.createdAt).toLocaleString("en-IN")}
              </small>
            </div>
          ))
        )}
      </section>

      {/* Demo Notice */}

      <div className="dashboard-demo-notice">
        Demonstration Dashboard: Booking, maintenance, equipment and
        notification records are retrieved from browser storage.
        Personal saved-equipment management is not implemented yet.
      </div>

    </div>
  );
}

export default UserDashboard;