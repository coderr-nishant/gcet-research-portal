import { useMemo, useState } from "react";

import {
  Search,
  FileText,
  ShieldCheck,
  BookOpen,
  Wrench,
  Plus,
  CheckCircle,
  XCircle,
  Archive,
  RotateCcw,
  Trash2,
  History,
  X,
} from "lucide-react";

import { useDocuments } from "../../context/DocumentContext";
import { useAuth } from "../../context/AuthContext";

import "./Documents.css";

function Documents() {
  const {
    documents,
    activeDocuments,
    archivedDocuments,
    addDocument,
    updateDocumentStatus,
    addDocumentVersion,
    archiveDocument,
    restoreDocument,
    deleteDocument,
  } = useDocuments();

  const { user } = useAuth();

  const isAdmin = user?.role === "admin";

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [showArchived, setShowArchived] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showHistory, setShowHistory] = useState(null);

  const [versionInputs, setVersionInputs] = useState({});

  const [formData, setFormData] = useState({
    title: "",
    documentType: "User Manual",
    description: "",
    equipmentName: "",
    equipmentId: "",
    department: "",
    laboratory: "",
    version: "1.0",
    owner: user?.email || "",
    access: "All Users",
  });

  const displayedDocuments = showArchived
    ? archivedDocuments
    : activeDocuments;

  const departments = [
    "All",
    ...new Set(
      documents.map((doc) => doc.department).filter(Boolean)
    ),
  ];

  const documentTypes = [
    "All",
    ...new Set(
      documents.map((doc) => doc.documentType).filter(Boolean)
    ),
  ];

  const filteredDocuments = useMemo(() => {
    return displayedDocuments.filter((doc) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        (doc.title || "").toLowerCase().includes(search) ||
        (doc.equipmentName || "").toLowerCase().includes(search) ||
        (doc.equipmentId || "").toLowerCase().includes(search) ||
        (doc.department || "").toLowerCase().includes(search);

      const matchesDepartment =
        selectedDepartment === "All" ||
        doc.department === selectedDepartment;

      const matchesType =
        selectedType === "All" ||
        doc.documentType === selectedType;

      return matchesSearch && matchesDepartment && matchesType;
    });
  }, [
    displayedDocuments,
    searchTerm,
    selectedDepartment,
    selectedType,
  ]);

  const getDocumentIcon = (type) => {
    if (type === "SOP") return <FileText size={24} />;
    if (type === "Safety Instructions") {
      return <ShieldCheck size={24} />;
    }
    if (type === "Maintenance Guide") {
      return <Wrench size={24} />;
    }

    return <BookOpen size={24} />;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleAddDocument = (e) => {
    e.preventDefault();

    if (!isAdmin) {
      alert("Only administrators can add documents.");
      return;
    }

    if (
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.department.trim() ||
      !formData.equipmentName.trim()
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    addDocument({
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      equipmentName: formData.equipmentName.trim(),
      equipmentId: formData.equipmentId.trim(),
      department: formData.department.trim(),
      laboratory: formData.laboratory.trim(),
      owner: user?.email || "Demonstration Administrator",
    });

    setFormData({
      title: "",
      documentType: "User Manual",
      description: "",
      equipmentName: "",
      equipmentId: "",
      department: "",
      laboratory: "",
      version: "1.0",
      owner: user?.email || "",
      access: "All Users",
    });

    setShowAddForm(false);

    alert("Document record submitted for administrator review.");
  };

  const handleReview = (documentId, status) => {
    const action = status === "Approved" ? "approve" : "reject";

    if (!window.confirm(`Are you sure you want to ${action} this document?`)) {
      return;
    }

    const result = updateDocumentStatus(
      documentId,
      status,
      user?.email || "Demonstration Administrator"
    );

    if (result) {
      alert(`Document ${status.toLowerCase()} successfully.`);
    } else {
      alert("Unable to update document status.");
    }
  };

  const handleVersionUpdate = (doc) => {
    const version = versionInputs[doc.id]?.trim();

    if (!version) {
      alert("Please enter a new version number.");
      return;
    }

    if (version === doc.version) {
      alert("Please enter a version different from the current version.");
      return;
    }

    const changeNote = window.prompt(
      "Enter a short description of the changes:"
    );

    if (changeNote === null || !changeNote.trim()) {
      alert("Please provide a version change description.");
      return;
    }

    addDocumentVersion(doc.id, {
      version,
      updatedBy: user?.email || "Demonstration Administrator",
      changeNote: changeNote.trim(),
    });

    setVersionInputs((previous) => ({
      ...previous,
      [doc.id]: "",
    }));

    alert("New document version added and submitted for review.");
  };

  const handleArchive = (documentId) => {
    if (!window.confirm("Are you sure you want to archive this document?")) {
      return;
    }

    archiveDocument(documentId);
    alert("Document archived successfully.");
  };

  const handleRestore = (documentId) => {
    restoreDocument(documentId);
    alert("Document restored successfully.");
  };

  const handleDelete = (documentId) => {
    if (
      !window.confirm(
        "Permanently delete this document record? This action cannot be undone."
      )
    ) {
      return;
    }

    deleteDocument(documentId);
    alert("Document record deleted.");
  };

  const totalDocuments = documents.length;

  const userManuals = documents.filter(
    (doc) => doc.documentType === "User Manual"
  ).length;

  const safetyDocuments = documents.filter(
    (doc) => doc.documentType === "Safety Instructions"
  ).length;

  const approvedDocuments = activeDocuments.filter(
    (doc) => doc.approvalStatus === "Approved"
  ).length;

  return (
    <div className="documents-page container">
      <div className="page-heading">
        <div>
          <h1 className="page-title">SOP & Manuals Repository</h1>

          <p className="page-description">
            Find equipment manuals, standard operating procedures,
            safety instructions and maintenance guides.
          </p>
        </div>

        {isAdmin && (
          <button
            className="btn btn-primary"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? <X size={18} /> : <Plus size={18} />}
            {showAddForm ? "Close Form" : "Add Document"}
          </button>
        )}
      </div>

      <div className="documents-notice">
        <strong>Demonstration Data:</strong> Document records are stored
        locally in this browser. Actual institutional documents require
        verification and secure file storage.
      </div>

      <div className="documents-summary">
        <div className="document-summary-card">
          <FileText size={25} />
          <div>
            <h3>{totalDocuments}</h3>
            <p>Total Documents</p>
          </div>
        </div>

        <div className="document-summary-card">
          <BookOpen size={25} />
          <div>
            <h3>{userManuals}</h3>
            <p>User Manuals</p>
          </div>
        </div>

        <div className="document-summary-card">
          <ShieldCheck size={25} />
          <div>
            <h3>{safetyDocuments}</h3>
            <p>Safety Documents</p>
          </div>
        </div>

        <div className="document-summary-card">
          <CheckCircle size={25} />
          <div>
            <h3>{approvedDocuments}</h3>
            <p>Approved Documents</p>
          </div>
        </div>
      </div>

      {showAddForm && isAdmin && (
        <div className="documents-management-form">
          <h2>Add New Document Record</h2>

          <form onSubmit={handleAddDocument}>
            <div className="documents-form-grid">
              <div>
                <label>Document Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label>Document Type *</label>
                <select
                  name="documentType"
                  value={formData.documentType}
                  onChange={handleInputChange}
                >
                  <option>User Manual</option>
                  <option>SOP</option>
                  <option>Safety Instructions</option>
                  <option>Maintenance Guide</option>
                </select>
              </div>

              <div>
                <label>Equipment Name *</label>
                <input
                  type="text"
                  name="equipmentName"
                  value={formData.equipmentName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label>Equipment ID</label>
                <input
                  type="text"
                  name="equipmentId"
                  value={formData.equipmentId}
                  onChange={handleInputChange}
                />
              </div>

              <div>
                <label>Department *</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label>Laboratory</label>
                <input
                  type="text"
                  name="laboratory"
                  value={formData.laboratory}
                  onChange={handleInputChange}
                />
              </div>

              <div>
                <label>Version</label>
                <input
                  type="text"
                  name="version"
                  value={formData.version}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label>Access Level</label>
                <select
                  name="access"
                  value={formData.access}
                  onChange={handleInputChange}
                >
                  <option>All Users</option>
                  <option>Restricted</option>
                  <option>Administrators Only</option>
                </select>
              </div>

              <div className="documents-form-full">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                  required
                />
              </div>
            </div>

            <div className="documents-form-actions">
              <button type="submit" className="btn btn-primary">
                Submit Document Record
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="documents-view-toggle">
        <button
          className={!showArchived ? "active" : ""}
          onClick={() => setShowArchived(false)}
        >
          Active Documents ({activeDocuments.length})
        </button>

        {isAdmin && (
          <button
            className={showArchived ? "active" : ""}
            onClick={() => setShowArchived(true)}
          >
            Archived Documents ({archivedDocuments.length})
          </button>
        )}
      </div>

      <div className="documents-filters">
        <div className="document-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search by document, equipment or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
        >
          {departments.map((department) => (
            <option key={department} value={department}>
              {department === "All" ? "All Departments" : department}
            </option>
          ))}
        </select>

        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        >
          {documentTypes.map((type) => (
            <option key={type} value={type}>
              {type === "All" ? "All Document Types" : type}
            </option>
          ))}
        </select>
      </div>

      <div className="documents-results">
        <h2>
          {showArchived ? "Archived Documents" : "Available Documents"} (
          {filteredDocuments.length})
        </h2>

        {filteredDocuments.length === 0 ? (
          <div className="documents-empty">
            <FileText size={40} />
            <h3>No documents found</h3>
            <p>Try changing your search or filter selection.</p>
          </div>
        ) : (
          <div className="documents-grid">
            {filteredDocuments.map((doc) => (
              <div className="document-card" key={doc.id}>
                <div className="document-card-top">
                  <div className="document-icon">
                    {getDocumentIcon(doc.documentType)}
                  </div>

                  <span className="document-type">
                    {doc.documentType}
                  </span>
                </div>

                <h3>{doc.title}</h3>

                <p className="document-description">
                  {doc.description}
                </p>

                <div className="document-details">
                  <p>
                    <strong>Document ID:</strong> {doc.id}
                  </p>

                  <p>
                    <strong>Equipment:</strong> {doc.equipmentName}
                  </p>

                  <p>
                    <strong>Equipment ID:</strong> {doc.equipmentId || "N/A"}
                  </p>

                  <p>
                    <strong>Department:</strong> {doc.department}
                  </p>

                  <p>
                    <strong>Laboratory:</strong> {doc.laboratory || "N/A"}
                  </p>

                  <p>
                    <strong>Version:</strong> {doc.version}
                  </p>

                  <p>
                    <strong>Access:</strong> {doc.access}
                  </p>

                  <p>
                    <strong>Owner:</strong> {doc.owner || "Not specified"}
                  </p>
                </div>

                <div className="document-status">
                  {doc.approvalStatus || "Pending Review"}
                </div>

                {doc.approvalStatus === "Approved" && doc.approvedBy && (
                  <p className="document-review-info">
                    Approved by: {doc.approvedBy}
                  </p>
                )}

                {isAdmin && !showArchived && (
                  <div className="document-admin-actions">
                    {doc.approvalStatus === "Pending Review" && (
                      <>
                        <button
                          className="btn btn-success"
                          onClick={() => handleReview(doc.id, "Approved")}
                        >
                          <CheckCircle size={16} />
                          Approve
                        </button>

                        <button
                          className="btn btn-danger"
                          onClick={() => handleReview(doc.id, "Rejected")}
                        >
                          <XCircle size={16} />
                          Reject
                        </button>
                      </>
                    )}

                    <div className="document-version-controls">
                      <label>New Version</label>

                      <input
                        type="text"
                        placeholder="e.g. 2.0"
                        value={versionInputs[doc.id] || ""}
                        onChange={(e) =>
                          setVersionInputs((previous) => ({
                            ...previous,
                            [doc.id]: e.target.value,
                          }))
                        }
                      />

                      <button
                        className="btn btn-secondary"
                        onClick={() => handleVersionUpdate(doc)}
                      >
                        Add Version
                      </button>
                    </div>

                    <button
                      className="btn btn-secondary"
                      onClick={() =>
                        setShowHistory(
                          showHistory === doc.id ? null : doc.id
                        )
                      }
                    >
                      <History size={16} />
                      Version History
                    </button>

                    <button
                      className="btn btn-secondary"
                      onClick={() => handleArchive(doc.id)}
                    >
                      <Archive size={16} />
                      Archive
                    </button>
                  </div>
                )}

                {showHistory === doc.id && (
                  <div className="document-version-history">
                    <h4>Version History</h4>

                    {doc.versionHistory?.length ? (
                      doc.versionHistory.map((version, index) => (
                        <div key={`${doc.id}-${index}`}>
                          <p>
                            <strong>Version:</strong> {version.version}
                          </p>

                          <p>
                            <strong>Updated by:</strong>{" "}
                            {version.updatedBy || "Not specified"}
                          </p>

                          <p>
                            <strong>Change:</strong>{" "}
                            {version.changeNote || "No description"}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p>No version history available.</p>
                    )}
                  </div>
                )}

                {isAdmin && showArchived && (
                  <div className="document-admin-actions">
                    <button
                      className="btn btn-secondary"
                      onClick={() => handleRestore(doc.id)}
                    >
                      <RotateCcw size={16} />
                      Restore
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(doc.id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Documents;