const laboratoryData = [
  {
    id: "DEMO-LAB-001",
    name: "Electronics Research Lab",
    department: "Electronics and Communication",
    building: "Demo Building",
    floor: "First Floor",
    room: "Demo Room 101",
    description:
      "Demonstration laboratory for electronic testing, signal analysis and circuit research.",
    activities: [
      "Signal Analysis",
      "Circuit Testing",
      "Electronic Research"
    ],
    access: "Requires Lab In-charge Approval",
    equipmentIds: ["DEMO-EQ-001", "DEMO-EQ-005"]
  },
  {
    id: "DEMO-LAB-002",
    name: "Design and Manufacturing Lab",
    department: "Mechanical Engineering",
    building: "Demo Building",
    floor: "Ground Floor",
    room: "Demo Room 102",
    description:
      "Demonstration laboratory for product design, manufacturing and prototyping.",
    activities: [
      "3D Printing",
      "Product Design",
      "Prototyping"
    ],
    access: "Supervised Access",
    equipmentIds: ["DEMO-EQ-002"]
  },
  {
    id: "DEMO-LAB-003",
    name: "Material Research Lab",
    department: "Applied Sciences",
    building: "Demo Building",
    floor: "Second Floor",
    room: "Demo Room 201",
    description:
      "Demonstration facility for material observation and research activities.",
    activities: [
      "Material Analysis",
      "Microscopy",
      "Material Research"
    ],
    access: "Requires Lab In-charge Approval",
    equipmentIds: ["DEMO-EQ-003"]
  },
  {
    id: "DEMO-LAB-004",
    name: "Manufacturing Lab",
    department: "Mechanical Engineering",
    building: "Demo Building",
    floor: "Ground Floor",
    room: "Demo Room 103",
    description:
      "Demonstration facility for precision manufacturing and machining.",
    activities: [
      "CNC Machining",
      "Precision Cutting",
      "Manufacturing Research"
    ],
    access: "Supervised Access",
    equipmentIds: ["DEMO-EQ-004"]
  }
];

export default laboratoryData;