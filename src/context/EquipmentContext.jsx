import { createContext, useContext, useEffect, useState } from "react";

import equipmentData from "../data/equipmentData";

const EquipmentContext = createContext();

function addVerificationFields(items) {
  return items.map((item) => ({
    ...item,
    verificationStatus: item.verificationStatus || "Pending",
    verifiedBy: item.verifiedBy || "",
    verifiedAt: item.verifiedAt || ""
  }));
}

export function EquipmentProvider({ children }) {
  const [equipment, setEquipment] = useState(() => {
    try {
      const savedEquipment = localStorage.getItem("gcetEquipment");

      if (savedEquipment) {
        return addVerificationFields(JSON.parse(savedEquipment));
      }

      return equipmentData;
    } catch (error) {
      console.error("Unable to load equipment data:", error);
      return equipmentData;
    }
  });

  useEffect(() => {
    localStorage.setItem("gcetEquipment", JSON.stringify(equipment));
  }, [equipment]);

  const addEquipment = (newEquipment) => {
    const equipmentWithVerification = {
      ...newEquipment,
      verificationStatus: "Pending",
      verifiedBy: "",
      verifiedAt: ""
    };

    setEquipment((prev) => [...prev, equipmentWithVerification]);
  };

  const updateEquipment = (id, updatedData) => {
    setEquipment((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...updatedData } : item
      )
    );
  };

  // Verify or reject an equipment record.
  const verifyEquipment = (id, status, verifiedBy) => {
    if (!["Verified", "Rejected", "Pending"].includes(status)) {
      return;
    }

    setEquipment((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              verificationStatus: status,
              verifiedBy: status === "Pending" ? "" : verifiedBy,
              verifiedAt:
                status === "Pending" ? "" : new Date().toISOString()
            }
          : item
      )
    );
  };

  return (
    <EquipmentContext.Provider
      value={{
        equipment,
        addEquipment,
        updateEquipment,
        verifyEquipment
      }}
    >
      {children}
    </EquipmentContext.Provider>
  );
}

export function useEquipment() {
  return useContext(EquipmentContext);
}