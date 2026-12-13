import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import {
  CalendarDays,
  Clock,
  ClipboardList,
  Search,
  XCircle,
} from "lucide-react";

import { useBookings } from "../../context/BookingContext";
import { useEquipment } from "../../context/EquipmentContext";
import { useAuth } from "../../context/AuthContext";

import BookingCalendar from "./BookingCalendar";

import "./Booking.css";

function Booking() {
  const location = useLocation();

  const {
    bookings,
    blockedSlots,
    addBooking,
    cancelUserBooking,
  } = useBookings();

  const { equipment } = useEquipment();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    requester: "",
    email: user?.email || "",
    department: "",
    role: "Student",
    equipmentId: location.state?.equipmentId || "",
    date: "",
    startTime: "",
    endTime: "",
    purpose: "",
  });

  const [message, setMessage] = useState("");
  const [cancellationMessage, setCancellationMessage] = useState("");

  // Automatically select equipment received from Equipment Details.
  useEffect(() => {
    if (location.state?.equipmentId) {
      setFormData((previousData) => ({
        ...previousData,
        equipmentId: location.state.equipmentId,
      }));
    }
  }, [location.state?.equipmentId]);

  const today = new Date();

  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const availableEquipment = equipment.filter(
    (item) => item.status === "Available"
  );

  const selectedEquipment = equipment.find(
    (item) => item.id === formData.equipmentId
  );

  // Handle form changes.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setMessage("");
  };

  // Reset form.
  const resetForm = () => {
    setFormData({
      requester: "",
      email: user?.email || "",
      department: "",
      role: "Student",
      equipmentId: "",
      date: "",
      startTime: "",
      endTime: "",
      purpose: "",
    });
  };

  // Submit booking.
  const handleSubmit = (event) => {
    event.preventDefault();

    const selectedItem = equipment.find(
      (item) => item.id === formData.equipmentId
    );

    if (!selectedItem) {
      setMessage("Please select valid equipment.");
      return;
    }

    if (selectedItem.status !== "Available") {
      setMessage("This equipment is currently unavailable.");
      return;
    }

    if (formData.date < minimumDate) {
      setMessage("Please select today or a future date.");
      return;
    }

    if (formData.startTime >= formData.endTime) {
      setMessage("End time must be later than start time.");
      return;
    }

    if (
      !user?.email ||
      formData.email.trim().toLowerCase() !== user.email.toLowerCase()
    ) {
      setMessage("Please enter the email address used to log in.");
      return;
    }

    const newBooking = {
      id: `DEMO-BKG-${Date.now()}`,
      requester: formData.requester.trim(),
      email: formData.email.trim(),
      department: formData.department.trim(),
      role: formData.role,
      equipmentId: selectedItem.id,
      equipmentName: selectedItem.name,
      date: formData.date,
      startTime: formData.startTime,
      endTime: formData.endTime,
      purpose: formData.purpose.trim(),
      status: "Pending",
    };

    const result = addBooking(newBooking);

    if (!result.success) {
      setMessage(result.message);
      return;
    }

    setMessage(result.message);
    resetForm();
  };

  // Cancel booking.
  const handleCancelBooking = (booking) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel booking ${booking.id}?`
    );

    if (!confirmed) {
      return;
    }

    const result = cancelUserBooking(
      booking.id,
      user?.email
    );

    setCancellationMessage(result.message);
  };

  // Get bookings belonging to the logged-in user.
  const myBookings = bookings.filter(
    (booking) =>
      booking.email?.toLowerCase() === user?.email?.toLowerCase()
  );

  return (
    <div className="container booking-page">

      {/* Page Header */}

      <div className="booking-header">
        <div>
          <h1 className="page-title">Equipment Booking</h1>

          <p className="page-description">
            Request access to research equipment and track your booking
            requests.
          </p>
        </div>

        <div className="booking-header-icon">
          <CalendarDays size={35} />
        </div>
      </div>

      {/* Booking Notice */}

      <div className="booking-notice">
        <ClipboardList size={20} />

        <p>
          Booking requests are submitted with Pending status.
          Final approval will be handled by the authorized Lab In-charge
          or R&D administrator.
        </p>
      </div>

      <div className="booking-layout">

        {/* Booking Form */}

        <section className="card booking-form-card">

          <div className="section-heading">
            <CalendarDays size={22} />
            <h2>Request a Booking</h2>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="requester">Requester Name</label>

              <input
                type="text"
                id="requester"
                name="requester"
                placeholder="Enter your name"
                value={formData.requester}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your login email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="department">Department</label>

                <input
                  type="text"
                  id="department"
                  name="department"
                  placeholder="Enter department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="role">User Role</label>

                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                >
                  <option value="Student">Student</option>
                  <option value="Research Scholar">Research Scholar</option>
                  <option value="Faculty">Faculty</option>
                </select>
              </div>

            </div>

            <div className="form-group">
              <label htmlFor="equipmentId">Select Equipment</label>

              <select
                id="equipmentId"
                name="equipmentId"
                value={formData.equipmentId}
                onChange={handleChange}
                required
              >
                <option value="">Choose Equipment</option>

                {availableEquipment.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.id})
                  </option>
                ))}
              </select>

              {availableEquipment.length === 0 && (
                <small>
                  No equipment is currently available for booking.
                </small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="laboratory">Laboratory Location</label>

              <input
                type="text"
                id="laboratory"
                value={
                  selectedEquipment?.laboratory ||
                  "Select equipment to view laboratory"
                }
                readOnly
              />
            </div>

            <div className="form-group">
              <label htmlFor="date">Booking Date</label>

              <input
                type="date"
                id="date"
                name="date"
                min={minimumDate}
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="startTime">Start Time</label>

                <input
                  type="time"
                  id="startTime"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="endTime">End Time</label>

                <input
                  type="time"
                  id="endTime"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="form-group">
              <label htmlFor="purpose">Purpose of Booking</label>

              <textarea
                id="purpose"
                name="purpose"
                rows="4"
                placeholder="Explain why you need this equipment..."
                value={formData.purpose}
                onChange={handleChange}
                required
              />
            </div>

            {message && (
              <div
                className={`booking-message ${
                  message.includes("successfully") ? "success" : "error"
                }`}
                role="status"
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary booking-submit"
            >
              Submit Booking Request
            </button>

          </form>
        </section>

        {/* Booking Information */}

        <aside className="booking-side-section">

          <div className="card booking-info-card">

            <div className="section-heading">
              <Clock size={21} />
              <h2>Booking Guidelines</h2>
            </div>

            <ul>
              <li>Select equipment that is available for booking.</li>
              <li>Choose the required date and time.</li>
              <li>Provide a clear research purpose.</li>
              <li>Wait for approval from the authorized person.</li>
              <li>Follow the laboratory safety instructions.</li>
            </ul>

          </div>

          <div className="card booking-info-card">

            <h2>Booking Status</h2>

            <div className="status-guide">
              <span className="status-indicator pending"></span>
              <span>Pending - Waiting for approval</span>
            </div>

            <div className="status-guide">
              <span className="status-indicator approved"></span>
              <span>Approved - Booking accepted</span>
            </div>

            <div className="status-guide">
              <span className="status-indicator rejected"></span>
              <span>Rejected - Booking declined</span>
            </div>

            <div className="status-guide">
              <span className="status-indicator completed"></span>
              <span>Completed - Booking finished</span>
            </div>

            <div className="status-guide">
              <span className="status-indicator cancelled"></span>
              <span>Cancelled - Booking cancelled</span>
            </div>

          </div>

        </aside>
      </div>

      {/* Booking Calendar */}

      <BookingCalendar
        bookings={bookings}
        blockedSlots={blockedSlots}
      />

      {/* My Booking History */}

      <section className="booking-history-section">

        <div className="booking-history-heading">

          <div>
            <h2>My Booking History</h2>

            <p>
              View and manage your own booking requests.
            </p>
          </div>

          <div className="booking-record-count">
            <ClipboardList size={19} />
            {myBookings.length} Records
          </div>

        </div>

        {cancellationMessage && (
          <div className="booking-message success" role="status">
            {cancellationMessage}
          </div>
        )}

        <div className="card booking-table-container">

          {myBookings.length > 0 ? (

            <div className="booking-table-scroll">

              <table className="booking-table">

                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Equipment</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {myBookings.map((booking) => (
                    <tr key={booking.id}>

                      <td>{booking.id}</td>

                      <td>{booking.equipmentName}</td>

                      <td>{booking.date}</td>

                      <td>
                        {booking.startTime} - {booking.endTime}
                      </td>

                      <td>
                        <span
                          className={`booking-status ${booking.status.toLowerCase()}`}
                        >
                          {booking.status}
                        </span>
                      </td>

                      <td>
                        {["Pending", "Approved"].includes(booking.status) ? (
                          <button
                            type="button"
                            className="booking-cancel-button"
                            onClick={() => handleCancelBooking(booking)}
                          >
                            <XCircle size={16} />
                            Cancel
                          </button>
                        ) : (
                          <span>—</span>
                        )}
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          ) : (

            <div className="booking-empty-state">
              <Search size={35} />

              <h3>No booking records found</h3>

              <p>Your booking requests will appear here.</p>
            </div>

          )}

        </div>

      </section>

      {/* Demo Notice */}

      <div className="booking-demo-notice">
        Demonstration only: Booking information is stored in browser
        storage. Actual institutional booking records, authentication,
        and server-side availability validation require backend
        integration.
      </div>

    </div>
  );
}

export default Booking;