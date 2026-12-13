import { useState } from "react";

import {
  Package,
  FlaskConical,
  Monitor,
  CalendarCheck,
  Wrench,
  ClipboardList,
  BarChart3,
  Handshake,
  CheckCircle,
  XCircle,
} from "lucide-react";

import { Link } from "react-router-dom";

import serviceData from "../../data/serviceData";

import { useEquipment } from "../../context/EquipmentContext";
import { useSoftware } from "../../context/SoftwareContext";
import { useLaboratories } from "../../context/LaboratoryContext";
import { useBookings } from "../../context/BookingContext";
import { useCollaboration } from "../../context/CollaborationContext";
import { useAuth } from "../../context/AuthContext";

import EquipmentManagement from "./EquipmentManagement";
import SoftwareManagement from "./SoftwareManagement";
import LaboratoryManagement from "./LaboratoryManagement";
import EquipmentVerification from "./EquipmentVerification";
import LaboratoryVerification from "./LaboratoryVerification";
import BookingManagement from "./BookingManagement";
import UserManagement from "./UserManagement";

import "./AdminDashboard.css";

function AdminDashboard() {
  const { equipment } = useEquipment();
  const { software } = useSoftware();
  const { laboratories } = useLaboratories();
  const { bookings } = useBookings();

  const { user } = useAuth();

  const {
    collaborationRequests,
    updateCollaborationStatus,
  } = useCollaboration();

  const [reviewRemarks, setReviewRemarks] = useState({});

  const pendingBookings = bookings.filter(
    (booking) => booking.status === "Pending"
  );

  const pendingServices = serviceData.filter(
    (service) => service.status === "Submitted"
  );

  const pendingCollaborations = collaborationRequests.filter(
    (request) => request.status === "Pending Review"
  );

  const handleCollaborationReview = (requestId, status) => {
    const remarks = reviewRemarks[requestId] || "";

    if (
      status === "Rejected" &&
      !remarks.trim()
    ) {
      alert("Please enter remarks before rejecting a request.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to ${status.toLowerCase()} this collaboration request?`
    );

    if (!confirmed) {
      return;
    }

    const success = updateCollaborationStatus(
      requestId,
      status,
      user?.email || "Demonstration Administrator",
      remarks
    );

    if (success) {
      setReviewRemarks((previous) => {
        const updated = { ...previous };
        delete updated[requestId];
        return updated;
      });

      alert(
        `Collaboration request ${status.toLowerCase()} successfully.`
      );
    } else {
      alert("Unable to update this collaboration request.");
    }
  };

  return (
    <div className="admin-dashboard container">

      {/* Dashboard Heading */}

      <div className="admin-dashboard-heading">
        <div>
          <h1>Administrator Dashboard</h1>
          <p>
            Manage research equipment, laboratories, software, bookings and
            facility requests.
          </p>
        </div>

        <span className="admin-badge">
          Administrator Panel
        </span>
      </div>

      {/* Summary Cards */}

      <div className="admin-summary-grid">

        <div className="admin-summary-card">
          <Package size={24} />
          <h3>{equipment.length}</h3>
          <p>Total Equipment</p>
        </div>

        <div className="admin-summary-card">
          <FlaskConical size={24} />
          <h3>{laboratories.length}</h3>
          <p>Total Laboratories</p>
        </div>

        <div className="admin-summary-card">
          <Monitor size={24} />
          <h3>{software.length}</h3>
          <p>Software Resources</p>
        </div>

        <div className="admin-summary-card">
          <CalendarCheck size={24} />
          <h3>{bookings.length}</h3>
          <p>Total Bookings</p>
        </div>

        <div className="admin-summary-card">
          <ClipboardList size={24} />
          <h3>{pendingBookings.length}</h3>
          <p>Pending Bookings</p>
        </div>

        <div className="admin-summary-card">
          <Wrench size={24} />
          <h3>{pendingServices.length}</h3>
          <p>Pending Service Requests</p>
        </div>

        <div className="admin-summary-card">
          <Handshake size={24} />
          <h3>{pendingCollaborations.length}</h3>
          <p>Pending Collaborations</p>
        </div>

      </div>

      {/* Reports & Analytics Shortcut */}

      <section className="admin-section">

        <div className="admin-section-heading">
          <div>
            <h2>Reports & Analytics</h2>
            <p>
              View equipment utilization, booking activity, maintenance
              statistics and institutional resource summaries.
            </p>
          </div>

          <Link to="/reports" className="btn btn-primary">
            <BarChart3 size={18} />
            View Reports
          </Link>
        </div>

      </section>

      {/* User Management */}

      <UserManagement />

      {/* Equipment Management */}

      <EquipmentManagement />

      {/* Software Management */}

      <SoftwareManagement />

      {/* Laboratory Management */}

      <LaboratoryManagement />

      {/* Equipment Verification */}

      <EquipmentVerification />

      {/* Laboratory Verification */}

      <LaboratoryVerification />

      {/* Booking Management */}

      <BookingManagement />

      {/* Collaboration Request Approval */}

      <section className="admin-section">

        <div className="admin-section-heading">
          <div>
            <h2>Collaboration Requests</h2>
            <p>
              Review and manage external research facility access requests.
            </p>
          </div>

          <span className="admin-badge">
            {pendingCollaborations.length} Pending
          </span>
        </div>

        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>
              <tr>
                <th>Request ID</th>
                <th>Researcher</th>
                <th>Institution</th>
                <th>Email</th>
                <th>Research Area</th>
                <th>Facility</th>
                <th>Requested Period</th>
                <th>Purpose</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {collaborationRequests.length > 0 ? (
                collaborationRequests.map((request) => (
                  <tr key={request.id}>

                    <td>{request.id}</td>
                    <td>{request.researcherName}</td>
                    <td>{request.institutionName}</td>
                    <td>{request.email}</td>
                    <td>{request.researchArea}</td>
                    <td>{request.facility}</td>

                    <td>
                      {request.startDate}
                      <br />
                      to
                      <br />
                      {request.endDate}
                    </td>

                    <td>{request.purpose}</td>

                    <td>
                      <span
                        className={`status-badge ${
                          request.status?.toLowerCase().replaceAll(" ", "-") || ""
                        }`}
                      >
                        {request.status}
                      </span>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9">
                    No collaboration requests submitted yet.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {pendingCollaborations.length > 0 && (
          <div className="admin-collaboration-reviews">

            <h3>Pending Request Reviews</h3>

            {pendingCollaborations.map((request) => (
              <div
                className="admin-collaboration-review-card"
                key={request.id}
              >

                <div>
                  <h4>
                    {request.researcherName} — {request.institutionName}
                  </h4>

                  <p>
                    <strong>Request ID:</strong> {request.id}
                  </p>

                  <p>
                    <strong>Research Area:</strong> {request.researchArea}
                  </p>

                  <p>
                    <strong>Facility:</strong> {request.facility}
                  </p>

                  <p>
                    <strong>Research Purpose:</strong> {request.purpose}
                  </p>

                  <p>
                    <strong>Requested Period:</strong>{" "}
                    {request.startDate} to {request.endDate}
                  </p>

                  <p>
                    <strong>Contact:</strong> {request.email}
                  </p>
                </div>

                <div className="admin-collaboration-review-actions">

                  <label htmlFor={`remarks-${request.id}`}>
                    Administrative Remarks
                  </label>

                  <textarea
                    id={`remarks-${request.id}`}
                    rows="3"
                    placeholder="Enter review remarks..."
                    value={reviewRemarks[request.id] || ""}
                    onChange={(e) =>
                      setReviewRemarks((previous) => ({
                        ...previous,
                        [request.id]: e.target.value,
                      }))
                    }
                  />

                  <div className="admin-collaboration-buttons">

                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() =>
                        handleCollaborationReview(
                          request.id,
                          "Approved"
                        )
                      }
                    >
                      <CheckCircle size={17} />
                      Approve
                    </button>

                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() =>
                        handleCollaborationReview(
                          request.id,
                          "Rejected"
                        )
                      }
                    >
                      <XCircle size={17} />
                      Reject
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </section>

      {/* Equipment Inventory Overview */}

      <section className="admin-section">

        <div className="admin-section-heading">
          <div>
            <h2>Equipment Inventory Overview</h2>
            <p>
              Overview of equipment registered in the portal.
            </p>
          </div>
        </div>

        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>
              <tr>
                <th>Equipment ID</th>
                <th>Equipment Name</th>
                <th>Department</th>
                <th>Laboratory</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {equipment.length > 0 ? (
                equipment.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.department}</td>
                    <td>{item.laboratory}</td>

                    <td>
                      <span
                        className={`status-badge ${
                          item.status?.toLowerCase().replaceAll(" ", "-") || ""
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">
                    No equipment records found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

      {/* Recent Booking Requests */}

      <section className="admin-section">

        <div className="admin-section-heading">
          <div>
            <h2>Recent Booking Requests</h2>
            <p>
              Latest booking requests submitted by portal users.
            </p>
          </div>
        </div>

        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Requester</th>
                <th>Equipment</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {bookings.length > 0 ? (
                [...bookings].reverse().slice(0, 5).map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{booking.requester}</td>
                    <td>{booking.equipmentName}</td>
                    <td>{booking.date}</td>

                    <td>
                      {booking.startTime} - {booking.endTime}
                    </td>

                    <td>
                      <span
                        className={`status-badge ${
                          booking.status?.toLowerCase().replaceAll(" ", "-") || ""
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">
                    No booking requests found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

      {/* Maintenance Requests */}

      <section className="admin-section">

        <div className="admin-section-heading">
          <div>
            <h2>Maintenance Requests</h2>
            <p>
              Overview of equipment maintenance and service requests.
            </p>
          </div>
        </div>

        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Equipment</th>
                <th>Issue Type</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {serviceData.length > 0 ? (
                serviceData.map((service) => (
                  <tr key={service.id}>
                    <td>{service.id}</td>
                    <td>{service.equipmentName}</td>
                    <td>{service.issueType}</td>
                    <td>{service.urgency}</td>

                    <td>
                      <span
                        className={`status-badge ${
                          service.status?.toLowerCase().replaceAll(" ", "-") || ""
                        }`}
                      >
                        {service.status}
                      </span>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">
                    No maintenance requests found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

      {/* Demo Data Notice */}

      <div className="admin-demo-notice">
        <p>
          <strong>Note:</strong> This portal currently uses illustrative
          demonstration data. Actual institutional records should be added
          after verification by the concerned authorities.
        </p>
      </div>

    </div>
  );
}

export default AdminDashboard;