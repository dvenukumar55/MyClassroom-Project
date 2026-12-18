
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import "../assets/Login.css";

const Login = () => {
  const [role, setRole] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let requestBody;

      if (role === "student") {
        requestBody = { rollNo: identifier, password };
      } else if (role === "faculty") {
        requestBody = { email: identifier, password };
      } else {
        setError("Please select a role");
        setLoading(false);
        return;
      }

      const response = await api.post("/api/auth/login", requestBody);
      const { token, role: userRole } = response.data;

      login({ token, role: userRole }, token);
      navigate("/dashboard", { replace: true });

    } catch (err) {
      setError(err.response?.data?.msg || "Login failed");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-header">
          <div className="logo">MC</div>
          <h2>MyClassroom</h2>
          <p className="subtitle">Your classroom, connected.</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">

          <div className="role-selector">
            <button
              type="button"
              className={`role-btn ${role === "student" ? "active" : ""}`}
              onClick={() => setRole("student")}
            >
              <span className="role-icon">🎓</span>
              Student
            </button>

            <button
              type="button"
              className={`role-btn ${role === "faculty" ? "active" : ""}`}
              onClick={() => setRole("faculty")}
            >
              <span className="role-icon">👨‍🏫</span>
              Faculty
            </button>
          </div>

          {role === "student" && (
            <div className="input-group">
              <span className="input-icon">🔢</span>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Roll Number"
                required
                autoComplete="off"
              />
            </div>
          )}

          {role === "faculty" && (
            <div className="input-group">
              <span className="input-icon">📧</span>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Email Address"
                required
                autoComplete="email"
              />
            </div>
          )}

          <div className="input-group password-input">
            <span className="input-icon">🔒</span>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              autoComplete="current-password"
            />

            <button
              type="button"
              className="password-toggle"
              onClick={togglePasswordVisibility}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "👁️‍🗨️" : "👁️"}
            </button>
          </div>

          <div className="input-group">
            <button
              type="submit"
              className={`submit-btn ${loading ? "loading" : ""}`}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="btn-spinner"></span>
                  <span className="btn-label">Signing in...</span>
                </>
              ) : (
                <span className="btn-label">Sign In</span>
              )}
            </button>
          </div>

        </form>

        <div className="register-link">
          <p>
            New One?{" "}
            <span onClick={() => navigate("/register")}>
              Create an account
            </span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Login;
