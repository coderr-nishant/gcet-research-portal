
import { useMemo } from "react";
import {
  Package,
  FlaskConical,
  Monitor,
  CalendarCheck,
  Wrench,
  CheckCircle,
  Clock,
  AlertTriangle,
  Download,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { useEquipment } from "../../context/EquipmentContext";
import { useSoftware } from "../../context/SoftwareContext";
import { useLaboratories } from "../../context/LaboratoryContext";
import { useBookings } from "../../context/BookingContext";
import { useServices } from "../../context/ServiceContext";

import "./Reports.css";

function Reports() {
  const { equipment = [] } = useEquipment();
  const { software = [] } = useSoftware();
  const { laboratories = [] } = useLaboratories();
  const { bookings = [] } = useBookings();
  const { serviceRequests = [] } = useServices();

  // Chart colors
  const equipmentColors = ["#16a34a", "#2563eb", "#f59e0b"];
  const verificationColors = ["#16a34a", "#f59e0b", "#dc2626"];

  const equipmentStats = useMemo(() => {
    return {
      total: equipment.length,
      available: equipment.filter(
        (item) => item.status === "Available"
      ).length,
      inUse: equipment.filter(
        (item) => item.status === "In Use"
      ).length,
      underMaintenance: equipment.filter(
        (item) => item.status === "Under Maintenance"
      ).length,
      verified: equipment.filter(
        (item) => item.verificationStatus === "Verified"
      ).length,
      pending: equipment.filter(
        (item) => item.verificationStatus === "Pending"
      ).length,
      rejected: equipment.filter(
        (item) => item.verificationStatus === "Rejected"
      ).length,
    };
  }, [equipment]);

  const laboratoryStats = useMemo(() => {
    return {
      total: laboratories.length,
      verified: laboratories.filter(
        (item) => item.verificationStatus === "Verified"
      ).length,
      pending: laboratories.filter(
        (item) => item.verificationStatus === "Pending"
      ).length,
      rejected: laboratories.filter(
        (item) => item.verificationStatus === "Rejected"
      ).length,
    };
  }, [laboratories]);

  const softwareStats = useMemo(() => {
    return {
      total: software.length,
      available: software.filter(
        (item) => item.status === "Available"
      ).length,
      limited: software.filter(
        (item) => item.status === "Limited"
      ).length,
      unavailable: software.filter(
        (item) => item.status === "Unavailable"
      ).length,
    };
  }, [software]);

  const bookingStats = useMemo(() => {
    const statuses = [
      "Pending",
      "Under Review",
      "Approved",
      "Rejected",
      "Cancelled",
      "Completed",
    ];

    return {
      total: bookings.length,
      byStatus: statuses.map((status) => ({
        name: status,
        value: bookings.filter(
          (booking) => booking.status === status
        ).length,
      })),
      active: bookings.filter((booking) =>
        ["Pending", "Under Review", "Approved"].includes(
          booking.status
        )
      ).length,
    };
  }, [bookings]);

  const maintenanceStats = useMemo(() => {
    const statuses = [
      "Submitted",
      "Assigned",
      "In Progress",
      "Awaiting Parts",
      "Resolved",
      "Closed",
    ];

    return {
      total: serviceRequests.length,
      byStatus: statuses.map((status) => ({
        name: status,
        value: serviceRequests.filter(
          (request) => request.status === status
        ).length,
      })),
      highUrgency: serviceRequests.filter(
        (request) => request.urgency === "High"
      ).length,
      unresolved: serviceRequests.filter(
        (request) =>
          !["Resolved", "Closed"].includes(request.status)
      ).length,
    };
  }, [serviceRequests]);

  const departmentData = useMemo(() => {
    const departments = {};

    equipment.forEach((item) => {
      const department = item.department || "Not Specified";

      if (!departments[department]) {
        departments[department] = {
          department,
          equipment: 0,
          software: 0,
          laboratories: 0,
        };
      }

      departments[department].equipment += 1;
    });

    software.forEach((item) => {
      const department = item.department || "Not Specified";

      if (!departments[department]) {
        departments[department] = {
          department,
          equipment: 0,
          software: 0,
          laboratories: 0,
        };
      }

      departments[department].software += 1;
    });

    laboratories.forEach((item) => {
      const department = item.department || "Not Specified";

      if (!departments[department]) {
        departments[department] = {
          department,
          equipment: 0,
          software: 0,
          laboratories: 0,
        };
      }

      departments[department].laboratories += 1;
    });

    return Object.values(departments);
  }, [equipment, software, laboratories]);

  const equipmentStatusData = [
    { name: "Available", value: equipmentStats.available },
    { name: "In Use", value: equipmentStats.inUse },
    {
      name: "Under Maintenance",
      value: equipmentStats.underMaintenance,
    },
  ];

  const verificationData = [
    { name: "Verified", value: equipmentStats.verified },
    { name: "Pending", value: equipmentStats.pending },
    { name: "Rejected", value: equipmentStats.rejected },
  ];

  const bookingStatusData = bookingStats.byStatus.filter(
    (item) => item.value > 0
  );

  const maintenanceStatusData =
    maintenanceStats.byStatus.filter(
      (item) => item.value > 0
    );

  const handleExportCSV = () => {
    const rows = [
      ["GCET Research Portal - Institutional Report"],
      ["Report Generated", new Date().toLocaleString()],
      [],
      ["Equipment Summary"],
      ["Metric", "Count"],
      ["Total Equipment", equipmentStats.total],
      ["Available Equipment", equipmentStats.available],
      ["Equipment In Use", equipmentStats.inUse],
      ["Under Maintenance", equipmentStats.underMaintenance],
      ["Verified Equipment", equipmentStats.verified],
      ["Pending Verification", equipmentStats.pending],
      ["Rejected Equipment", equipmentStats.rejected],
      [],
      ["Laboratory Summary"],
      ["Total Laboratories", laboratoryStats.total],
      ["Verified Laboratories", laboratoryStats.verified],
      ["Pending Laboratories", laboratoryStats.pending],
      ["Rejected Laboratories", laboratoryStats.rejected],
      [],
      ["Software Summary"],
      ["Total Software", softwareStats.total],
      ["Available Software", softwareStats.available],
      ["Limited Software", softwareStats.limited],
      ["Unavailable Software", softwareStats.unavailable],
      [],
      ["Booking Summary"],
      ["Total Bookings", bookingStats.total],
      ["Active Bookings", bookingStats.active],
      ...bookingStats.byStatus.map((item) => [
        item.name,
        item.value,
      ]),
      [],
      ["Maintenance Summary"],
      ["Total Requests", maintenanceStats.total],
      ["High Urgency Requests", maintenanceStats.highUrgency],
      ["Unresolved Requests", maintenanceStats.unresolved],
      ...maintenanceStats.byStatus.map((item) => [
        item.name,
        item.value,
      ]),
      [],
      [
        "Department",
        "Equipment",
        "Software",
        "Laboratories",
      ],
      ...departmentData.map((item) => [
        item.department,
        item.equipment,
        item.software,
        item.laboratories,
      ]),
    ];

    const csvContent = rows
      .map((row) =>
        row
          .map((value) => {
            const safeValue = String(value ?? "").replace(
              /"/g,
              '""'
            );

            return `"${safeValue}"`;
          })
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "GCET-Research-Portal-Report.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const summaryCards = [
    {
      title: "Total Equipment",
      value: equipmentStats.total,
      icon: Package,
    },
    {
      title: "Laboratories",
      value: laboratoryStats.total,
      icon: FlaskConical,
    },
    {
      title: "Software Resources",
      value: softwareStats.total,
      icon: Monitor,
    },
    {
      title: "Total Bookings",
      value: bookingStats.total,
      icon: CalendarCheck,
    },
    {
      title: "Maintenance Requests",
      value: maintenanceStats.total,
      icon: Wrench,
    },
    {
      title: "Verified Equipment",
      value: equipmentStats.verified,
      icon: CheckCircle,
    },
  ];

  return (
    <div className="reports-page container">
      <div className="reports-heading">
        <div>
          <h1 className="page-title">Reports & Analytics</h1>
          <p>
            Overview of research equipment, laboratories,
            software, bookings and maintenance activities.
          </p>
        </div>

        <button
          className="reports-export-button"
          onClick={handleExportCSV}
        >
          <Download size={18} />
          Export Report
        </button>
      </div>

      <div className="reports-demo-notice">
        <AlertTriangle size={19} />
        <p>
          Demonstration report: displayed figures are based
          on records currently stored in this browser. They
          should not be treated as verified institutional
          statistics.
        </p>
      </div>

      <section className="reports-summary-grid">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="reports-summary-card" key={card.title}>
              <div className="reports-summary-icon">
                <Icon size={23} />
              </div>

              <div>
                <h3>{card.value}</h3>
                <p>{card.title}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Equipment Charts */}
      <section className="reports-chart-grid">
        <div className="reports-card">
          <h2>Equipment Availability</h2>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={equipmentStatusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {equipmentStatusData.map((item, index) => (
                  <Cell
                    key={item.name}
                    fill={equipmentColors[index]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="reports-card">
          <h2>Equipment Verification</h2>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={verificationData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {verificationData.map((item, index) => (
                  <Cell
                    key={item.name}
                    fill={verificationColors[index]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Booking and Maintenance Charts */}
      <section className="reports-chart-grid">
        <div className="reports-card">
          <h2>Booking Status Overview</h2>

          {bookingStatusData.length === 0 ? (
            <p className="reports-empty">
              No booking records available.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bookingStatusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="name"
                  angle={-15}
                  textAnchor="end"
                  height={65}
                  tick={{ fill: "#475569", fontSize: 12 }}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "#475569", fontSize: 12 }}
                />
                <Tooltip />
                <Bar
                  dataKey="value"
                  name="Bookings"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="reports-card">
          <h2>Maintenance Status Overview</h2>

          {maintenanceStatusData.length === 0 ? (
            <p className="reports-empty">
              No maintenance records available.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={maintenanceStatusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="name"
                  angle={-15}
                  textAnchor="end"
                  height={65}
                  tick={{ fill: "#475569", fontSize: 12 }}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "#475569", fontSize: 12 }}
                />
                <Tooltip />
                <Bar
                  dataKey="value"
                  name="Requests"
                  fill="#0d9488"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </section>

      {/* Department Resource Chart */}
      <section className="reports-card reports-department-section">
        <h2>Department-wise Resource Distribution</h2>

        {departmentData.length === 0 ? (
          <p className="reports-empty">
            No department records available.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

              <XAxis
                dataKey="department"
                angle={-15}
                textAnchor="end"
                height={75}
                interval={0}
                tick={{ fill: "#475569", fontSize: 12 }}
              />

              <YAxis
                allowDecimals={false}
                tick={{ fill: "#475569", fontSize: 12 }}
              />

              <Tooltip />
              <Legend />

              <Bar
                dataKey="equipment"
                name="Equipment"
                fill="#2563eb"
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="software"
                name="Software"
                fill="#0d9488"
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="laboratories"
                name="Laboratories"
                fill="#f59e0b"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </section>

      {/* Detailed Statistics */}
      <section className="reports-detail-grid">
        <div className="reports-card">
          <h2>Laboratory Verification</h2>

          <div className="reports-detail-row">
            <span>Total Laboratories</span>
            <strong>{laboratoryStats.total}</strong>
          </div>

          <div className="reports-detail-row">
            <span>Verified</span>
            <strong>{laboratoryStats.verified}</strong>
          </div>

          <div className="reports-detail-row">
            <span>Pending</span>
            <strong>{laboratoryStats.pending}</strong>
          </div>

          <div className="reports-detail-row">
            <span>Rejected</span>
            <strong>{laboratoryStats.rejected}</strong>
          </div>
        </div>

        <div className="reports-card">
          <h2>Software Availability</h2>

          <div className="reports-detail-row">
            <span>Total Software</span>
            <strong>{softwareStats.total}</strong>
          </div>

          <div className="reports-detail-row">
            <span>Available</span>
            <strong>{softwareStats.available}</strong>
          </div>

          <div className="reports-detail-row">
            <span>Limited</span>
            <strong>{softwareStats.limited}</strong>
          </div>

          <div className="reports-detail-row">
            <span>Unavailable</span>
            <strong>{softwareStats.unavailable}</strong>
          </div>
        </div>

        <div className="reports-card">
          <h2>Maintenance Overview</h2>

          <div className="reports-detail-row">
            <span>Total Requests</span>
            <strong>{maintenanceStats.total}</strong>
          </div>

          <div className="reports-detail-row">
            <span>High Urgency</span>
            <strong>{maintenanceStats.highUrgency}</strong>
          </div>

          <div className="reports-detail-row">
            <span>Unresolved</span>
            <strong>{maintenanceStats.unresolved}</strong>
          </div>
        </div>

        <div className="reports-card">
          <h2>Booking Overview</h2>

          <div className="reports-detail-row">
            <span>Total Bookings</span>
            <strong>{bookingStats.total}</strong>
          </div>

          <div className="reports-detail-row">
            <span>Active Bookings</span>
            <strong>{bookingStats.active}</strong>
          </div>

          <div className="reports-detail-row">
            <span>Completed</span>
            <strong>
              {
                bookingStats.byStatus.find(
                  (item) => item.name === "Completed"
                )?.value
              }
            </strong>
          </div>
        </div>
      </section>

      <div className="reports-last-updated">
        <Clock size={15} />
        Report viewed: {new Date().toLocaleString()}
      </div>
    </div>
  );
}

export default Reports;
