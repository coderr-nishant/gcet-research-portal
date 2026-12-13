import { useState } from "react";
import {
  ShieldCheck,
  XCircle,
  Clock,
  CheckCircle,
  Search,
} from "lucide-react";

import { useEquipment } from "../../context/EquipmentContext";
import { useAuth } from "../../context/AuthContext";

import "./EquipmentVerification.css";

function EquipmentVerification() {
  const { equipment, verifyEquipment } = useEquipment();
  const { user } = useAuth();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const pendingCount = equipment.filter(
    (item) => (item.verificationStatus || "Pending") === "Pending"
  ).length;

  const verifiedCount = equipment.filter(
    (item) => item.verificationStatus === "Verified"
  ).length;

  const rejectedCount = equipment.filter(
    (item) => item.verificationStatus === "Rejected"
  ).length;

  const filteredEquipment = equipment.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (item.name || "").toLowerCase().includes(search) ||
      (item.id || "").toLowerCase().includes(search) ||
      (item.department || "").toLowerCase().includes(search);

    const matchesStatus =
      filterStatus === "All" ||
      (item.verificationStatus || "Pending") === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const handleVerification = (id, status) => {
    const message =
      status === "Verified"
        ? "Are you sure you want to verify this equipment?"
        : status === "Rejected"
        ? "Are you sure you want to reject this equipment?"
        : "Reset this equipment to Pending Verification?";

    if (!window.confirm(message)) return;

    verifyEquipment(
      id,
      status,
      user?.email || "Administrator"
    );
  };

  return (
    <section className="equipment-verification">
      <div className="verification-heading">
        <div>
          <h2>
            <ShieldCheck size={24} />
            Equipment Verification
          </h2>

          <p>
            Review equipment information and verify institutional
            equipment records.
          </p>
        </div>
      </div>

      <div className="verification-summary">
        <div className="verification-card pending">
          <Clock size={25} />
          <div>
            <h3>{pendingCount}</h3>
            <p>Pending Verification</p>
          </div>
        </div>

        <div className="verification-card verified">
          <CheckCircle size={25} />
          <div>
            <h3>{verifiedCount}</h3>
            <p>Verified Records</p>
          </div>
        </div>

        <div className="verification-card rejected">
          <XCircle size={25} />
          <div>
            <h3>{rejectedCount}</h3>
            <p>Rejected Records</p>
          </div>
        </div>
      </div>

      <div className="verification-filters">
        <div className="verification-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search equipment name, ID or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All Verification Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Verified">Verified</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="verification-table-wrapper">
        <table className="verification-table">
          <thead>
            <tr>
              <th>Equipment</th>
              <th>Equipment ID</th>
              <th>Department</th>
              <th>Verification Status</th>
              <th>Verified By</th>
              <th>Verification Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEquipment.length > 0 ? (
              filteredEquipment.map((item) => {
                const status =
                  item.verificationStatus || "Pending";

                return (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.id}</td>
                    <td>{item.department}</td>

                    <td>
                      <span
                        className={`verification-badge ${status.toLowerCase()}`}
                      >
                        {status}
                      </span>
                    </td>

                    <td>{item.verifiedBy || "—"}</td>

                    <td>
                      {item.verifiedAt
                        ? new Date(
                            item.verifiedAt
                          ).toLocaleDateString()
                        : "—"}
                    </td>

                    <td>
                      <div className="verification-actions">
                        {status !== "Verified" && (
                          <button
                            className="verify-action-btn"
                            onClick={() =>
                              handleVerification(item.id, "Verified")
                            }
                          >
                            <CheckCircle size={15} />
                            Verify
                          </button>
                        )}

                        {status !== "Rejected" && (
                          <button
                            className="reject-action-btn"
                            onClick={() =>
                              handleVerification(item.id, "Rejected")
                            }
                          >
                            <XCircle size={15} />
                            Reject
                          </button>
                        )}

                        {status !== "Pending" && (
                          <button
                            className="pending-action-btn"
                            onClick={() =>
                              handleVerification(item.id, "Pending")
                            }
                          >
                            Reset
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" className="verification-empty">
                  No equipment records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="verification-notice">
        <ShieldCheck size={18} />

        <p>
          Verify equipment records only after checking their
          information against reliable institutional records.
          This is currently a frontend demonstration.
        </p>
      </div>
    </section>
  );
}

export default EquipmentVerification;