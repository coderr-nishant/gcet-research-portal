import { useMemo, useState } from "react";

import {
  Users,
  UserPlus,
  Search,
  Pencil,
  Trash2,
  UserCheck,
  UserX,
  X,
  Save,
} from "lucide-react";

import { useUsers } from "../../context/UserContext";
import { useAuth } from "../../context/AuthContext";
import "./UserManagement.css";

function UserManagement() {
  const {
    users,
    addUser,
    updateUser,
    updateUserStatus,
    deleteUser,
  } = useUsers();

  const { user: currentUser } = useAuth();

  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    role: "user",
  });

  const activeUsers = users.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveUsers = users.filter(
    (item) => item.status === "Inactive"
  ).length;

  const adminUsers = users.filter(
    (item) => item.role === "admin"
  ).length;

  const filteredUsers = useMemo(() => {
    return users.filter((item) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        (item.name || "").toLowerCase().includes(search) ||
        (item.email || "").toLowerCase().includes(search) ||
        (item.department || "").toLowerCase().includes(search);

      const matchesRole =
        roleFilter === "All" || item.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchTerm, roleFilter, statusFilter]);

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      department: "",
      role: "user",
    });

    setEditingUser(null);
    setShowForm(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleAddUser = () => {
    setEditingUser(null);

    setFormData({
      name: "",
      email: "",
      department: "",
      role: "user",
    });

    setShowForm(true);
  };

  const handleEditUser = (selectedUser) => {
    setEditingUser(selectedUser);

    setFormData({
      name: selectedUser.name,
      email: selectedUser.email,
      department: selectedUser.department,
      role: selectedUser.role,
    });

    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.department.trim()
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    if (editingUser) {
      updateUser(editingUser.id, {
        name: formData.name,
        department: formData.department,
        role: formData.role,
      });

      alert("User details updated successfully.");
    } else {
      const result = addUser(formData);

      if (!result.success) {
        alert(result.message);
        return;
      }

      alert("User added to the demonstration directory.");
    }

    resetForm();
  };

  const handleStatusChange = (selectedUser) => {
    if (
      selectedUser.email.toLowerCase() ===
      currentUser?.email?.toLowerCase()
    ) {
      alert("You cannot change the status of your current account.");
      return;
    }

    const newStatus =
      selectedUser.status === "Active" ? "Inactive" : "Active";

    const confirmed = window.confirm(
      `Are you sure you want to ${newStatus.toLowerCase()} ${selectedUser.name}?`
    );

    if (!confirmed) return;

    updateUserStatus(selectedUser.id, newStatus);

    alert(`User ${newStatus.toLowerCase()} successfully.`);
  };

  const handleDeleteUser = (selectedUser) => {
    if (
      selectedUser.email.toLowerCase() ===
      currentUser?.email?.toLowerCase()
    ) {
      alert("You cannot delete your current account.");
      return;
    }

    const confirmed = window.confirm(
      `Permanently remove ${selectedUser.name} from the user directory?`
    );

    if (!confirmed) return;

    deleteUser(selectedUser.id);

    alert("User removed from the directory.");
  };

  return (
    <section className="admin-section user-management-section">

      {/* Section Heading */}

      <div className="admin-section-heading">
        <div>
          <h2>User Management</h2>
          <p>
            Manage the portal's demonstration user directory,
            departments, roles and account statuses.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={handleAddUser}
        >
          <UserPlus size={18} />
          Add User
        </button>
      </div>

      {/* Summary Cards */}

      <div className="user-management-summary">

        <div className="user-management-summary-card">
          <Users size={23} />
          <div>
            <h3>{users.length}</h3>
            <p>Total Users</p>
          </div>
        </div>

        <div className="user-management-summary-card">
          <UserCheck size={23} />
          <div>
            <h3>{activeUsers}</h3>
            <p>Active Users</p>
          </div>
        </div>

        <div className="user-management-summary-card">
          <UserX size={23} />
          <div>
            <h3>{inactiveUsers}</h3>
            <p>Inactive Users</p>
          </div>
        </div>

        <div className="user-management-summary-card">
          <UserCheck size={23} />
          <div>
            <h3>{adminUsers}</h3>
            <p>Administrators</p>
          </div>
        </div>

      </div>

      {/* Add / Edit User Form */}

      {showForm && (
        <div className="user-management-form">

          <div className="user-management-form-heading">
            <h3>
              {editingUser ? "Edit User Details" : "Add New User"}
            </h3>

            <button
              type="button"
              className="user-form-close"
              onClick={resetForm}
              aria-label="Close form"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="user-form-grid">

              <div>
                <label htmlFor="user-name">Full Name *</label>
                <input
                  id="user-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div>
                <label htmlFor="user-email">Email Address *</label>
                <input
                  id="user-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email address"
                  required
                  disabled={Boolean(editingUser)}
                />
              </div>

              <div>
                <label htmlFor="user-department">Department *</label>
                <input
                  id="user-department"
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  placeholder="Enter department"
                  required
                />
              </div>

              <div>
                <label htmlFor="user-role">User Role *</label>
                <select
                  id="user-role"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                >
                  <option value="user">User</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

            </div>

            <div className="user-form-actions">

              <button
                type="submit"
                className="btn btn-primary"
              >
                <Save size={17} />
                {editingUser ? "Save Changes" : "Add User"}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Cancel
              </button>

            </div>

          </form>
        </div>
      )}

      {/* Search and Filters */}

      <div className="user-management-filters">

        <div className="user-management-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search by name, email or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="All">All Roles</option>
          <option value="user">Users</option>
          <option value="admin">Administrators</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

      </div>

      {/* User Directory */}

      <div className="admin-table-wrapper">

        <table className="admin-table">

          <thead>
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Role</th>
              <th>Status</th>
              <th>Registered On</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredUsers.length > 0 ? (
              filteredUsers.map((item) => {
                const isCurrentUser =
                  item.email.toLowerCase() ===
                  currentUser?.email?.toLowerCase();

                return (
                  <tr key={item.id}>

                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.department}</td>

                    <td>
                      <span
                        className={`status-badge ${
                          item.role === "admin" ? "approved" : "pending"
                        }`}
                      >
                        {item.role === "admin" ? "Administrator" : "User"}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`status-badge ${
                          item.status === "Active" ? "approved" : "rejected"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>

                    <td>
                      <div className="user-management-actions">

                        <button
                          type="button"
                          className="user-action-btn edit"
                          title="Edit user"
                          onClick={() => handleEditUser(item)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className="user-action-btn status"
                          title={
                            item.status === "Active"
                              ? "Deactivate user"
                              : "Activate user"
                          }
                          disabled={isCurrentUser}
                          onClick={() => handleStatusChange(item)}
                        >
                          {item.status === "Active" ? (
                            <UserX size={16} />
                          ) : (
                            <UserCheck size={16} />
                          )}
                        </button>

                        <button
                          type="button"
                          className="user-action-btn delete"
                          title="Delete user"
                          disabled={isCurrentUser}
                          onClick={() => handleDeleteUser(item)}
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="8" className="user-management-empty">
                  No users found. Add a user or change your filters.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

      <div className="user-management-notice">
        <strong>Demonstration Notice:</strong> This directory stores
        user records in browser localStorage. Adding or changing a
        directory record does not create, modify or deactivate an
        authenticated login account. Secure user administration
        requires backend authentication and authorization.
      </div>

    </section>
  );
}

export default UserManagement;