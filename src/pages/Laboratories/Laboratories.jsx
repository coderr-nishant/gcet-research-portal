import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Building2,
  MapPin,
  Microscope,
  ArrowRight
} from "lucide-react";

import { useLaboratories } from "../../context/LaboratoryContext";
import "./Laboratories.css";

function Laboratories() {
  const { laboratories } = useLaboratories();

  const [searchTerm, setSearchTerm] = useState("");
  const [department, setDepartment] = useState("All");

  const departments = [
    "All",
    ...new Set(laboratories.map((lab) => lab.department))
  ];

  const filteredLabs = laboratories.filter((lab) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      lab.name.toLowerCase().includes(search) ||
      lab.department.toLowerCase().includes(search) ||
      lab.id.toLowerCase().includes(search);

    const matchesDepartment =
      department === "All" || lab.department === department;

    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="laboratories-page container">

      <div className="laboratories-heading">
        <span className="section-label">RESEARCH FACILITIES</span>
        <h1 className="page-title">Laboratory Directory</h1>
        <p className="page-description">
          Explore research laboratories, facilities and associated equipment.
        </p>
      </div>

      <div className="demo-notice">
        Demonstration laboratory records. Replace with verified
        GCET laboratory information before publication.
      </div>

      <div className="laboratory-summary">
        <div className="summary-card">
          <Building2 size={25} />
          <div>
            <h2>{laboratories.length}</h2>
            <p>Total Laboratories</p>
          </div>
        </div>

        <div className="summary-card">
          <Microscope size={25} />
          <div>
            <h2>
              {laboratories.reduce(
                (total, lab) => total + (lab.equipmentIds?.length || 0),
                0
              )}
            </h2>
            <p>Associated Equipment Records</p>
          </div>
        </div>

        <div className="summary-card">
          <Building2 size={25} />
          <div>
            <h2>{departments.length - 1}</h2>
            <p>Departments</p>
          </div>
        </div>
      </div>

      <div className="laboratory-filters">

        <div className="search-box">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search laboratory or department..."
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

      </div>

      <div className="laboratory-results-heading">
        <h2>Research Laboratories</h2>
        <span>{filteredLabs.length} results found</span>
      </div>

      <div className="laboratory-grid">

        {filteredLabs.length > 0 ? (
          filteredLabs.map((lab) => (
            <div className="laboratory-card" key={lab.id}>

              <div className="laboratory-card-image">
                <Building2 size={55} strokeWidth={1.2} />
              </div>

              <div className="laboratory-card-content">

                <span className="laboratory-id">{lab.id}</span>

                <h3>{lab.name}</h3>

                <p className="laboratory-department">
                  {lab.department}
                </p>

                <div className="laboratory-location">
                  <MapPin size={16} />
                  <span>
                    {lab.building}, {lab.floor}
                  </span>
                </div>

                <p className="laboratory-description">
                  {lab.description}
                </p>

                <div className="laboratory-bottom">
                  <span>
                    {lab.equipmentIds?.length || 0} Equipment Records
                  </span>

                  <Link
                    to={`/laboratories/${lab.id}`}
                    className="laboratory-view-btn"
                  >
                    View Details <ArrowRight size={16} />
                  </Link>
                </div>

              </div>
            </div>
          ))
        ) : (
          <div className="no-equipment">
            <Search size={35} />
            <h3>No laboratories found</h3>
            <p>Try changing your search or department filter.</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default Laboratories;