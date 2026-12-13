import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Microscope,
  MapPin,
  Building2,
  ShieldCheck,
  Clock,
  XCircle
} from "lucide-react";

import { useEquipment } from "../../context/EquipmentContext";
import "./Equipment.css";

function Equipment() {
  const { equipment } = useEquipment();

  const [searchTerm, setSearchTerm] = useState("");
  const [department, setDepartment] = useState("All");
  const [category, setCategory] = useState("All");
  const [availability, setAvailability] = useState("All");

  const departments = [
    "All",
    ...new Set(equipment.map((item) => item.department))
  ];

  const categories = [
    "All",
    ...new Set(equipment.map((item) => item.category))
  ];

  const filteredEquipment = equipment.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(search) ||
      item.id.toLowerCase().includes(search) ||
      item.model.toLowerCase().includes(search) ||
      item.capabilities.some((capability) =>
        capability.toLowerCase().includes(search)
      );

    const matchesDepartment =
      department === "All" || item.department === department;

    const matchesCategory =
      category === "All" || item.category === category;

    const matchesAvailability =
      availability === "All" || item.status === availability;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesCategory &&
      matchesAvailability
    );
  });

  const getVerificationDetails = (status) => {
    switch (status) {
      case "Verified":
        return {
          label: "Verified",
          className: "verified",
          icon: <ShieldCheck size={14} />
        };

      case "Rejected":
        return {
          label: "Rejected",
          className: "rejected",
          icon: <XCircle size={14} />
        };

      default:
        return {
          label: "Pending Verification",
          className: "pending",
          icon: <Clock size={14} />
        };
    }
  };

  return (
    <div className="equipment-page container">

      <div className="equipment-heading">
        <div>
          <span className="section-label">RESEARCH RESOURCES</span>

          <h1 className="page-title">Equipment Inventory</h1>

          <p className="page-description">
            Discover research equipment and facilities across departments.
          </p>
        </div>
      </div>

      <div className="demo-notice">
        Demonstration inventory — replace these records with verified
        institutional equipment data before publication.
      </div>

      <div className="equipment-summary">

        <div className="summary-card">
          <Microscope size={25} />

          <div>
            <h2>{equipment.length}</h2>
            <p>Total Equipment</p>
          </div>
        </div>

        <div className="summary-card">
          <div className="status-dot available-dot"></div>

          <div>
            <h2>
              {equipment.filter(
                (item) => item.status === "Available"
              ).length}
            </h2>

            <p>Available</p>
          </div>
        </div>

        <div className="summary-card">
          <Building2 size={25} />

          <div>
            <h2>
              {new Set(
                equipment.map((item) => item.department)
              ).size}
            </h2>

            <p>Departments</p>
          </div>
        </div>

      </div>

      <div className="equipment-filters">

        <div className="search-box">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search equipment, ID, model or capability..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          {departments.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All Departments" : item}
            </option>
          ))}
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All Categories" : item}
            </option>
          ))}
        </select>

        <select
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
        >
          <option value="All">All Availability</option>
          <option value="Available">Available</option>
          <option value="In Use">In Use</option>
          <option value="Under Maintenance">Under Maintenance</option>
        </select>

      </div>

      <div className="results-heading">
        <h2>Research Equipment</h2>

        <span>{filteredEquipment.length} results found</span>
      </div>

      <div className="equipment-grid">

        {filteredEquipment.length > 0 ? (
          filteredEquipment.map((item) => {
            const verification = getVerificationDetails(
              item.verificationStatus
            );

            return (
              <Link
                to={`/equipment/${item.id}`}
                className="equipment-card"
                key={item.id}
              >

                <div className="equipment-image">
                  <Microscope size={55} strokeWidth={1.2} />
                </div>

                <div className="equipment-card-content">

                  <div className="equipment-card-top">
                    <span className="equipment-id">
                      {item.id}
                    </span>

                    <span
                      className={`equipment-status ${
                        item.status === "Available"
                          ? "status-available"
                          : item.status === "In Use"
                          ? "status-inuse"
                          : "status-maintenance"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3>{item.name}</h3>

                  <p className="equipment-model">
                    Model: {item.model}
                  </p>

                  <div className="equipment-verification-badge">
                    {verification.icon}

                    <span className={verification.className}>
                      {verification.label}
                    </span>
                  </div>

                  <div className="equipment-info">

                    <p>
                      <Building2 size={15} />
                      {item.department}
                    </p>

                    <p>
                      <MapPin size={15} />
                      {item.laboratory}
                    </p>

                  </div>

                  <div className="equipment-capabilities">
                    {item.capabilities.map((capability) => (
                      <span key={capability}>
                        {capability}
                      </span>
                    ))}
                  </div>

                </div>

              </Link>
            );
          })
        ) : (
          <div className="no-equipment">
            <Search size={35} />

            <h3>No equipment found</h3>

            <p>
              Try changing your search or filter options.
            </p>
          </div>
        )}

      </div>

    </div>
  );
}

export default Equipment;