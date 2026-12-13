import { useMemo, useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";

import "./BookingCalendar.css";

function BookingCalendar({ bookings, blockedSlots }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState("");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Convert Sunday-first calendar to Monday-first.
  const startingDay = (firstDay + 6) % 7;

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const calendarDays = useMemo(() => {
    const days = [];

    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }

    return days;
  }, [startingDay, daysInMonth]);

  const formatDate = (day) => {
    return [
      year,
      String(month + 1).padStart(2, "0"),
      String(day).padStart(2, "0"),
    ].join("-");
  };

  const getDayBookings = (day) => {
    const date = formatDate(day);

    return bookings.filter(
      (booking) => booking.date === date
    );
  };

  const getDayBlocks = (day) => {
    const date = formatDate(day);

    return blockedSlots.filter(
      (slot) => slot.date === date
    );
  };

  const selectedBookings = bookings.filter(
    (booking) => booking.date === selectedDate
  );

  const selectedBlocks = blockedSlots.filter(
    (slot) => slot.date === selectedDate
  );

  const changeMonth = (direction) => {
    setCurrentDate(
      new Date(year, month + direction, 1)
    );
    setSelectedDate("");
  };

  return (
    <section className="booking-calendar-section">

      <div className="booking-calendar-heading">
        <div>
          <h2>
            <CalendarDays size={23} />
            Booking Calendar
          </h2>

          <p>View booking schedules and equipment availability.</p>
        </div>
      </div>

      <div className="booking-calendar-card">

        {/* Calendar Header */}

        <div className="calendar-month-header">

          <button
            type="button"
            onClick={() => changeMonth(-1)}
            aria-label="Previous month"
          >
            <ChevronLeft size={20} />
          </button>

          <h3>{monthName}</h3>

          <button
            type="button"
            onClick={() => changeMonth(1)}
            aria-label="Next month"
          >
            <ChevronRight size={20} />
          </button>

        </div>

        {/* Calendar Grid */}

        <div className="calendar-grid">

          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
            (day) => (
              <div className="calendar-weekday" key={day}>
                {day}
              </div>
            )
          )}

          {calendarDays.map((day, index) => {
            if (!day) {
              return (
                <div
                  className="calendar-empty-day"
                  key={`empty-${index}`}
                />
              );
            }

            const dayBookings = getDayBookings(day);
            const dayBlocks = getDayBlocks(day);
            const date = formatDate(day);

            return (
              <button
                type="button"
                key={day}
                className={`calendar-day ${
                  selectedDate === date ? "selected" : ""
                }`}
                onClick={() => setSelectedDate(date)}
              >
                <span className="calendar-day-number">
                  {day}
                </span>

                {dayBookings.length > 0 && (
                  <span className="calendar-event-count">
                    {dayBookings.length} Booking
                    {dayBookings.length > 1 ? "s" : ""}
                  </span>
                )}

                {dayBookings.some(
                  (item) => item.status === "Approved"
                ) && (
                  <span className="calendar-dot approved-dot" />
                )}

                {dayBookings.some(
                  (item) => item.status === "Pending"
                ) && (
                  <span className="calendar-dot pending-dot" />
                )}

                {dayBlocks.length > 0 && (
                  <span className="calendar-block-label">
                    Blocked
                  </span>
                )}
              </button>
            );
          })}

        </div>

        {/* Calendar Legend */}

        <div className="calendar-legend">

          <span>
            <i className="calendar-dot approved-dot" />
            Approved
          </span>

          <span>
            <i className="calendar-dot pending-dot" />
            Pending
          </span>

          <span>
            <i className="calendar-dot rejected-dot" />
            Rejected
          </span>

          <span>
            <i className="calendar-dot blocked-dot" />
            Maintenance
          </span>

        </div>

      </div>

      {/* Selected Date Details */}

      <div className="calendar-selected-details">

        <h3>
          {selectedDate
            ? `Schedule for ${selectedDate}`
            : "Select a date to view its schedule"}
        </h3>

        {selectedDate && (
          <>
            {selectedBookings.length === 0 &&
            selectedBlocks.length === 0 ? (
              <p className="calendar-no-events">
                No booking or maintenance records for this date.
              </p>
            ) : (
              <div className="calendar-event-list">

                {selectedBookings.map((booking) => (
                  <div
                    className="calendar-event-item"
                    key={booking.id}
                  >
                    <div>
                      <strong>{booking.equipmentName}</strong>

                      <p>
                        {booking.startTime} - {booking.endTime}
                      </p>

                      <small>{booking.requester}</small>
                    </div>

                    <span
                      className={`booking-calendar-status ${
                        booking.status.toLowerCase().replaceAll(" ", "-")
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                ))}

                {selectedBlocks.map((slot) => (
                  <div
                    className="calendar-event-item blocked-event"
                    key={slot.id}
                  >
                    <div>
                      <strong>{slot.equipmentName}</strong>

                      <p>
                        {slot.startTime} - {slot.endTime}
                      </p>

                      <small>{slot.reason}</small>
                    </div>

                    <span className="booking-calendar-status blocked">
                      Maintenance
                    </span>
                  </div>
                ))}

              </div>
            )}
          </>
        )}

      </div>

    </section>
  );
}

export default BookingCalendar;