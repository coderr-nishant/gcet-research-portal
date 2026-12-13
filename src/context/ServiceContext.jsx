import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import serviceData from "../data/serviceData";
import { useNotifications } from "./NotificationContext";

const ServiceContext = createContext(null);

const STORAGE_KEY = "gcetServiceRequests";

const SERVICE_STATUSES = [
  "Submitted",
  "Assigned",
  "In Progress",
  "Awaiting Parts",
  "Resolved",
  "Closed",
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
    console.error("Unable to load service requests:", error);
  }

  return serviceData.map((request) => ({
    ...request,
    maintenanceHistory: [
      {
        status: request.status || "Submitted",
        updatedAt: new Date().toISOString(),
        updatedBy: "Demonstration System",
        note: "Initial demonstration record",
      },
    ],
  }));
};

export function ServiceProvider({ children }) {
  const { addNotification } = useNotifications();

  const [serviceRequests, setServiceRequests] = useState(
    getInitialRequests
  );

  // Save service requests in localStorage.
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(serviceRequests)
      );
    } catch (error) {
      console.error("Unable to save service requests:", error);
    }
  }, [serviceRequests]);

  // Create a new maintenance request.
  const addServiceRequest = (requestData) => {
    const newRequest = {
      ...requestData,
      id: `DEMO-TKT-${Date.now()}`,
      status: "Submitted",
      assignedTo: "Not Assigned",
      createdAt: new Date().toISOString(),
      maintenanceHistory: [
        {
          status: "Submitted",
          updatedAt: new Date().toISOString(),
          updatedBy: requestData.requester || "Demonstration User",
          note: "Maintenance request submitted",
        },
      ],
    };

    setServiceRequests((previous) => [
      newRequest,
      ...previous,
    ]);

    addNotification({
      title: "Maintenance Request Submitted",
      message: `Your maintenance request for ${
        newRequest.equipmentName || newRequest.equipmentId
      } has been submitted successfully.`,
      type: "success",
      category: "Maintenance",
      userEmail:
        newRequest.requesterEmail ||
        newRequest.email ||
        null,
      relatedId: newRequest.id,
    });

    return newRequest;
  };

  // Update the status of a maintenance request.
  const updateServiceStatus = (
    requestId,
    newStatus,
    updatedBy = "Demonstration Administrator",
    note = ""
  ) => {
    if (!SERVICE_STATUSES.includes(newStatus)) {
      return false;
    }

    const existingRequest = serviceRequests.find(
      (request) => request.id === requestId
    );

    if (!existingRequest || existingRequest.status === newStatus) {
      return false;
    }

    setServiceRequests((previous) =>
      previous.map((request) => {
        if (request.id !== requestId) {
          return request;
        }

        const historyEntry = {
          status: newStatus,
          updatedAt: new Date().toISOString(),
          updatedBy,
          note: note || `Status changed to ${newStatus}`,
        };

        return {
          ...request,
          status: newStatus,
          resolvedAt:
            newStatus === "Resolved"
              ? new Date().toISOString()
              : request.resolvedAt || null,
          closedAt:
            newStatus === "Closed"
              ? new Date().toISOString()
              : request.closedAt || null,
          maintenanceHistory: [
            historyEntry,
            ...(request.maintenanceHistory || []),
          ],
        };
      })
    );

    const statusNotifications = {
      Submitted: {
        title: "Maintenance Request Submitted",
        type: "info",
      },
      Assigned: {
        title: "Maintenance Request Assigned",
        type: "info",
      },
      "In Progress": {
        title: "Maintenance Work Started",
        type: "info",
      },
      "Awaiting Parts": {
        title: "Maintenance Awaiting Parts",
        type: "warning",
      },
      Resolved: {
        title: "Maintenance Request Resolved",
        type: "success",
      },
      Closed: {
        title: "Maintenance Request Closed",
        type: "success",
      },
    };

    const notification = statusNotifications[newStatus];

    addNotification({
      title: notification.title,
      message: `Your maintenance request for ${
        existingRequest.equipmentName ||
        existingRequest.equipmentId
      } has been updated to ${newStatus}.`,
      type: notification.type,
      category: "Maintenance",
      userEmail:
        existingRequest.requesterEmail ||
        existingRequest.email ||
        null,
      relatedId: existingRequest.id,
    });

    return true;
  };

  // Assign a maintenance request.
  const assignServiceRequest = (
    requestId,
    assignedTo,
    updatedBy = "Demonstration Administrator"
  ) => {
    if (!assignedTo?.trim()) {
      return false;
    }

    const existingRequest = serviceRequests.find(
      (request) => request.id === requestId
    );

    if (!existingRequest) {
      return false;
    }

    const assignedName = assignedTo.trim();

    setServiceRequests((previous) =>
      previous.map((request) => {
        if (request.id !== requestId) {
          return request;
        }

        const historyEntry = {
          status: request.status,
          updatedAt: new Date().toISOString(),
          updatedBy,
          note: `Assigned to ${assignedName}`,
        };

        return {
          ...request,
          assignedTo: assignedName,
          maintenanceHistory: [
            historyEntry,
            ...(request.maintenanceHistory || []),
          ],
        };
      })
    );

    addNotification({
      title: "Maintenance Request Assigned",
      message: `Your maintenance request for ${
        existingRequest.equipmentName ||
        existingRequest.equipmentId
      } has been assigned to ${assignedName}.`,
      type: "info",
      category: "Maintenance",
      userEmail:
        existingRequest.requesterEmail ||
        existingRequest.email ||
        null,
      relatedId: existingRequest.id,
    });

    return true;
  };

  // Update maintenance request details.
  const updateServiceRequest = (
    requestId,
    updatedData,
    updatedBy = "Demonstration Administrator"
  ) => {
    const existingRequest = serviceRequests.find(
      (request) => request.id === requestId
    );

    if (!existingRequest) {
      return false;
    }

    setServiceRequests((previous) =>
      previous.map((request) => {
        if (request.id !== requestId) {
          return request;
        }

        return {
          ...request,
          ...updatedData,
          id: request.id,
          status: request.status,
          maintenanceHistory: [
            {
              status: request.status,
              updatedAt: new Date().toISOString(),
              updatedBy,
              note: "Maintenance request details updated",
            },
            ...(request.maintenanceHistory || []),
          ],
        };
      })
    );

    return true;
  };

  // Add a maintenance history entry.
  const addMaintenanceHistory = (
    requestId,
    note,
    updatedBy = "Demonstration Administrator"
  ) => {
    if (!note?.trim()) {
      return false;
    }

    const existingRequest = serviceRequests.find(
      (request) => request.id === requestId
    );

    if (!existingRequest) {
      return false;
    }

    setServiceRequests((previous) =>
      previous.map((request) =>
        request.id === requestId
          ? {
              ...request,
              maintenanceHistory: [
                {
                  status: request.status,
                  updatedAt: new Date().toISOString(),
                  updatedBy,
                  note: note.trim(),
                },
                ...(request.maintenanceHistory || []),
              ],
            }
          : request
      )
    );

    return true;
  };

  const value = {
    serviceRequests,
    serviceStatuses: SERVICE_STATUSES,
    addServiceRequest,
    updateServiceStatus,
    assignServiceRequest,
    updateServiceRequest,
    addMaintenanceHistory,
  };

  return (
    <ServiceContext.Provider value={value}>
      {children}
    </ServiceContext.Provider>
  );
}

export function useServices() {
  const context = useContext(ServiceContext);

  if (!context) {
    throw new Error(
      "useServices must be used inside ServiceProvider."
    );
  }

  return context;
}