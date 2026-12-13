import { useState } from "react";
import {
  Plus,
  Pencil,
  X,
  Save,
  Package,
} from "lucide-react";

import { useEquipment } from "../../context/EquipmentContext";
import "./EquipmentManagement.css";

const initialFormData = {
  id: "",
  name: "",
  model: "",
  department: "",
  laboratory: "",
  category: "",
  manufacturer: "",
  status: "Available",
  location: "",
  capabilities: "",
};

function EquipmentManagement() {
  const { equipment, addEquipment, updateEquipment } =
    useEquipment();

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

    setFormData({
      ...item,
      capabilities: item.capabilities.join(", "),
    });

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

    const equipmentId = formData.id.trim();

    if (!equipmentId) {
      setError("Equipment ID is required.");
      return;
    }

    const duplicateId = equipment.some(
      (item) =>
        item.id.toLowerCase() === equipmentId.toLowerCase() &&
        item.id !== editingId
    );

    if (duplicateId) {
      setError("This Equipment ID already exists.");
      return;
    }

    const capabilities = formData.capabilities
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (capabilities.length === 0) {
      setError("Please enter at least one capability.");
      return;
    }

    const equipmentRecord = {
      ...formData,
      id: equipmentId,
      name: formData.name.trim(),
      model: formData.model.trim(),
      department: formData.department.trim(),
      laboratory: formData.laboratory.trim(),
      category: formData.category.trim(),
      manufacturer: formData.manufacturer.trim(),
      location: formData.location.trim(),
      capabilities,
    };

    if (editingId) {
      updateEquipment(editingId, equipmentRecord);
      alert("Equipment updated successfully.");
    } else {
      addEquipment(equipmentRecord);
      alert("Equipment added successfully.");
    }

    handleCancel();
  };

  const handleStatusChange = (id, status) => {
    updateEquipment(id, { status });
  };

  return (
    <section className="equipment-management">

      <div className="management-heading">
        <div>
          <h2>Equipment Management</h2>
          <p>
            Add, edit and update research equipment records.
          </p>
        </div>

        <button
          className="management-add-btn"
          onClick={handleAdd}
        >
          <Plus size={18} />
          Add Equipment
        </button>
      </div>

      {showForm && (
        <div className="equipment-form-card">

          <div className="equipment-form-heading">
            <h3>
              {editingId ? "Edit Equipment" : "Add New Equipment"}
            </h3>

            <button
              type="button"
              className="form-close-btn"
              onClick={handleCancel}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="equipment-form-grid">

              <div className="management-input">
                <label>Equipment ID *</label>
                <input
                  name="id"
                  value={formData.id}
                  onChange={handleChange}
                  placeholder="Example: GCET-EQ-001"
                  required
                />
              </div>

              <div className="management-input">
                <label>Equipment Name *</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter equipment name"
                  required
                />
              </div>

              <div className="management-input">
                <label>Model *</label>
                <input
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  placeholder="Enter model"
                  required
                />
              </div>

              <div className="management-input">
                <label>Manufacturer *</label>
                <input
                  name="manufacturer"
                  value={formData.manufacturer}
                  onChange={handleChange}
                  placeholder="Enter manufacturer"
                  required
                />
              </div>

              <div className="management-input">
                <label>Department *</label>
                <input
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="Enter department"
                  required
                />
              </div>

              <div className="management-input">
                <label>Laboratory *</label>
                <input
                  name="laboratory"
                  value={formData.laboratory}
                  onChange={handleChange}
                  placeholder="Enter laboratory"
                  required
                />
              </div>

              <div className="management-input">
                <label>Category *</label>
                <input
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="Enter category"
                  required
                />
              </div>

              <div className="management-input">
                <label>Location *</label>
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Building, floor or room"
                  required
                />
              </div>

              <div className="management-input">
                <label>Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Available">Available</option>
                  <option value="In Use">In Use</option>
                  <option value="Under Maintenance">
                    Under Maintenance
                  </option>
                </select>
              </div>

              <div className="management-input">
                <label>Capabilities *</label>
                <input
                  name="capabilities"
                  value={formData.capabilities}
                  onChange={handleChange}
                  placeholder="Signal Analysis, Testing"
                  required
                />
                <small>Separate multiple capabilities with commas.</small>
              </div>

            </div>

            {error && (
              <p className="equipment-form-error">
                {error}
              </p>
            )}

            <div className="equipment-form-actions">

              <button
                type="button"
                className="management-cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="management-save-btn"
              >
                <Save size={17} />
                {editingId ? "Save Changes" : "Add Equipment"}
              </button>

            </div>

          </form>
        </div>
      )}

      <div className="management-table-card">

        <div className="management-table-heading">
          <h3>
            <Package size={20} />
            Equipment Records
          </h3>

          <span>{equipment.length} Records</span>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table management-table">

            <thead>
              <tr>
                <th>Equipment ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Laboratory</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {equipment.map((item) => (
                <tr key={item.id}>

                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.department}</td>
                  <td>{item.laboratory}</td>

                  <td>
                    <select
                      className="management-status-select"
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(item.id, e.target.value)
                      }
                    >
                      <option value="Available">Available</option>
                      <option value="In Use">In Use</option>
                      <option value="Under Maintenance">
                        Under Maintenance
                      </option>
                    </select>
                  </td>

                  <td>
                    <button
                      className="management-edit-btn"
                      onClick={() => handleEdit(item)}
                    >
                      <Pencil size={15} />
                      Edit
                    </button>
                  </td>

                </tr>
              ))}

              {equipment.length === 0 && (
                <tr>
                  <td colSpan="6">
                    No equipment records available.
                  </td>
                </tr>
              )}

            </tbody>

          </table>
        </div>

      </div>

      <div className="management-demo-notice">
        These controls currently update demonstration data stored
        in this browser. Backend authentication, database storage
        and server-side authorization will be implemented later.
      </div>

    </section>
  );
}

export default EquipmentManagement;