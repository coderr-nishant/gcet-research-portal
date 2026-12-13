import { useState } from "react";
import { Search, Monitor, ShieldCheck } from "lucide-react";

import { useSoftware } from "../../context/SoftwareContext";
import "./Software.css";

function Software() {
  const { software } = useSoftware();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] =
    useState("All Departments");
  const [selectedCategory, setSelectedCategory] =
    useState("All Categories");

  const departments = [
    "All Departments",
    ...new Set(software.map((item) => item.department)),
  ];

  const categories = [
    "All Categories",
    ...new Set(software.map((item) => item.category)),
  ];

  const filteredSoftware = software.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.department.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDepartment =
      selectedDepartment === "All Departments" ||
      item.department === selectedDepartment;

    const matchesCategory =
      selectedCategory === "All Categories" ||
      item.category === selectedCategory;

    return matchesSearch && matchesDepartment && matchesCategory;
  });

  return (
    <div className="container software-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Software Inventory</h1>
          <p className="page-description">
            Explore research and engineering software available across departments.
          </p>
        </div>

        <div className="software-total">
          <Monitor size={20} />
          <span>{software.length} Software Records</span>
        </div>
      </div>

      <div className="software-demo-notice">
        <ShieldCheck size={20} />
        <p>
          Demonstration data only. Actual software licenses, versions,
          availability and validity must be verified by the institute.
        </p>
      </div>

      <div className="software-filter-section card">
        <div className="software-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search by software name, ID or department..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <select
          value={selectedDepartment}
          onChange={(event) => setSelectedDepartment(event.target.value)}
        >
          {departments.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>

        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="software-results">
        <p>
          Showing <strong>{filteredSoftware.length}</strong> of{" "}
          <strong>{software.length}</strong> software records
        </p>
      </div>

      {filteredSoftware.length > 0 ? (
        <div className="software-grid">
          {filteredSoftware.map((item) => (
            <div className="card software-card" key={item.id}>
              <div className="software-card-header">
                <div className="software-icon">
                  <Monitor size={25} />
                </div>

                <span
                  className={`software-status ${item.status
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {item.status}
                </span>
              </div>

              <span className="software-id">{item.id}</span>

              <h2>{item.name}</h2>

              <p className="software-description">
                {item.description}
              </p>

              <div className="software-information">
                <div>
                  <span>Department</span>
                  <strong>{item.department}</strong>
                </div>

                <div>
                  <span>Category</span>
                  <strong>{item.category}</strong>
                </div>

                <div>
                  <span>Version</span>
                  <strong>{item.version}</strong>
                </div>

                <div>
                  <span>License Type</span>
                  <strong>{item.licenseType}</strong>
                </div>

                <div>
                  <span>License Validity</span>
                  <strong>{item.validity}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card software-empty-state">
          <Monitor size={35} />
          <h3>No software records found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      )}
    </div>
  );
}

export default Software;