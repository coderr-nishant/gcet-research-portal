import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useNotifications } from "./NotificationContext";

const CollaborationContext = createContext(null);

const STORAGE_KEY = "gcetCollaborationRequests";

const COLLABORATION_STATUSES = [
  "Pending Review",
  "Approved",
  "Rejected",
];

const getInitialRequests = () => {
  try {
    const savedRequests = localStorage.getItem(STORAGE_KEY);

    if (savedRequests) {
      const parsedRequests = JSON.parse(savedRequests);

      if (Array.isArray(parsedRequests)) {
        return parsedRequests;
      }
    }
  } catch (error) {
    console.error("Unable to load collaboration requests:", error);
  }

  return [];
};

export function CollaborationProvider({ children }) {
  const { addNotification } = useNotifications();

  const [collaborationRequests, setCollaborationRequests] =
    useState(getInitialRequests);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(collaborationRequests)
      );
    } catch (error) {
      console.error("Unable to save collaboration requests:", error);
    }
  }, [collaborationRequests]);

  const addCollaborationRequest = (requestData) => {
    const now = new Date().toISOString();

    const newRequest = {
      ...requestData,
      id: `DEMO-COL-${Date.now()}`,
      status: "Pending Review",
      submittedAt: now,
      updatedAt: now,
      reviewedBy: null,
      reviewedAt: null,
      reviewRemarks: "",
      history: [
        {
          status: "Pending Review",
          updatedAt: now,
          updatedBy: requestData.researcherName || "Demonstration User",
          note: "Collaboration request submitted for review",
        },
      ],
    };

    setCollaborationRequests((previous) => [
      newRequest,
      ...previous,
    ]);

    addNotification({
      title: "Collaboration Request Submitted",
      message: `Your collaboration request with ${
        newRequest.institutionName || "the institution"
      } has been submitted for administrative review.`,
      type: "success",
      category: "Collaboration",
      userEmail: newRequest.email || null,
      relatedId: newRequest.id,
    });

    return newRequest;
  };

  const updateCollaborationStatus = (
    requestId,
    newStatus,
    reviewedBy = "Demonstration Administrator",
    remarks = ""
  ) => {
    if (!COLLABORATION_STATUSES.includes(newStatus)) {
      return false;
    }

    const existingRequest = collaborationRequests.find(
      (request) => request.id === requestId
    );

    if (
      !existingRequest ||
      existingRequest.status !== "Pending Review"
    ) {
      return false;
    }

    const now = new Date().toISOString();

    setCollaborationRequests((previous) =>
      previous.map((request) =>
        request.id === requestId
          ? {
              ...request,
              status: newStatus,
              updatedAt: now,
              reviewedBy,
              reviewedAt: now,
              reviewRemarks: remarks.trim(),
              history: [
                {
                  status: newStatus,
                  updatedAt: now,
                  updatedBy: reviewedBy,
                  note:
                    remarks.trim() ||
                    `Collaboration request ${newStatus.toLowerCase()}`,
                },
                ...(request.history || []),
              ],
            }
          : request
      )
    );

    addNotification({
      title:
        newStatus === "Approved"
          ? "Collaboration Request Approved"
          : "Collaboration Request Rejected",
      message: `Your collaboration request with ${
        existingRequest.institutionName || "the institution"
      } has been ${newStatus.toLowerCase()}.${
        remarks.trim() ? ` Remarks: ${remarks.trim()}` : ""
      }`,
      type: newStatus === "Approved" ? "success" : "warning",
      category: "Collaboration",
      userEmail: existingRequest.email || null,
      relatedId: existingRequest.id,
    });

    return true;
  };

  const withdrawCollaborationRequest = (
    requestId,
    requesterEmail
  ) => {
    if (!requesterEmail) {
      return false;
    }

    const existingRequest = collaborationRequests.find(
      (request) =>
        request.id === requestId &&
        request.email?.toLowerCase() === requesterEmail.toLowerCase() &&
        request.status === "Pending Review"
    );

    if (!existingRequest) {
      return false;
    }

    const now = new Date().toISOString();

    setCollaborationRequests((previous) =>
      previous.map((request) =>
        request.id === requestId
          ? {
              ...request,
              status: "Withdrawn",
              updatedAt: now,
              history: [
                {
                  status: "Withdrawn",
                  updatedAt: now,
                  updatedBy: requesterEmail,
                  note: "Request withdrawn by requester",
                },
                ...(request.history || []),
              ],
            }
          : request
      )
    );

    addNotification({
      title: "Collaboration Request Withdrawn",
      message: `Your collaboration request with ${
        existingRequest.institutionName || "the institution"
      } has been withdrawn.`,
      type: "info",
      category: "Collaboration",
      userEmail: existingRequest.email || requesterEmail,
      relatedId: existingRequest.id,
    });

    return true;
  };

  const addCollaborationNote = (
    requestId,
    note,
    updatedBy = "Demonstration Administrator"
  ) => {
    if (!note?.trim()) {
      return false;
    }

    const existingRequest = collaborationRequests.find(
      (request) => request.id === requestId
    );

    if (!existingRequest) {
      return false;
    }

    const now = new Date().toISOString();

    setCollaborationRequests((previous) =>
      previous.map((request) =>
        request.id === requestId
          ? {
              ...request,
              updatedAt: now,
              history: [
                {
                  status: request.status,
                  updatedAt: now,
                  updatedBy,
                  note: note.trim(),
                },
                ...(request.history || []),
              ],
            }
          : request
      )
    );

    return true;
  };

  const value = {
    collaborationRequests,
    collaborationStatuses: [
      ...COLLABORATION_STATUSES,
      "Withdrawn",
    ],
    addCollaborationRequest,
    updateCollaborationStatus,
    withdrawCollaborationRequest,
    addCollaborationNote,
  };

  return (
    <CollaborationContext.Provider value={value}>
      {children}
    </CollaborationContext.Provider>
  );
}

export function useCollaboration() {
  const context = useContext(CollaborationContext);

  if (!context) {
    throw new Error(
      "useCollaboration must be used inside CollaborationProvider."
    );
  }

  return context;
}