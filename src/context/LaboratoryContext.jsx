import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import laboratoryData from "../data/laboratoryData";

const LaboratoryContext = createContext();

// Add verification fields to existing laboratory records.
function addVerificationFields(items) {
  return items.map((item) => ({
    ...item,
    verificationStatus: item.verificationStatus || "Pending",
    verifiedBy: item.verifiedBy || "",
    verifiedAt: item.verifiedAt || "",
  }));
}

export function LaboratoryProvider({ children }) {
  const [laboratories, setLaboratories] = useState(() => {
    try {
      const savedLaboratories = localStorage.getItem(
        "gcetLaboratories"
      );

      if (savedLaboratories) {
        return addVerificationFields(
          JSON.parse(savedLaboratories)
        );
      }

      return addVerificationFields(laboratoryData);
    } catch (error) {
      console.error("Unable to load laboratory data:", error);
      return addVerificationFields(laboratoryData);
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "gcetLaboratories",
      JSON.stringify(laboratories)
    );
  }, [laboratories]);

  // Add a new laboratory.
  const addLaboratory = (newLaboratory) => {
    const laboratoryWithVerification = {
      ...newLaboratory,
      verificationStatus: "Pending",
      verifiedBy: "",
      verifiedAt: "",
    };

    setLaboratories((previousLaboratories) => [
      ...previousLaboratories,
      laboratoryWithVerification,
    ]);
  };

  // Update an existing laboratory.
  const updateLaboratory = (id, updatedData) => {
    setLaboratories((previousLaboratories) =>
      previousLaboratories.map((item) =>
        item.id === id
          ? { ...item, ...updatedData }
          : item
      )
    );
  };

  // Verify, reject, or reset laboratory verification.
  const verifyLaboratory = (id, status, verifiedBy) => {
    if (!["Verified", "Rejected", "Pending"].includes(status)) {
      return;
    }

    setLaboratories((previousLaboratories) =>
      previousLaboratories.map((item) =>
        item.id === id
          ? {
              ...item,
              verificationStatus: status,
              verifiedBy: status === "Pending" ? "" : verifiedBy,
              verifiedAt:
                status === "Pending"
                  ? ""
                  : new Date().toISOString(),
            }
          : item
      )
    );
  };

  return (
    <LaboratoryContext.Provider
      value={{
        laboratories,
        addLaboratory,
        updateLaboratory,
        verifyLaboratory,
      }}
    >
      {children}
    </LaboratoryContext.Provider>
  );
}

export function useLaboratories() {
  return useContext(LaboratoryContext);
}