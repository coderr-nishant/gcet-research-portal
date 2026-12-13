
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import bookingData from "../data/bookingData";
import { useNotifications } from "./NotificationContext";

const BookingContext = createContext(null);

const BOOKING_STORAGE_KEY = "gcetBookings";
const BLOCKED_STORAGE_KEY = "gcetBlockedSlots";

function loadStorage(key, fallback) {
  try {
    const savedData = localStorage.getItem(key);

    return savedData ? JSON.parse(savedData) : fallback;
  } catch (error) {
    console.error(`Unable to load ${key}:`, error);
    return fallback;
  }
}

function overlaps(start1, end1, start2, end2) {
  return start1 < end2 && end1 > start2;
}

export function BookingProvider({ children }) {
  const { addNotification } = useNotifications();

  const [bookings, setBookings] = useState(() =>
    loadStorage(BOOKING_STORAGE_KEY, bookingData)
  );

  const [blockedSlots, setBlockedSlots] = useState(() =>
    loadStorage(BLOCKED_STORAGE_KEY, [])
  );

  useEffect(() => {
    localStorage.setItem(
      BOOKING_STORAGE_KEY,
      JSON.stringify(bookings)
    );
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(
      BLOCKED_STORAGE_KEY,
      JSON.stringify(blockedSlots)
    );
  }, [blockedSlots]);

  // Check booking conflicts.
  const hasBookingConflict = (
    equipmentId,
    date,
    startTime,
    endTime,
    excludedId = null
  ) => {
    return bookings.some((booking) => {
      if (
        booking.id === excludedId ||
        booking.equipmentId !== equipmentId ||
        booking.date !== date ||
        !["Pending", "Under Review", "Approved"].includes(
          booking.status
        )
      ) {
        return false;
      }

      return overlaps(
        startTime,
        endTime,
        booking.startTime,
        booking.endTime
      );
    });
  };

  // Check maintenance conflicts.
  const hasBlockedConflict = (
    equipmentId,
    date,
    startTime,
    endTime
  ) => {
    return blockedSlots.some((slot) => {
      if (
        slot.equipmentId !== equipmentId ||
        slot.date !== date
      ) {
        return false;
      }

      return overlaps(
        startTime,
        endTime,
        slot.startTime,
        slot.endTime
      );
    });
  };

  // Add booking.
  const addBooking = (newBooking) => {
    if (
      hasBookingConflict(
        newBooking.equipmentId,
        newBooking.date,
        newBooking.startTime,
        newBooking.endTime
      )
    ) {
      return {
        success: false,
        message: "This time slot already has a booking request.",
      };
    }

    if (
      hasBlockedConflict(
        newBooking.equipmentId,
        newBooking.date,
        newBooking.startTime,
        newBooking.endTime
      )
    ) {
      return {
        success: false,
        message: "This equipment is blocked during the selected time.",
      };
    }

    setBookings((previous) => [newBooking, ...previous]);

    addNotification({
      title: "Booking Request Submitted",
      message: `Your booking request for ${
        newBooking.equipmentName || newBooking.equipmentId
      } has been submitted successfully.`,
      type: "success",
      category: "Booking",
      userEmail: newBooking.email || null,
      relatedId: newBooking.id,
    });

    return {
      success: true,
      message: "Booking request submitted successfully!",
    };
  };

  // Update booking status.
  const updateBookingStatus = (id, newStatus) => {
    const validStatuses = [
      "Pending",
      "Under Review",
      "Approved",
      "Rejected",
      "Cancelled",
      "Completed",
    ];

    if (!validStatuses.includes(newStatus)) {
      return {
        success: false,
        message: "Invalid booking status.",
      };
    }

    const booking = bookings.find((item) => item.id === id);

    if (!booking) {
      return {
        success: false,
        message: "Booking record not found.",
      };
    }

    if (booking.status === newStatus) {
      return {
        success: false,
        message: `Booking is already ${newStatus.toLowerCase()}.`,
      };
    }

    if (newStatus === "Approved") {
      const hasConflict = hasBookingConflict(
        booking.equipmentId,
        booking.date,
        booking.startTime,
        booking.endTime,
        id
      );

      if (hasConflict) {
        return {
          success: false,
          message: "Another active booking occupies this time slot.",
        };
      }

      if (
        hasBlockedConflict(
          booking.equipmentId,
          booking.date,
          booking.startTime,
          booking.endTime
        )
      ) {
        return {
          success: false,
          message: "This equipment is blocked for maintenance.",
        };
      }
    }

    setBookings((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: newStatus }
          : item
      )
    );

    const notificationDetails = {
      Approved: {
        type: "success",
        title: "Booking Approved",
      },
      Rejected: {
        type: "warning",
        title: "Booking Rejected",
      },
      "Under Review": {
        type: "info",
        title: "Booking Under Review",
      },
      Cancelled: {
        type: "warning",
        title: "Booking Cancelled",
      },
      Completed: {
        type: "success",
        title: "Booking Completed",
      },
      Pending: {
        type: "info",
        title: "Booking Status Updated",
      },
    };

    const notification = notificationDetails[newStatus];

    addNotification({
      title: notification.title,
      message: `Your booking for ${
        booking.equipmentName || booking.equipmentId
      } has been marked as ${newStatus}.`,
      type: notification.type,
      category: "Booking",
      userEmail: booking.email || null,
      relatedId: booking.id,
    });

    return {
      success: true,
      message: `Booking ${newStatus.toLowerCase()} successfully.`,
    };
  };

  // Cancel booking by its owner.
  const cancelUserBooking = (id, userEmail) => {
    const booking = bookings.find((item) => item.id === id);

    if (!booking) {
      return {
        success: false,
        message: "Booking record not found.",
      };
    }

    if (
      !userEmail ||
      booking.email?.toLowerCase() !== userEmail.toLowerCase()
    ) {
      return {
        success: false,
        message: "You can only cancel your own bookings.",
      };
    }

    if (!["Pending", "Approved"].includes(booking.status)) {
      return {
        success: false,
        message: "This booking cannot be cancelled.",
      };
    }

    setBookings((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: "Cancelled" }
          : item
      )
    );

    addNotification({
      title: "Booking Cancelled",
      message: `Your booking for ${
        booking.equipmentName || booking.equipmentId
      } has been cancelled.`,
      type: "warning",
      category: "Booking",
      userEmail: booking.email || userEmail,
      relatedId: booking.id,
    });

    return {
      success: true,
      message: "Your booking has been cancelled successfully.",
    };
  };

  // Add maintenance block.
  const addBlockedSlot = (newSlot) => {
    const bookingConflict = bookings.some((booking) => {
      if (
        booking.equipmentId !== newSlot.equipmentId ||
        booking.date !== newSlot.date ||
        !["Pending", "Under Review", "Approved"].includes(
          booking.status
        )
      ) {
        return false;
      }

      return overlaps(
        newSlot.startTime,
        newSlot.endTime,
        booking.startTime,
        booking.endTime
      );
    });

    if (bookingConflict) {
      return {
        success: false,
        message: "An active booking already occupies this time slot.",
      };
    }

    if (
      hasBlockedConflict(
        newSlot.equipmentId,
        newSlot.date,
        newSlot.startTime,
        newSlot.endTime
      )
    ) {
      return {
        success: false,
        message: "This time slot is already blocked.",
      };
    }

    const blockedSlot = {
      ...newSlot,
      id: `DEMO-BLOCK-${Date.now()}`,
      status: "Blocked",
    };

    setBlockedSlots((previous) => [
      ...previous,
      blockedSlot,
    ]);

    addNotification({
      title: "Maintenance Slot Blocked",
      message: `A maintenance slot has been blocked for equipment ${
        newSlot.equipmentName || newSlot.equipmentId
      } on ${newSlot.date}.`,
      type: "warning",
      category: "Maintenance",
      relatedId: blockedSlot.id,
    });

    return {
      success: true,
      message: "Maintenance slot blocked successfully.",
    };
  };

  // Remove maintenance block.
  const removeBlockedSlot = (id) => {
    const slot = blockedSlots.find((item) => item.id === id);

    if (!slot) {
      return;
    }

    setBlockedSlots((previous) =>
      previous.filter((item) => item.id !== id)
    );

    addNotification({
      title: "Maintenance Block Removed",
      message: `The maintenance block for equipment ${
        slot.equipmentName || slot.equipmentId
      } on ${slot.date} has been removed.`,
      type: "success",
      category: "Maintenance",
      relatedId: slot.id,
    });
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        blockedSlots,
        addBooking,
        updateBookingStatus,
        cancelUserBooking,
        addBlockedSlot,
        removeBlockedSlot,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error(
      "useBookings must be used inside BookingProvider"
    );
  }

  return context;
}