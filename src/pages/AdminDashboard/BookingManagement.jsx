import { useState } from "react";

import {
  CalendarDays,
  CheckCircle,
  XCircle,
  Clock,
  Ban,
  Trash2,
} from "lucide-react";

import { useBookings } from "../../context/BookingContext";
import { useEquipment } from "../../context/EquipmentContext";

import "./BookingManagement.css";

function BookingManagement() {
  const {
    bookings,
    blockedSlots,
    updateBookingStatus,
    addBlockedSlot,
    removeBlockedSlot,
  } = useBookings();

  const { equipment } = useEquipment();

  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");

  const [blockForm, setBlockForm] = useState({
    equipmentId: "",
    date: "",
    startTime: "",
    endTime: "",
    reason: "",
  });

  const handleStatusUpdate = (id, status) => {
    const result = updateBookingStatus(id, status);

    setMessage(result.message);
  };

  const handleBlockChange = (event) => {
    const { name, value } = event.target;

    setBlockForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleBlockSubmit = (event) => {
    event.preventDefault();

    if (blockForm.startTime >= blockForm.endTime) {
      setMessage("End time must be later than start time.");
      return;
    }

    const selectedEquipment = equipment.find(
      (item) => item.id === blockForm.equipmentId
    );

    if (!selectedEquipment) {
      setMessage("Please select valid equipment.");
      return;
    }

    const result = addBlockedSlot({
      ...blockForm,
      equipmentName: selectedEquipment.name,
      reason: blockForm.reason.trim(),
    });

    setMessage(result.message);

    if (result.success) {
      setBlockForm({
        equipmentId: "",
        date: "",
        startTime: "",
        endTime: "",
        reason: "",
      });
    }
  };

  const filteredBookings =
    filter === "All"
      ? bookings
      : bookings.filter(
          (booking) => booking.status === filter
        );

  const getStatusClass = (status) => {
    return status.toLowerCase().replaceAll(" ", "-");
  };

  return (
    <section className="booking-management">

      <div className="booking-management-heading">
        <div>
          <h2>Booking Management</h2>
          <p>Review and manage equipment booking requests.</p>
        </div>

        <span className="booking-management-count">
          {bookings.length} Bookings
        </span>
      </div>

      {message && (
        <div className="booking-admin-message" role="status">
          {message}
        </div>
      )}

      {/* Booking Filters */}

      <div className="booking-admin-filters">
        <label htmlFor="bookingFilter">Filter bookings:</label>

        <select
          id="bookingFilter"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="All">All Bookings</option>
          <option value="Pending">Pending</option>
          <option value="Under Review">Under Review</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
          <option value="Cancelled">Cancelled</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Booking Table */}

      <div className="booking-admin-table-wrapper">
        <table className="booking-admin-table">

          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Requester</th>
              <th>Equipment</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>

                  <td>
                    <strong>{booking.requester}</strong>
                    <small>{booking.email || "No email provided"}</small>
                  </td>

                  <td>{booking.equipmentName}</td>

                  <td>{booking.date}</td>

                  <td>
                    {booking.startTime} - {booking.endTime}
                  </td>

                  <td>
                    <span
                      className={`booking-admin-status ${getStatusClass(
                        booking.status
                      )}`}
                    >
                      {booking.status}
                    </span>
                  </td>

                  <td>
                    <div className="booking-admin-actions">

                      {["Pending", "Under Review"].includes(
                        booking.status
                      ) && (
                        <>
                          <button
                            type="button"
                            className="booking-action approve"
                            onClick={() =>
                              handleStatusUpdate(
                                booking.id,
                                "Approved"
                              )
                            }
                            title="Approve booking"
                          >
                            <CheckCircle size={15} />
                            Approve
                          </button>

                          <button
                            type="button"
                            className="booking-action reject"
                            onClick={() =>
                              handleStatusUpdate(
                                booking.id,
                                "Rejected"
                              )
                            }
                            title="Reject booking"
                          >
                            <XCircle size={15} />
                            Reject
                          </button>

                          <button
                            type="button"
                            className="booking-action review"
                            onClick={() =>
                              handleStatusUpdate(
                                booking.id,
                                "Under Review"
                              )
                            }
                          >
                            <Clock size={15} />
                            Review
                          </button>
                        </>
                      )}

                      {booking.status === "Approved" && (
                        <button
                          type="button"
                          className="booking-action complete"
                          onClick={() =>
                            handleStatusUpdate(
                              booking.id,
                              "Completed"
                            )
                          }
                        >
                          <CheckCircle size={15} />
                          Complete
                        </button>
                      )}

                      {["Pending", "Under Review", "Approved"].includes(
                        booking.status
                      ) && (
                        <button
                          type="button"
                          className="booking-action reject"
                          onClick={() =>
                            handleStatusUpdate(
                              booking.id,
                              "Cancelled"
                            )
                          }
                        >
                          <Ban size={15} />
                          Cancel
                        </button>
                      )}

                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="booking-admin-empty">
                  No booking records found.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* Maintenance Blocking */}

      <div className="booking-block-section">

        <div className="booking-block-heading">
          <Ban size={21} />
          <div>
            <h3>Block Equipment Availability</h3>
            <p>
              Reserve equipment time slots for maintenance or calibration.
            </p>
          </div>
        </div>

        <form
          className="booking-block-form"
          onSubmit={handleBlockSubmit}
        >

          <div className="booking-block-field">
            <label htmlFor="blockEquipment">Equipment</label>

            <select
              id="blockEquipment"
              name="equipmentId"
              value={blockForm.equipmentId}
              onChange={handleBlockChange}
              required
            >
              <option value="">Select equipment</option>

              {equipment.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div className="booking-block-field">
            <label htmlFor="blockDate">Date</label>

            <input
              id="blockDate"
              type="date"
              name="date"
              value={blockForm.date}
              onChange={handleBlockChange}
              required
            />
          </div>

          <div className="booking-block-field">
            <label htmlFor="blockStart">Start Time</label>

            <input
              id="blockStart"
              type="time"
              name="startTime"
              value={blockForm.startTime}
              onChange={handleBlockChange}
              required
            />
          </div>

          <div className="booking-block-field">
            <label htmlFor="blockEnd">End Time</label>

            <input
              id="blockEnd"
              type="time"
              name="endTime"
              value={blockForm.endTime}
              onChange={handleBlockChange}
              required
            />
          </div>

          <div className="booking-block-field">
            <label htmlFor="blockReason">Reason</label>

            <input
              id="blockReason"
              type="text"
              name="reason"
              placeholder="Maintenance / Calibration"
              value={blockForm.reason}
              onChange={handleBlockChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Block Time Slot
          </button>

        </form>

        {/* Existing Blocks */}

        <div className="booking-block-list">

          <h3>Blocked Time Slots</h3>

          {blockedSlots.length > 0 ? (
            blockedSlots.map((slot) => (
              <div className="booking-block-item" key={slot.id}>
                <div>
                  <strong>{slot.equipmentName}</strong>

                  <p>
                    {slot.date} | {slot.startTime} - {slot.endTime}
                  </p>

                  <small>{slot.reason}</small>
                </div>

                <button
                  type="button"
                  onClick={() => removeBlockedSlot(slot.id)}
                  title="Remove blocked slot"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))
          ) : (
            <p className="booking-block-empty">
              No maintenance slots have been blocked.
            </p>
          )}

        </div>

      </div>

    </section>
  );
}

export default BookingManagement;