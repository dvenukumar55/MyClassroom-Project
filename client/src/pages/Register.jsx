
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import "../assets/Login.css";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [role, setRole] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!role) {
      setError("Please select Student or Faculty");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }

    if (!identifier.trim()) {
      setError(
        role === "student"
          ? "Roll number is required"
          : "Email is required"
      );
      return;
    }

    setLoading(true);

    try {
      const requestBody = {
        password,
        role,
        ...(role === "student"
          ? { rollNo: identifier.trim().toUpperCase() }
          : { email: identifier.trim().toLowerCase() })
      };

      // Step 1: Register account
      await api.post("/api/auth/register", requestBody);

      // Step 2: Automatically log in
      const loginResponse = await api.post(
        "/api/auth/login",
        requestBody
      );

      const { token, role: userRole } = loginResponse.data;

      // Step 3: Save authentication details
      login({ token, role: userRole }, token);

      // Step 4: Open dashboard
      navigate("/dashboard", { replace: true });

    } catch (err) {
      setError(
        err.response?.data?.msg || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-header">
          <div className="logo">MC</div>
          <h2>Create Account</h2>
          <p className="subtitle">
            Join your MyClassroom community.
          </p>
        </div>

        {error && (
          <div className="error-message">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="login-form">

          <div className="role-selector">
            <button
              type="button"
              className={`role-btn ${
                role === "student" ? "active" : ""
              }`}
              onClick={() => {
                setRole("student");
                setIdentifier("");
                setPassword("");
                setConfirmPassword("");
                setError("");
              }}
            >
              <span className="role-icon">🎓</span>
              Student
            </button>

            <button
              type="button"
              className={`role-btn ${
                role === "faculty" ? "active" : ""
              }`}
              onClick={() => {
                setRole("faculty");
                setIdentifier("");
                setPassword("");
                setConfirmPassword("");
                setError("");
              }}
            >
              <span className="role-icon">👨‍🏫</span>
              Faculty
            </button>
          </div>

          {role && (
            <>
              <div className="input-group">
                <span className="input-icon">
                  {role === "student" ? "🎓" : "📧"}
                </span>

                <input
                  type={role === "faculty" ? "email" : "text"}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={
                    role === "student"
                      ? "Roll Number"
                      : "Email Address"
                  }
                  required
                />
              </div>

              <div className="input-group password-input">
                <span className="input-icon">🔒</span>

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? "👁️‍🗨️" : "👁️"}
                </button>
              </div>

              <div className="input-group password-input">
                <span className="input-icon">🔐</span>

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  placeholder="Confirm Password"
                  required
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showConfirmPassword ? "👁️‍🗨️" : "👁️"}
                </button>
              </div>

              <div className="input-group">
                <button
                  type="submit"
                  className={`submit-btn ${
                    loading ? "loading" : ""
                  }`}
                  disabled={loading}
                >
                  <span className="btn-label">
                    {loading
                      ? "Creating Account..."
                      : "Create Account"}
                  </span>
                </button>
              </div>
            </>
          )}

        </form>

        <div className="register-link">
          <p>
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>
              Sign In
            </span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;
