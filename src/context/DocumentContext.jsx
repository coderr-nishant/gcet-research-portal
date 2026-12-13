import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import documentData from "../data/documentData";

const DocumentContext = createContext(null);

const STORAGE_KEY = "gcetDocuments";

const getInitialDocuments = () => {
  try {
    const savedDocuments = localStorage.getItem(STORAGE_KEY);

    if (savedDocuments) {
      const parsedDocuments = JSON.parse(savedDocuments);

      if (Array.isArray(parsedDocuments)) {
        return parsedDocuments;
      }
    }
  } catch (error) {
    console.error("Unable to load documents:", error);
  }

  return documentData.map((document) => ({
    ...document,
    versionHistory: [
      {
        version: document.version || "1.0",
        updatedAt: new Date().toISOString(),
        updatedBy: document.owner || "Demonstration Administrator",
        changeNote: "Initial demonstration record",
      },
    ],
    archived: false,
    uploadedAt: new Date().toISOString(),
  }));
};

export function DocumentProvider({ children }) {
  const [documents, setDocuments] = useState(
    getInitialDocuments
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(documents)
      );
    } catch (error) {
      console.error("Unable to save documents:", error);
    }
  }, [documents]);

  const addDocument = (documentData) => {
    const newDocument = {
      ...documentData,
      id: `DEMO-DOC-${Date.now()}`,
      version: documentData.version || "1.0",
      approvalStatus: "Pending Review",
      uploadedAt: new Date().toISOString(),
      archived: false,
      versionHistory: [
        {
          version: documentData.version || "1.0",
          updatedAt: new Date().toISOString(),
          updatedBy: documentData.owner || "Demonstration User",
          changeNote: "Initial document upload",
        },
      ],
    };

    setDocuments((previous) => [
      newDocument,
      ...previous,
    ]);

    return newDocument;
  };

  const updateDocument = (documentId, updatedData) => {
    setDocuments((previous) =>
      previous.map((document) =>
        document.id === documentId
          ? { ...document, ...updatedData }
          : document
      )
    );
  };

  const updateDocumentStatus = (
    documentId,
    approvalStatus,
    approvedBy = "Demonstration Administrator"
  ) => {
    const allowedStatuses = [
      "Pending Review",
      "Approved",
      "Rejected",
    ];

    if (!allowedStatuses.includes(approvalStatus)) {
      return false;
    }

    setDocuments((previous) =>
      previous.map((document) =>
        document.id === documentId
          ? {
              ...document,
              approvalStatus,
              approvedBy:
                approvalStatus === "Approved"
                  ? approvedBy
                  : null,
              approvedAt:
                approvalStatus === "Approved"
                  ? new Date().toISOString()
                  : null,
            }
          : document
      )
    );

    return true;
  };

  const addDocumentVersion = (
    documentId,
    versionData
  ) => {
    setDocuments((previous) =>
      previous.map((document) => {
        if (document.id !== documentId) {
          return document;
        }

        const newVersion = {
          version: versionData.version,
          updatedAt: new Date().toISOString(),
          updatedBy:
            versionData.updatedBy ||
            "Demonstration Administrator",
          changeNote:
            versionData.changeNote ||
            "Document updated",
        };

        return {
          ...document,
          ...versionData,
          version: versionData.version,
          approvalStatus: "Pending Review",
          versionHistory: [
            newVersion,
            ...(document.versionHistory || []),
          ],
        };
      })
    );
  };

  const archiveDocument = (documentId) => {
    setDocuments((previous) =>
      previous.map((document) =>
        document.id === documentId
          ? {
              ...document,
              archived: true,
              archivedAt: new Date().toISOString(),
            }
          : document
      )
    );
  };

  const restoreDocument = (documentId) => {
    setDocuments((previous) =>
      previous.map((document) =>
        document.id === documentId
          ? {
              ...document,
              archived: false,
              archivedAt: null,
            }
          : document
      )
    );
  };

  const deleteDocument = (documentId) => {
    setDocuments((previous) =>
      previous.filter(
        (document) => document.id !== documentId
      )
    );
  };

  const activeDocuments = documents.filter(
    (document) => !document.archived
  );

  const archivedDocuments = documents.filter(
    (document) => document.archived
  );

  const value = {
    documents,
    activeDocuments,
    archivedDocuments,
    addDocument,
    updateDocument,
    updateDocumentStatus,
    addDocumentVersion,
    archiveDocument,
    restoreDocument,
    deleteDocument,
  };

  return (
    <DocumentContext.Provider value={value}>
      {children}
    </DocumentContext.Provider>
  );
}

export function useDocuments() {
  const context = useContext(DocumentContext);

  if (!context) {
    throw new Error(
      "useDocuments must be used inside DocumentProvider."
    );
  }

  return context;
}