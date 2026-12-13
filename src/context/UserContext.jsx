import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const UserContext = createContext(null);

const STORAGE_KEY = "gcetUsers";

const getInitialUsers = () => {
  try {
    const savedUsers = localStorage.getItem(STORAGE_KEY);

    if (savedUsers) {
      const parsedUsers = JSON.parse(savedUsers);

      if (Array.isArray(parsedUsers)) {
        return parsedUsers;
      }
    }
  } catch (error) {
    console.error("Unable to load users:", error);
  }

  return [];
};

export function UserProvider({ children }) {
  const [users, setUsers] = useState(getInitialUsers);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    } catch (error) {
      console.error("Unable to save users:", error);
    }
  }, [users]);

  // Add a user to the portal directory.
  const addUser = (userData) => {
    const email = userData.email?.trim().toLowerCase();

    if (!email) {
      return {
        success: false,
        message: "Email address is required.",
      };
    }

    const emailExists = users.some(
      (user) => user.email?.toLowerCase() === email
    );

    if (emailExists) {
      return {
        success: false,
        message: "A user with this email already exists.",
      };
    }

    const newUser = {
      id: `DEMO-USER-${Date.now()}`,
      name: userData.name?.trim() || "Unnamed User",
      email,
      department: userData.department?.trim() || "Not Specified",
      role: userData.role === "admin" ? "admin" : "user",
      status: "Active",
      createdAt: new Date().toISOString(),
    };

    setUsers((previous) => [newUser, ...previous]);

    return {
      success: true,
      user: newUser,
    };
  };

  // Update user details.
  const updateUser = (userId, updatedData) => {
    setUsers((previous) =>
      previous.map((user) => {
        if (user.id !== userId) {
          return user;
        }

        return {
          ...user,
          name:
            updatedData.name !== undefined
              ? updatedData.name.trim()
              : user.name,
          department:
            updatedData.department !== undefined
              ? updatedData.department.trim()
              : user.department,
          role:
            updatedData.role === "admin" ||
            updatedData.role === "user"
              ? updatedData.role
              : user.role,
        };
      })
    );
  };

  // Activate or deactivate a user account in the directory.
  const updateUserStatus = (userId, newStatus) => {
    if (!["Active", "Inactive"].includes(newStatus)) {
      return false;
    }

    setUsers((previous) =>
      previous.map((user) =>
        user.id === userId
          ? { ...user, status: newStatus }
          : user
      )
    );

    return true;
  };

  // Remove a user from the directory.
  const deleteUser = (userId) => {
    setUsers((previous) =>
      previous.filter((user) => user.id !== userId)
    );
  };

  const value = {
    users,
    addUser,
    updateUser,
    updateUserStatus,
    deleteUser,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUsers must be used inside UserProvider.");
  }

  return context;
}