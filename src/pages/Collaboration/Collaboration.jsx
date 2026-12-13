import { useState } from "react";

import {
  Building2,
  Search,
  Handshake,
  FlaskConical,
  Mail,
  MapPin,
  FileText,
  Send,
  XCircle,
} from "lucide-react";

import collaborationData from "../../data/collaborationData";

import { useCollaboration } from "../../context/CollaborationContext";
import { useAuth } from "../../context/AuthContext";

import "./Collaboration.css";

function Collaboration() {
  const { user } = useAuth();

  const {
    collaborationRequests,
    addCollaborationRequest,
    withdrawCollaborationRequest,
  } = useCollaboration();

  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    researcherName: "",
    institutionName: "",
    email: user?.email || "",
    researchArea: "",
    facility: "",
    startDate: "",
    endDate: "",
    purpose: "",
  });

  const myRequests = collaborationRequests.filter(
    (request) =>
      request.email?.toLowerCase() === user?.email?.toLowerCase()
  );

  const filteredInstitutions = collaborationData.filter(
    (institution) => {
      const search = searchTerm.toLowerCase();

      return (
        institution.institutionName.toLowerCase().includes(search) ||
        institution.institutionType.toLowerCase().includes(search) ||
        institution.researchAreas.some((area) =>
          area.toLowerCase().includes(search)
        ) ||
        institution.facilities.some((facility) =>
          facility.toLowerCase().includes(search)
        )
      );
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      researcherName: "",
      institutionName: "",
      email: user?.email || "",
      researchArea: "",
      facility: "",
      startDate: "",
      endDate: "",
      purpose: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user?.email) {
      alert("Please log in before submitting a collaboration request.");
      return;
    }

    if (
      new Date(formData.startDate) <
      new Date(new Date().toDateString())
    ) {
      alert("Start date cannot be in the past.");
      return;
    }

    if (
      new Date(formData.endDate) <=
      new Date(formData.startDate)
    ) {
      alert("End date must be after the start date.");
      return;
    }

    const newRequest = {
      ...formData,
      email: user.email,
      requesterEmail: user.email,
    };

    const result = addCollaborationRequest(newRequest);

    if (!result) {
      alert("Unable to submit the collaboration request.");
      return;
    }

    resetForm();

    alert("Collaboration request submitted successfully!");
  };

  const handleWithdraw = (requestId) => {
    const confirmed = window.confirm(
      "Are you sure you want to withdraw this collaboration request?"
    );

    if (!confirmed) {
      return;
    }

    const success = withdrawCollaborationRequest(
      requestId,
      user?.email
    );

    if (success) {
      alert("Collaboration request withdrawn successfully.");
    } else {
      alert("Unable to withdraw this request.");
    }
  };

  return (
    <div className="collaboration-page container">
      <div className="collaboration-heading">
        <div>
          <h1 className="page-title">Research Collaboration</h1>

          <p className="page-description">
            Explore research partnerships and request access to
            shared research facilities.
          </p>
        </div>
      </div>

      <div className="collaboration-notice">
        <strong>Demonstration Data:</strong> All institutions and
        collaboration records displayed here are fictional examples.
        External access requires institutional approval.
      </div>

      <div className="collaboration-summary">
        <div className="collaboration-summary-card">
          <Building2 size={26} />
          <div>
            <h3>{collaborationData.length}</h3>
            <p>Demo Institutions</p>
          </div>
        </div>

        <div className="collaboration-summary-card">
          <FlaskConical size={26} />
          <div>
            <h3>
              {collaborationData.reduce(
                (total, item) => total + item.facilities.length,
                0
              )}
            </h3>
            <p>Facility Listings</p>
          </div>
        </div>

        <div className="collaboration-summary-card">
          <Handshake size={26} />
          <div>
            <h3>{myRequests.length}</h3>
            <p>My Submitted Requests</p>
          </div>
        </div>
      </div>

      <section className="partner-section">
        <div className="section-heading">
          <div>
            <h2>Partner Institution Directory</h2>
            <p>Explore the demonstration institution records.</p>
          </div>
        </div>

        <div className="collaboration-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search institution, research area or facility..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="partner-grid">
          {filteredInstitutions.length > 0 ? (
            filteredInstitutions.map((institution) => (
              <div className="partner-card" key={institution.id}>
                <div className="partner-card-header">
                  <div className="partner-icon">
                    <Building2 size={25} />
                  </div>

                  <span className="partner-status">
                    {institution.collaborationStatus}
                  </span>
                </div>

                <h3>{institution.institutionName}</h3>

                <p className="partner-type">
                  {institution.institutionType}
                </p>

                <p className="partner-description">
                  {institution.description}
                </p>

                <div className="partner-detail">
                  <MapPin size={17} />
                  <span>{institution.location}</span>
                </div>

                <div className="partner-detail">
                  <Mail size={17} />
                  <span>{institution.email}</span>
                </div>

                <div className="partner-detail">
                  <FileText size={17} />
                  <span>MoU: {institution.mouStatus}</span>
                </div>

                <div className="partner-tags">
                  <h4>Research Areas</h4>

                  <div className="tag-list">
                    {institution.researchAreas.map((area) => (
                      <span key={area}>{area}</span>
                    ))}
                  </div>
                </div>

                <div className="partner-tags">
                  <h4>Shared Facilities</h4>

                  <div className="tag-list">
                    {institution.facilities.map((facility) => (
                      <span key={facility}>{facility}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="collaboration-empty">
              No institutions found.
            </div>
          )}
        </div>
      </section>

      <section className="collaboration-form-section">
        <div className="collaboration-form-heading">
          <Send size={23} />

          <div>
            <h2>External Facility Access Request</h2>
            <p>
              Submit a demonstration request for research facility access.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="collaboration-form">
          <div className="collaboration-form-grid">
            <div className="collaboration-form-group">
              <label htmlFor="researcherName">Researcher Name</label>
              <input
                id="researcherName"
                type="text"
                name="researcherName"
                value={formData.researcherName}
                onChange={handleChange}
                placeholder="Enter researcher name"
                required
              />
            </div>

            <div className="collaboration-form-group">
              <label htmlFor="institutionName">Home Institution</label>
              <input
                id="institutionName"
                type="text"
                name="institutionName"
                value={formData.institutionName}
                onChange={handleChange}
                placeholder="Enter your institution"
                required
              />
            </div>

            <div className="collaboration-form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                readOnly
                required
              />
            </div>

            <div className="collaboration-form-group">
              <label htmlFor="researchArea">Research Area</label>
              <input
                id="researchArea"
                type="text"
                name="researchArea"
                value={formData.researchArea}
                onChange={handleChange}
                placeholder="Enter research area"
                required
              />
            </div>

            <div className="collaboration-form-group">
              <label htmlFor="facility">Required Facility</label>
              <select
                id="facility"
                name="facility"
                value={formData.facility}
                onChange={handleChange}
                required
              >
                <option value="">Select facility</option>

                {[
                  ...new Set(
                    collaborationData.flatMap(
                      (item) => item.facilities
                    )
                  ),
                ].map((facility) => (
                  <option key={facility} value={facility}>
                    {facility}
                  </option>
                ))}
              </select>
            </div>

            <div className="collaboration-form-group">
              <label htmlFor="startDate">Requested Start Date</label>
              <input
                id="startDate"
                type="date"
                name="startDate"
                min={new Date().toISOString().split("T")[0]}
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="collaboration-form-group">
              <label htmlFor="endDate">Requested End Date</label>
              <input
                id="endDate"
                type="date"
                name="endDate"
                min={
                  formData.startDate ||
                  new Date().toISOString().split("T")[0]
                }
                value={formData.endDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="collaboration-form-group full-width">
              <label htmlFor="purpose">Research Purpose</label>
              <textarea
                id="purpose"
                name="purpose"
                rows="4"
                value={formData.purpose}
                onChange={handleChange}
                placeholder="Explain why you need access to this facility..."
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            Submit Access Request
          </button>
        </form>
      </section>

      <section className="collaboration-requests-section">
        <h2>My Submitted Access Requests</h2>

        {myRequests.length === 0 ? (
          <div className="collaboration-empty">
            No access requests submitted yet.
          </div>
        ) : (
          <div className="collaboration-table-wrapper">
            <table className="collaboration-table">
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Researcher</th>
                  <th>Institution</th>
                  <th>Facility</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {myRequests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.id}</td>
                    <td>{request.researcherName}</td>
                    <td>{request.institutionName}</td>
                    <td>{request.facility}</td>
                    <td>{request.startDate}</td>
                    <td>{request.endDate}</td>

                    <td>
                      <span className="collaboration-request-status">
                        {request.status}
                      </span>
                    </td>

                    <td>
                      {request.status === "Pending Review" ? (
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => handleWithdraw(request.id)}
                        >
                          <XCircle size={16} />
                          Withdraw
                        </button>
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Collaboration;