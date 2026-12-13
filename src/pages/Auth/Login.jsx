import { useState } from "react";
import {
  useNavigate,
  Link,
  Navigate,
} from "react-router-dom";

import {
  UserRound,
  ShieldCheck,
  LockKeyhole,
  Mail,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import "./Login.css";

function Login() {
  const [activeTab, setActiveTab] = useState("user");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const { login, user } = useAuth();

  // Redirect already logged-in users.
  if (user && !isSubmitting) {
    return (
      <Navigate
        to={
          user.role === "admin"
            ? "/admin-dashboard"
            : "/dashboard"
        }
        replace
      />
    );
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrorMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setErrorMessage("");

    const result = login(
      formData.email,
      activeTab,
      formData.password
    );

    if (!result.success) {
      setErrorMessage(result.message);
      setIsSubmitting(false);
      return;
    }

    const requestedPage = sessionStorage.getItem(
      "gcetRedirectAfterLogin"
    );

    sessionStorage.removeItem("gcetRedirectAfterLogin");

    if (requestedPage) {
      navigate(requestedPage, { replace: true });
    } else {
      navigate(
        activeTab === "user"
          ? "/dashboard"
          : "/admin-dashboard",
        { replace: true }
      );
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);

    setFormData({
      email: "",
      password: "",
    });

    setErrorMessage("");
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-brand">
          <div className="login-logo">GCET</div>
          <h1>Research Portal</h1>
          <p>Research Equipment & Facilities Management</p>
        </div>

        <div className="login-tabs">
          <button
            type="button"
            className={activeTab === "user" ? "active" : ""}
            onClick={() => handleTabChange("user")}
          >
            <UserRound size={18} />
            User Login
          </button>

          <button
            type="button"
            className={activeTab === "admin" ? "active" : ""}
            onClick={() => handleTabChange("admin")}
          >
            <ShieldCheck size={18} />
            Admin Login
          </button>
        </div>

        <div className="login-form-heading">
          <h2>
            {activeTab === "user"
              ? "Welcome Back!"
              : "Administrator Login"}
          </h2>

          <p>
            {activeTab === "user"
              ? "Sign in to access your research dashboard."
              : "Sign in to manage the research portal."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">

          <div className="login-input-group">
            <label htmlFor="email">Email Address</label>

            <div className="login-input-wrapper">
              <Mail size={19} />

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="login-input-group">
            <label htmlFor="password">Password</label>

            <div className="login-input-wrapper">
              <LockKeyhole size={19} />

              <input
                id="password"
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {errorMessage && (
            <p
              style={{
                color: "#dc2626",
                fontSize: "14px",
                margin: "0",
              }}
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="login-submit-btn"
          >
            {activeTab === "user"
              ? "Login as User"
              : "Login as Admin"}
          </button>

        </form>

        {activeTab === "user" && (
          <p style={{ textAlign: "center", marginTop: "18px" }}>
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{
                color: "#2563eb",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Register Here
            </Link>
          </p>
        )}

        <div className="login-footer">
          <Link to="/">Back to Home</Link>
        </div>

        <div className="login-demo-notice">
          Demonstration Login: Actual authentication will
          be implemented during backend integration.
        </div>

      </div>
    </div>
  );
}

export default Login;