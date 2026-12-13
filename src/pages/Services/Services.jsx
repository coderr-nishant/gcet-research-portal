import { useState } from "react";
import {
  Wrench,
  Search,
  ClipboardList,
  Clock,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

import { useServices } from "../../context/ServiceContext";
import { useEquipment } from "../../context/EquipmentContext";
import { useAuth } from "../../context/AuthContext";

import "./Services.css";

function Services() {
  const { serviceRequests, addServiceRequest } = useServices();
  const { equipment } = useEquipment();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    requester: "",
    equipmentId: "",
    issueType: "",
    urgency: "",
    description: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      requester: "",
      equipmentId: "",
      issueType: "",
      urgency: "",
      description: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedEquipment = equipment.find(
      (item) => item.id === formData.equipmentId
    );

    if (!selectedEquipment) {
      setMessage("Please select valid equipment.");
      return;
    }

    if (!user?.email) {
      setMessage("Please log in before submitting a maintenance request.");
      return;
    }

    const newRequest = {
      equipmentId: selectedEquipment.id,
      equipmentName: selectedEquipment.name,
      department: selectedEquipment.department,
      requester: formData.requester.trim(),
      requesterEmail: user.email,
      issueType: formData.issueType,
      urgency: formData.urgency,
      description: formData.description.trim(),
      date: new Date().toISOString().split("T")[0],
    };

    const result = addServiceRequest(newRequest);

    if (result === false) {
      setMessage("Unable to submit your maintenance request.");
      return;
    }

    setMessage("Maintenance request submitted successfully!");

    resetForm();
  };

  const filteredRequests = serviceRequests.filter((request) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      request.id?.toLowerCase().includes(search) ||
      request.equipmentName?.toLowerCase().includes(search) ||
      request.requester?.toLowerCase().includes(search);

    const matchesStatus =
      selectedStatus === "All" ||
      request.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const getStatusClass = (status) => {
    return status.toLowerCase().replaceAll(" ", "-");
  };

  const statusCounts = {
    total: serviceRequests.length,
    submitted: serviceRequests.filter(
      (request) => request.status === "Submitted"
    ).length,
    inProgress: serviceRequests.filter(
      (request) => request.status === "In Progress"
    ).length,
    resolved: serviceRequests.filter(
      (request) => request.status === "Resolved"
    ).length,
  };

  return (
    <div className="services-page container">
      <h1 className="page-title">Services & Maintenance</h1>

      <p className="page-description">
        Report equipment problems and track maintenance requests.
      </p>

      <div className="services-notice">
        <strong>Demonstration Data:</strong> The displayed tickets
        are illustrative records, not actual GCET maintenance reports.
      </div>

      <div className="service-summary">
        <div className="service-summary-card">
          <ClipboardList size={25} />
          <div>
            <h3>{statusCounts.total}</h3>
            <p>Total Requests</p>
          </div>
        </div>

        <div className="service-summary-card">
          <Clock size={25} />
          <div>
            <h3>{statusCounts.submitted}</h3>
            <p>Submitted</p>
          </div>
        </div>

        <div className="service-summary-card">
          <Wrench size={25} />
          <div>
            <h3>{statusCounts.inProgress}</h3>
            <p>In Progress</p>
          </div>
        </div>

        <div className="service-summary-card">
          <CheckCircle size={25} />
          <div>
            <h3>{statusCounts.resolved}</h3>
            <p>Resolved</p>
          </div>
        </div>
      </div>

      <div className="service-layout">
        <section className="service-form-section">
          <h2>
            <Wrench size={21} />
            Raise a Maintenance Request
          </h2>

          <form onSubmit={handleSubmit} className="service-form">
            <div className="service-form-group">
              <label htmlFor="requester">Requester Name</label>
              <input
                id="requester"
                type="text"
                name="requester"
                placeholder="Enter your name"
                value={formData.requester}
                onChange={handleChange}
                required
              />
            </div>

            <div className="service-form-group">
              <label htmlFor="equipmentId">Select Equipment</label>

              <select
                id="equipmentId"
                name="equipmentId"
                value={formData.equipmentId}
                onChange={handleChange}
                required
              >
                <option value="">Choose equipment</option>

                {equipment.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.id})
                  </option>
                ))}
              </select>
            </div>

            <div className="service-form-group">
              <label htmlFor="issueType">Issue Type</label>

              <select
                id="issueType"
                name="issueType"
                value={formData.issueType}
                onChange={handleChange}
                required
              >
                <option value="">Select issue type</option>
                <option value="Equipment Malfunction">
                  Equipment Malfunction
                </option>
                <option value="Maintenance Required">
                  Maintenance Required
                </option>
                <option value="Calibration">Calibration</option>
                <option value="Software Issue">Software Issue</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="service-form-group">
              <label htmlFor="urgency">Urgency</label>

              <select
                id="urgency"
                name="urgency"
                value={formData.urgency}
                onChange={handleChange}
                required
              >
                <option value="">Select urgency</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div className="service-form-group">
              <label htmlFor="description">Issue Description</label>

              <textarea
                id="description"
                name="description"
                placeholder="Describe the problem..."
                value={formData.description}
                onChange={handleChange}
                rows="5"
                required
              />
            </div>

            {message && (
              <div
                className="booking-message"
                role="status"
              >
                {message}
              </div>
            )}

            <button type="submit" className="btn btn-primary">
              Submit Maintenance Request
            </button>
          </form>
        </section>

        <section className="service-info-section">
          <div className="service-info-card">
            <AlertTriangle size={25} />
            <h3>Report Equipment Issues</h3>
            <p>
              Report malfunctions, maintenance requirements,
              calibration problems and other equipment-related issues.
            </p>
          </div>

          <div className="service-info-card">
            <ClipboardList size={25} />
            <h3>Track Your Requests</h3>
            <p>
              Each request receives a unique ticket ID that can
              be used to identify and track its progress.
            </p>
          </div>

          <div className="service-info-card">
            <Clock size={25} />
            <h3>Request Status</h3>
            <p>
              Requests move through different stages, from
              submission to assignment, maintenance and resolution.
            </p>
          </div>
        </section>
      </div>

      <section className="service-records-section">
        <h2>Maintenance Request Records</h2>

        <div className="service-record-filters">
          <div className="service-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search by ticket, equipment or requester..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Submitted">Submitted</option>
            <option value="Assigned">Assigned</option>
            <option value="In Progress">In Progress</option>
            <option value="Awaiting Parts">Awaiting Parts</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        <div className="service-table-wrapper">
          <table className="service-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Equipment</th>
                <th>Requester</th>
                <th>Issue Type</th>
                <th>Urgency</th>
                <th>Date</th>
                <th>Assigned To</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.length > 0 ? (
                filteredRequests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.id}</td>
                    <td>{request.equipmentName}</td>
                    <td>{request.requester}</td>
                    <td>{request.issueType}</td>

                    <td>
                      <span
                        className={`urgency-badge ${request.urgency.toLowerCase()}`}
                      >
                        {request.urgency}
                      </span>
                    </td>

                    <td>{request.date}</td>
                    <td>{request.assignedTo}</td>

                    <td>
                      <span
                        className={`service-status ${getStatusClass(request.status)}`}
                      >
                        {request.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="service-no-records">
                    No maintenance requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Services;