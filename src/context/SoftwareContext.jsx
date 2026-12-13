import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import softwareData from "../data/softwareData";

const SoftwareContext = createContext();

export function SoftwareProvider({ children }) {
  const [software, setSoftware] = useState(() => {
    try {
      const savedSoftware = localStorage.getItem("gcetSoftware");

      return savedSoftware
        ? JSON.parse(savedSoftware)
        : softwareData;
    } catch (error) {
      console.error("Unable to load software data:", error);
      return softwareData;
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "gcetSoftware",
      JSON.stringify(software)
    );
  }, [software]);

  const addSoftware = (newSoftware) => {
    setSoftware((previousSoftware) => [
      ...previousSoftware,
      newSoftware,
    ]);
  };

  const updateSoftware = (id, updatedData) => {
    setSoftware((previousSoftware) =>
      previousSoftware.map((item) =>
        item.id === id
          ? { ...item, ...updatedData }
          : item
      )
    );
  };

  return (
    <SoftwareContext.Provider
      value={{
        software,
        addSoftware,
        updateSoftware,
      }}
    >
      {children}
    </SoftwareContext.Provider>
  );
}

export function useSoftware() {
  return useContext(SoftwareContext);
}