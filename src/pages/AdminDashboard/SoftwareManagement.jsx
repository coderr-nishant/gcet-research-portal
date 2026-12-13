import { useState } from "react";
import {
  Plus,
  Pencil,
  X,
  Save,
  Monitor,
} from "lucide-react";

import { useSoftware } from "../../context/SoftwareContext";
import "./SoftwareManagement.css";

const initialFormData = {
  id: "",
  name: "",
  department: "",
  category: "",
  version: "",
  licenseType: "",
  validity: "",
  status: "Available",
  description: "",
};

function SoftwareManagement() {
  const { software, addSoftware, updateSoftware } = useSoftware();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAdd = () => {
    setEditingId(null);
    setFormData(initialFormData);
    setError("");
    setShowForm(true);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({ ...item });
    setError("");
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(initialFormData);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const softwareId = formData.id.trim();

    const duplicateId = software.some(
      (item) =>
        item.id.toLowerCase() === softwareId.toLowerCase() &&
        item.id !== editingId
    );

    if (duplicateId) {
      setError("This Software ID already exists.");
      return;
    }

    const softwareRecord = {
      ...formData,
      id: softwareId,
      name: formData.name.trim(),
      department: formData.department.trim(),
      category: formData.category.trim(),
      version: formData.version.trim(),
      licenseType: formData.licenseType.trim(),
      validity: formData.validity.trim(),
      description: formData.description.trim(),
    };

    if (editingId) {
      updateSoftware(editingId, softwareRecord);
      alert("Software updated successfully.");
    } else {
      addSoftware(softwareRecord);
      alert("Software added successfully.");
    }

    handleCancel();
  };

  const handleStatusChange = (id, status) => {
    updateSoftware(id, { status });
  };

  return (
    <section className="software-management">

      <div className="software-management-heading">
        <div>
          <h2>Software Management</h2>
          <p>
            Add, edit and manage institutional software records.
          </p>
        </div>

        <button
          className="software-add-btn"
          onClick={handleAdd}
        >
          <Plus size={18} />
          Add Software
        </button>
      </div>

      {showForm && (
        <div className="software-form-card">

          <div className="software-form-heading">
            <h3>
              {editingId ? "Edit Software" : "Add New Software"}
            </h3>

            <button
              type="button"
              className="software-close-btn"
              onClick={handleCancel}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="software-form-grid">

              <div className="software-input">
                <label>Software ID *</label>
                <input
                  name="id"
                  value={formData.id}
                  onChange={handleChange}
                  placeholder="Example: GCET-SW-001"
                  disabled={Boolean(editingId)}
                  required
                />
              </div>

              <div className="software-input">
                <label>Software Name *</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter software name"
                  required
                />
              </div>

              <div className="software-input">
                <label>Department *</label>
                <input
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="Enter department"
                  required
                />
              </div>

              <div className="software-input">
                <label>Category *</label>
                <input
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="Enter category"
                  required
                />
              </div>

              <div className="software-input">
                <label>Version *</label>
                <input
                  name="version"
                  value={formData.version}
                  onChange={handleChange}
                  placeholder="Example: 2025"
                  required
                />
              </div>

              <div className="software-input">
                <label>License Type *</label>
                <select
                  name="licenseType"
                  value={formData.licenseType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select License Type</option>
                  <option value="Institutional License">
                    Institutional License
                  </option>
                  <option value="Department License">
                    Department License
                  </option>
                  <option value="Open Source">
                    Open Source
                  </option>
                  <option value="Academic License">
                    Academic License
                  </option>
                </select>
              </div>

              <div className="software-input">
                <label>License Validity *</label>
                <input
                  name="validity"
                  value={formData.validity}
                  onChange={handleChange}
                  placeholder="Example: December 2027"
                  required
                />
              </div>

              <div className="software-input">
                <label>Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Available">Available</option>
                  <option value="Limited">Limited</option>
                  <option value="Unavailable">Unavailable</option>
                </select>
              </div>

              <div className="software-input software-description-input">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter software description"
                  rows="3"
                  required
                />
              </div>

            </div>

            {error && (
              <p className="software-form-error">{error}</p>
            )}

            <div className="software-form-actions">

              <button
                type="button"
                className="software-cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="software-save-btn"
              >
                <Save size={17} />
                {editingId ? "Save Changes" : "Add Software"}
              </button>

            </div>

          </form>
        </div>
      )}

      <div className="software-management-table-card">

        <div className="software-management-table-heading">
          <h3>
            <Monitor size={20} />
            Software Records
          </h3>

          <span>{software.length} Records</span>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">

            <thead>
              <tr>
                <th>Software ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Version</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {software.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.department}</td>
                  <td>{item.version}</td>

                  <td>
                    <select
                      className="software-status-select"
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(item.id, e.target.value)
                      }
                    >
                      <option value="Available">Available</option>
                      <option value="Limited">Limited</option>
                      <option value="Unavailable">Unavailable</option>
                    </select>
                  </td>

                  <td>
                    <button
                      className="software-edit-btn"
                      onClick={() => handleEdit(item)}
                    >
                      <Pencil size={15} />
                      Edit
                    </button>
                  </td>
                </tr>
              ))}

              {software.length === 0 && (
                <tr>
                  <td colSpan="6">
                    No software records available.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>

      <div className="software-management-notice">
        These controls currently update demonstration records stored
        in this browser. Actual license information must be verified
        by the institute.
      </div>

    </section>
  );
}

export default SoftwareManagement;