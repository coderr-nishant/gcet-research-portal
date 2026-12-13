import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext = createContext(null);

const USERS_STORAGE_KEY = "gcetRegisteredUsers";

const getRegisteredUsers = () => {
  try {
    const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);

    if (savedUsers) {
      const parsedUsers = JSON.parse(savedUsers);

      return Array.isArray(parsedUsers) ? parsedUsers : [];
    }
  } catch (error) {
    console.error("Unable to load registered users:", error);
  }

  return [];
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("gcetUser");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error("Unable to load login session:", error);
      return null;
    }
  });

  // Register a new regular user.
  const register = (userData) => {
    const registeredUsers = getRegisteredUsers();

    const email = userData.email?.trim().toLowerCase();

    if (!userData.name?.trim()) {
      return {
        success: false,
        message: "Name is required.",
      };
    }

    if (!email) {
      return {
        success: false,
        message: "Email address is required.",
      };
    }

    if (!userData.department?.trim()) {
      return {
        success: false,
        message: "Department is required.",
      };
    }

    if (!userData.password) {
      return {
        success: false,
        message: "Password is required.",
      };
    }

    const emailExists = registeredUsers.some(
      (registeredUser) => registeredUser.email === email
    );

    if (emailExists) {
      return {
        success: false,
        message: "An account with this email already exists.",
      };
    }

    const newUser = {
      id: `GCET-USER-${Date.now()}`,
      name: userData.name.trim(),
      email,
      department: userData.department.trim(),
      password: userData.password,
      role: "user",
      status: "Active",
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        USERS_STORAGE_KEY,
        JSON.stringify([...registeredUsers, newUser])
      );

      return {
        success: true,
        message: "Registration successful.",
      };
    } catch (error) {
      console.error("Unable to register user:", error);

      return {
        success: false,
        message: "Unable to complete registration. Please try again.",
      };
    }
  };

  // Login.
  const login = (email, role, password) => {
    const normalizedEmail = email.trim().toLowerCase();

    let userData;

    // Preserve the existing admin login behavior.
    if (role === "admin") {
      userData = {
        email: normalizedEmail,
        role: "admin",
      };
    } else {
      // Verify regular user credentials.
      const registeredUsers = getRegisteredUsers();

      const registeredUser = registeredUsers.find(
        (item) =>
          item.email === normalizedEmail &&
          item.password === password
      );

      if (!registeredUser) {
        return {
          success: false,
          message: "Invalid email or password. Please register first.",
        };
      }

      if (registeredUser.status === "Inactive") {
        return {
          success: false,
          message: "Your account is inactive. Please contact the administrator.",
        };
      }

      userData = {
        id: registeredUser.id,
        name: registeredUser.name,
        email: registeredUser.email,
        department: registeredUser.department,
        role: "user",
      };
    }

    localStorage.setItem("gcetUser", JSON.stringify(userData));
    setUser(userData);

    return {
      success: true,
      user: userData,
    };
  };

  const logout = () => {
    localStorage.removeItem("gcetUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}