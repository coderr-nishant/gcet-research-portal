import { useState } from "react";
import { Plus, Pencil, X, Save, Building2 } from "lucide-react";

import { useLaboratories } from "../../context/LaboratoryContext";
import { useEquipment } from "../../context/EquipmentContext";

import "./LaboratoryManagement.css";

function LaboratoryManagement() {
  const { laboratories, addLaboratory, updateLaboratory } =
    useLaboratories();

  const { equipment } = useEquipment();

  const initialForm = {
    id: "",
    name: "",
    department: "",
    building: "",
    floor: "",
    room: "",
    description: "",
    activities: "",
    access: "",
    equipmentIds: ""
  };

  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (laboratory) => {
    setFormData({
      id: laboratory.id,
      name: laboratory.name,
      department: laboratory.department,
      building: laboratory.building,
      floor: laboratory.floor,
      room: laboratory.room,
      description: laboratory.description,
      activities: (laboratory.activities || []).join(", "),
      access: laboratory.access,
      equipmentIds: (laboratory.equipmentIds || []).join(", ")
    });

    setEditingId(laboratory.id);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const laboratoryId = formData.id.trim();

    if (!laboratoryId || !formData.name.trim()) {
      alert("Laboratory ID and name are required.");
      return;
    }

    // Prevent duplicate laboratory IDs.
    const duplicate = laboratories.some(
      (lab) => lab.id === laboratoryId && lab.id !== editingId
    );

    if (duplicate) {
      alert("This laboratory ID already exists.");
      return;
    }

    // Convert comma-separated values into arrays.
    const activities = formData.activities
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const equipmentIds = [
      ...new Set(
        formData.equipmentIds
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      )
    ];

    // Check whether entered equipment IDs exist.
    const invalidEquipmentIds = equipmentIds.filter(
      (id) => !equipment.some((item) => item.id === id)
    );

    if (invalidEquipmentIds.length > 0) {
      alert(
        `These equipment IDs do not exist: ${invalidEquipmentIds.join(", ")}`
      );
      return;
    }

    const laboratoryData = {
      ...formData,
      id: laboratoryId,
      name: formData.name.trim(),
      department: formData.department.trim(),
      building: formData.building.trim(),
      floor: formData.floor.trim(),
      room: formData.room.trim(),
      description: formData.description.trim(),
      activities,
      access: formData.access.trim(),
      equipmentIds
    };

    if (editingId) {
      updateLaboratory(editingId, laboratoryData);
      alert("Laboratory updated successfully.");
    } else {
      addLaboratory(laboratoryData);
      alert("Laboratory added successfully.");
    }

    resetForm();
  };

  return (
    <section className="laboratory-management">
      <div className="management-heading">
        <div>
          <h2>
            <Building2 size={23} />
            Laboratory Management
          </h2>
          <p>Add, edit and manage laboratory records.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add Laboratory
        </button>
      </div>

      {showForm && (
        <form className="laboratory-management-form" onSubmit={handleSubmit}>
          <div className="management-form-heading">
            <h3>{editingId ? "Edit Laboratory" : "Add New Laboratory"}</h3>

            <button type="button" onClick={resetForm}>
              <X size={20} />
            </button>
          </div>

          <div className="management-form-grid">
            <div className="form-group">
              <label>Laboratory ID *</label>
              <input
                name="id"
                value={formData.id}
                onChange={handleChange}
                placeholder="Example: GCET-LAB-005"
                required
                disabled={Boolean(editingId)}
              />
            </div>

            <div className="form-group">
              <label>Laboratory Name *</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter laboratory name"
                required
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="Enter department"
              />
            </div>

            <div className="form-group">
              <label>Building</label>
              <input
                name="building"
                value={formData.building}
                onChange={handleChange}
                placeholder="Enter building"
              />
            </div>

            <div className="form-group">
              <label>Floor</label>
              <input
                name="floor"
                value={formData.floor}
                onChange={handleChange}
                placeholder="Enter floor"
              />
            </div>

            <div className="form-group">
              <label>Room</label>
              <input
                name="room"
                value={formData.room}
                onChange={handleChange}
                placeholder="Enter room number"
              />
            </div>

            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the laboratory"
                rows="3"
              />
            </div>

            <div className="form-group full-width">
              <label>Research Activities</label>
              <input
                name="activities"
                value={formData.activities}
                onChange={handleChange}
                placeholder="Example: Signal Analysis, Circuit Testing"
              />
              <small>Separate multiple activities using commas.</small>
            </div>

            <div className="form-group full-width">
              <label>Access Requirements</label>
              <textarea
                name="access"
                value={formData.access}
                onChange={handleChange}
                placeholder="Enter laboratory access requirements"
                rows="2"
              />
            </div>

            <div className="form-group full-width">
              <label>Associated Equipment IDs</label>
              <input
                name="equipmentIds"
                value={formData.equipmentIds}
                onChange={handleChange}
                placeholder="Example: DEMO-EQ-001, DEMO-EQ-002"
              />
              <small>
                Enter existing equipment IDs separated by commas.
              </small>
            </div>
          </div>

          <div className="management-form-actions">
            <button type="button" className="btn btn-secondary" onClick={resetForm}>
              Cancel
            </button>

            <button type="submit" className="btn btn-primary">
              <Save size={17} />
              {editingId ? "Update Laboratory" : "Save Laboratory"}
            </button>
          </div>
        </form>
      )}

      <div className="laboratory-management-table-wrapper">
        <table className="laboratory-management-table">
          <thead>
            <tr>
              <th>Laboratory ID</th>
              <th>Laboratory Name</th>
              <th>Department</th>
              <th>Location</th>
              <th>Equipment Records</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {laboratories.map((lab) => (
              <tr key={lab.id}>
                <td>{lab.id}</td>
                <td>{lab.name}</td>
                <td>{lab.department}</td>
                <td>
                  {lab.building}, {lab.floor}, {lab.room}
                </td>
                <td>{lab.equipmentIds?.length || 0}</td>
                <td>
                  <button
                    className="management-edit-btn"
                    onClick={() => handleEdit(lab)}
                  >
                    <Pencil size={15} />
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="management-demo-notice">
        Laboratory records are currently stored in this browser only.
        Verify institutional information before official publication.
      </div>
    </section>
  );
}

export default LaboratoryManagement;