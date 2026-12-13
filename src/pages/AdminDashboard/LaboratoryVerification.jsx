import { useMemo, useState } from "react";
import {
  ShieldCheck,
  Clock,
  CircleCheck,
  XCircle,
  Search,
  RotateCcw,
  Info,
} from "lucide-react";

import { useLaboratories } from "../../context/LaboratoryContext";
import "./LaboratoryVerification.css";

function LaboratoryVerification() {
  const { laboratories, verifyLaboratory } = useLaboratories();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Calculate verification summary.
  const pendingCount = laboratories.filter(
    (lab) => lab.verificationStatus === "Pending"
  ).length;

  const verifiedCount = laboratories.filter(
    (lab) => lab.verificationStatus === "Verified"
  ).length;

  const rejectedCount = laboratories.filter(
    (lab) => lab.verificationStatus === "Rejected"
  ).length;

  // Search and filter laboratories.
  const filteredLaboratories = useMemo(() => {
    return laboratories.filter((lab) => {
      const searchValue = searchTerm.toLowerCase();

      const matchesSearch =
        lab.name?.toLowerCase().includes(searchValue) ||
        lab.id?.toLowerCase().includes(searchValue) ||
        lab.department?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" ||
        lab.verificationStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [laboratories, searchTerm, statusFilter]);

  // Get administrator information.
  const getAdministratorEmail = () => {
    try {
      const savedUser = JSON.parse(
        localStorage.getItem("gcetUser") || "{}"
      );

      return savedUser.email || "Administrator";
    } catch (error) {
      return "Administrator";
    }
  };

  // Verify a laboratory.
  const handleVerify = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to verify this laboratory?"
    );

    if (!confirmed) return;

    verifyLaboratory(id, "Verified", getAdministratorEmail());
  };

  // Reject a laboratory.
  const handleReject = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to reject this laboratory?"
    );

    if (!confirmed) return;

    verifyLaboratory(id, "Rejected", getAdministratorEmail());
  };

  // Reset verification status.
  const handleReset = (id) => {
    const confirmed = window.confirm(
      "Reset this laboratory's verification status to Pending?"
    );

    if (!confirmed) return;

    verifyLaboratory(id, "Pending", "");
  };

  return (
    <section className="laboratory-verification">

      {/* Heading */}
      <div className="verification-heading">
        <div>
          <h2>
            <ShieldCheck size={24} />
            Laboratory Verification
          </h2>

          <p>
            Review and verify laboratory information before it is
            treated as approved inventory.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="verification-summary">

        <div className="verification-card pending">
          <Clock size={28} />

          <div>
            <h3>{pendingCount}</h3>
            <p>Pending</p>
          </div>
        </div>

        <div className="verification-card verified">
          <CircleCheck size={28} />

          <div>
            <h3>{verifiedCount}</h3>
            <p>Verified</p>
          </div>
        </div>

        <div className="verification-card rejected">
          <XCircle size={28} />

          <div>
            <h3>{rejectedCount}</h3>
            <p>Rejected</p>
          </div>
        </div>

      </div>

      {/* Search and Filter */}
      <div className="verification-filters">

        <div className="verification-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search laboratory, ID or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Verified">Verified</option>
          <option value="Rejected">Rejected</option>
        </select>

      </div>

      {/* Laboratory Verification Table */}
      <div className="verification-table-wrapper">

        <table className="verification-table">

          <thead>
            <tr>
              <th>Laboratory</th>
              <th>Laboratory ID</th>
              <th>Department</th>
              <th>Verification</th>
              <th>Verified By</th>
              <th>Verification Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredLaboratories.length > 0 ? (

              filteredLaboratories.map((lab) => (

                <tr key={lab.id}>

                  <td>{lab.name}</td>

                  <td>{lab.id}</td>

                  <td>{lab.department}</td>

                  <td>
                    <span
                      className={`verification-badge ${lab.verificationStatus?.toLowerCase()}`}
                    >
                      {lab.verificationStatus || "Pending"}
                    </span>
                  </td>

                  <td>
                    {lab.verifiedBy || "—"}
                  </td>

                  <td>
                    {lab.verifiedAt
                      ? new Date(lab.verifiedAt).toLocaleDateString()
                      : "—"}
                  </td>

                  <td>
                    <div className="verification-actions">

                      <button
                        type="button"
                        className="verify-action-btn"
                        onClick={() => handleVerify(lab.id)}
                        disabled={
                          lab.verificationStatus === "Verified"
                        }
                      >
                        Verify
                      </button>

                      <button
                        type="button"
                        className="reject-action-btn"
                        onClick={() => handleReject(lab.id)}
                        disabled={
                          lab.verificationStatus === "Rejected"
                        }
                      >
                        Reject
                      </button>

                      <button
                        type="button"
                        className="pending-action-btn"
                        onClick={() => handleReset(lab.id)}
                        title="Reset verification"
                        disabled={
                          lab.verificationStatus === "Pending"
                        }
                      >
                        <RotateCcw size={15} />
                      </button>

                    </div>
                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="7" className="verification-empty">
                  No laboratories found.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* Information Notice */}
      <div className="verification-notice">
        <Info size={19} />

        <span>
          Laboratory verification is currently stored in this
          browser. Official verification requires authorized
          institutional approval.
        </span>
      </div>

    </section>
  );
}

export default LaboratoryVerification;