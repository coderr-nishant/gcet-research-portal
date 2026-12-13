import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  UserRound,
  Mail,
  LockKeyhole,
  Building2,
  UserPlus,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useUsers } from "../../context/UserContext";

import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const { register } = useAuth();
  const { addUser } = useUsers();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    password: "",
    confirmPassword: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrorMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (formData.password.length < 6) {
      setErrorMessage(
        "Password must contain at least 6 characters."
      );
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    const result = register({
      name: formData.name,
      email: formData.email,
      department: formData.department,
      password: formData.password,
    });

    if (!result.success) {
      setErrorMessage(result.message);
      return;
    }

    // Add the newly registered user to Admin User Management.
    addUser({
      name: formData.name,
      email: formData.email,
      department: formData.department,
      role: "user",
    });

    navigate("/login", {
      state: {
        registrationSuccess: true,
        email: formData.email,
      },
    });
  };

  return (
    <div className="login-page">
      <div className="login-card register-card">

        <div className="login-brand">
          <div className="login-logo">GCET</div>
          <h1>Research Portal</h1>
          <p>Research Equipment & Facilities Management</p>
        </div>

        <div className="register-heading">
          <h2>Create Your Account</h2>
          <p>
            Register to access research facilities and services.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">

          <div className="login-input-group">
            <label htmlFor="name">Full Name</label>

            <div className="login-input-wrapper">
              <UserRound size={19} />

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="login-input-group">
            <label htmlFor="register-email">Email Address</label>

            <div className="login-input-wrapper">
              <Mail size={19} />

              <input
                id="register-email"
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
            <label htmlFor="department">Department</label>

            <div className="login-input-wrapper">
              <Building2 size={19} />

              <input
                id="department"
                type="text"
                name="department"
                placeholder="Enter your department"
                value={formData.department}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="login-input-group">
            <label htmlFor="register-password">Password</label>

            <div className="login-input-wrapper">
              <LockKeyhole size={19} />

              <input
                id="register-password"
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                required
              />
            </div>
          </div>

          <div className="login-input-group">
            <label htmlFor="confirmPassword">
              Confirm Password
            </label>

            <div className="login-input-wrapper">
              <LockKeyhole size={19} />

              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength={6}
                required
              />
            </div>
          </div>

          {errorMessage && (
            <p className="register-error">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="login-submit-btn register-submit-btn"
          >
            <UserPlus size={18} />
            Create Account
          </button>

        </form>

        <div className="register-login-link">
          Already have an account?{" "}
          <Link to="/login">Login Here</Link>
        </div>

        <div className="login-footer">
          <Link to="/">Back to Home</Link>
        </div>

      </div>
    </div>
  );
}

export default Register;