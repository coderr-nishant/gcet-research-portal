
import { Link, useParams, Navigate } from "react-router-dom";
import {
  MapPin,
  Building2,
  ShieldCheck,
  FlaskConical,
  ArrowLeft
} from "lucide-react";

import { useLaboratories } from "../../context/LaboratoryContext";
import { useEquipment } from "../../context/EquipmentContext";

import "./LaboratoryDetails.css";

function LaboratoryDetails() {
  const { id } = useParams();

  // Get the latest laboratory and equipment records.
  const { laboratories } = useLaboratories();
  const { equipment } = useEquipment();

  // Find the selected laboratory.
  const laboratory = laboratories.find((lab) => lab.id === id);

  // Redirect if the laboratory ID does not exist.
  if (!laboratory) {
    return <Navigate to="/laboratories" replace />;
  }

  // Find equipment associated with this laboratory.
  const laboratoryEquipment = equipment.filter((item) =>
    (laboratory.equipmentIds || []).includes(item.id)
  );

  return (
    <div className="container laboratory-details-page">
      <Link to="/laboratories" className="back-link">
        <ArrowLeft size={18} />
        Back to Laboratories
      </Link>

      <div className="laboratory-details-header">
        <div>
          <span className="lab-id">{laboratory.id}</span>

          <h1>{laboratory.name}</h1>

          <p>{laboratory.description}</p>
        </div>

        <div className="lab-icon">
          <FlaskConical size={42} />
        </div>
      </div>

      <div className="laboratory-info-grid">
        <div className="card lab-info-card">
          <Building2 size={22} />
          <h3>Department</h3>
          <p>{laboratory.department}</p>
        </div>

        <div className="card lab-info-card">
          <MapPin size={22} />
          <h3>Location</h3>
          <p>
            {laboratory.building}, {laboratory.floor}, {laboratory.room}
          </p>
        </div>

        <div className="card lab-info-card">
          <ShieldCheck size={22} />
          <h3>Access Requirements</h3>
          <p>{laboratory.access}</p>
        </div>
      </div>

      <section className="lab-details-section">
        <h2>Research Activities</h2>

        <div className="lab-activities">
          {(laboratory.activities || []).map((activity, index) => (
            <span className="activity-tag" key={index}>
              {activity}
            </span>
          ))}
        </div>
      </section>

      <section className="lab-details-section">
        <h2>Equipment in this Laboratory</h2>

        <p className="section-description">
          Equipment records associated with this laboratory.
        </p>

        {laboratoryEquipment.length > 0 ? (
          <div className="lab-equipment-grid">
            {laboratoryEquipment.map((item) => (
              <Link
                to={`/equipment/${item.id}`}
                className="card lab-equipment-card"
                key={item.id}
              >
                <span className="equipment-id">{item.id}</span>

                <h3>{item.name}</h3>

                <p>{item.model}</p>

                <span
                  className={`status-badge ${item.status
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {item.status}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="card empty-equipment">
            No equipment records are currently associated with this laboratory.
          </div>
        )}
      </section>

      <div className="demo-data-notice">
        Demonstration data: Laboratory information and associated equipment
        must be verified by the respective department before official use.
      </div>
    </div>
  );
}

export default LaboratoryDetails;