import {
  Link,
  useParams,
  Navigate,
  useNavigate,
} from "react-router-dom";

import {
  ArrowLeft,
  Microscope,
  Building2,
  MapPin,
  Settings,
  CalendarDays,
  FileText,
  ShieldCheck,
  Clock,
  XCircle,
} from "lucide-react";

import { useEquipment } from "../../context/EquipmentContext";

import "./EquipmentDetails.css";

function EquipmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { equipment: equipmentList } = useEquipment();

  const equipment = equipmentList.find(
    (item) => item.id === id
  );

  if (!equipment) {
    return <Navigate to="/equipment" replace />;
  }

  const verificationStatus =
    equipment.verificationStatus || "Pending";

  const verificationDetails = {
    Verified: {
      label: "Verified",
      className: "verified",
      icon: <ShieldCheck size={20} />,
    },

    Rejected: {
      label: "Rejected",
      className: "rejected",
      icon: <XCircle size={20} />,
    },

    Pending: {
      label: "Pending Verification",
      className: "pending",
      icon: <Clock size={20} />,
    },
  };

  const verification =
    verificationDetails[verificationStatus] ||
    verificationDetails.Pending;

  const canRequestBooking =
    equipment.status === "Available" &&
    verificationStatus === "Verified";

  // Navigate to booking page with selected equipment.
  const handleBookingRequest = () => {
    if (!canRequestBooking) {
      return;
    }

    navigate("/booking", {
      state: {
        equipmentId: equipment.id,
      },
    });
  };

  return (
    <div className="equipment-details-page container">

      {/* Back Navigation */}

      <Link to="/equipment" className="back-link">
        <ArrowLeft size={18} />
        Back to Equipment Inventory
      </Link>

      {/* Equipment Header */}

      <div className="details-header">
        <div>
          <span className="section-label">
            EQUIPMENT INFORMATION
          </span>

          <h1>{equipment.name}</h1>

          <p>Equipment ID: {equipment.id}</p>
        </div>

        <span
          className={`equipment-status ${
            equipment.status === "Available"
              ? "status-available"
              : equipment.status === "In Use"
              ? "status-inuse"
              : "status-maintenance"
          }`}
        >
          {equipment.status}
        </span>
      </div>

      <div className="details-layout">

        <div className="details-main">

          {/* Equipment Image */}

          <div className="details-image">
            <Microscope size={100} strokeWidth={1.1} />
            <p>Equipment Image</p>
          </div>

          {/* Verification Information */}

          <section className="details-card verification-details-card">
            <h2>
              <ShieldCheck size={20} />
              Verification Information
            </h2>

            <div className="details-verification-status">
              {verification.icon}

              <span className={verification.className}>
                {verification.label}
              </span>
            </div>

            <div className="details-info-grid">

              <div>
                <span>Verified By</span>

                <strong>
                  {equipment.verifiedBy || "Not verified yet"}
                </strong>
              </div>

              <div>
                <span>Verification Date</span>

                <strong>
                  {equipment.verifiedAt
                    ? new Date(
                        equipment.verifiedAt
                      ).toLocaleDateString()
                    : "Not available"}
                </strong>
              </div>

            </div>

            {verificationStatus !== "Verified" && (
              <p className="verification-details-message">
                This equipment record has not yet received
                verification approval from the administrator.
              </p>
            )}
          </section>

          {/* Technical Information */}

          <section className="details-card">
            <h2>
              <Settings size={20} />
              Technical Information
            </h2>

            <div className="details-info-grid">

              <div>
                <span>Equipment Name</span>
                <strong>{equipment.name}</strong>
              </div>

              <div>
                <span>Model</span>
                <strong>{equipment.model}</strong>
              </div>

              <div>
                <span>Manufacturer</span>
                <strong>{equipment.manufacturer}</strong>
              </div>

              <div>
                <span>Category</span>
                <strong>{equipment.category}</strong>
              </div>

              <div>
                <span>Department</span>
                <strong>{equipment.department}</strong>
              </div>

              <div>
                <span>Laboratory</span>
                <strong>{equipment.laboratory}</strong>
              </div>

              <div>
                <span>Location</span>
                <strong>{equipment.location}</strong>
              </div>

              <div>
                <span>Availability</span>
                <strong>{equipment.status}</strong>
              </div>

            </div>
          </section>

          {/* Equipment Capabilities */}

          <section className="details-card">
            <h2>
              <Microscope size={20} />
              Equipment Capabilities
            </h2>

            <div className="capabilities-list">
              {(equipment.capabilities || []).map((capability) => (
                <span key={capability}>
                  {capability}
                </span>
              ))}
            </div>
          </section>

          {/* Documents */}

          <section className="details-card">
            <h2>
              <FileText size={20} />
              Documents & Manuals
            </h2>

            <p className="document-message">
              Equipment manuals, SOPs and safety instructions
              will be displayed here when verified documents
              are added to the portal.
            </p>
          </section>

        </div>

        {/* Equipment Sidebar */}

        <aside className="details-sidebar">

          <div className="details-card">

            <h2>Equipment Summary</h2>

            <div className="sidebar-info">
              <Building2 size={18} />

              <div>
                <span>Department</span>
                <strong>{equipment.department}</strong>
              </div>
            </div>

            <div className="sidebar-info">
              <MapPin size={18} />

              <div>
                <span>Laboratory</span>
                <strong>{equipment.laboratory}</strong>
              </div>
            </div>

            <div className="sidebar-info">
              <CalendarDays size={18} />

              <div>
                <span>Current Status</span>
                <strong>{equipment.status}</strong>
              </div>
            </div>

            {/* Request Booking Button */}

            <button
              type="button"
              className="btn btn-primary booking-action"
              disabled={!canRequestBooking}
              onClick={handleBookingRequest}
            >
              {verificationStatus !== "Verified"
                ? "Awaiting Verification"
                : equipment.status === "Available"
                ? "Request Booking"
                : "Currently Unavailable"}
            </button>

            <p className="booking-note">
              Only verified and available equipment can be
              requested for booking.
            </p>

          </div>

        </aside>

      </div>

    </div>
  );
}

export default EquipmentDetails;