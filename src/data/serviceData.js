const serviceData = [
  {
    id: "DEMO-TKT-001",
    equipmentId: "DEMO-EQ-003",
    equipmentName: "Digital Microscope",
    department: "Applied Sciences",
    requester: "Demo Researcher",
    issueType: "Equipment Malfunction",
    urgency: "High",
    description:
      "Demonstration record: microscope is not displaying a clear image.",
    date: "2026-12-10",
    status: "In Progress",
    assignedTo: "Demo Lab In-charge"
  },
  {
    id: "DEMO-TKT-002",
    equipmentId: "DEMO-EQ-002",
    equipmentName: "3D Printer",
    department: "Mechanical Engineering",
    requester: "Demo Student",
    issueType: "Maintenance Required",
    urgency: "Medium",
    description:
      "Demonstration record: routine maintenance is required.",
    date: "2026-12-11",
    status: "Submitted",
    assignedTo: "Not Assigned"
  },
  {
    id: "DEMO-TKT-003",
    equipmentId: "DEMO-EQ-004",
    equipmentName: "CNC Milling Machine",
    department: "Mechanical Engineering",
    requester: "Demo Faculty",
    issueType: "Calibration",
    urgency: "Low",
    description:
      "Demonstration record: machine calibration needs to be checked.",
    date: "2026-12-09",
    status: "Resolved",
    assignedTo: "Demo Maintenance Team"
  }
];

export default serviceData;