
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import {
  authenticateMockUser,
  setMockRole,
} from "../../auth/mockAuth";

import graciaLogo from "../../assets/images/gracia.png";

import "./StaffPortal.scss";

function StaffPortal() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSignIn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const role = authenticateMockUser(email, password);

    if (!role) {
      setMessage("Invalid username or password. Please try again.");
      return;
    }

    setMockRole(role);

    switch (role) {
      case "ceo":
        navigate("/ceo-portal", { replace: true });
        break;

      case "ict":
        navigate("/ict-portal", { replace: true });
        break;

      case "edu":
        navigate("/educator-portal", { replace: true });
        break;

      default:
        setMessage("Your account does not have portal access.");
    }
  };

  const handleForgotPassword = () => {
    setMessage(
      "Password recovery will be available once the staff portal is connected to the Gracia backend."
    );
  };

  return (
    <main className="staff-access-page">
      <section className="staff-access-card">

        <Link to="/" className="staff-access-logo-link" aria-label="Gracia home">
          <img
            src={graciaLogo}
            alt="Gracia Education Hub"
            className="staff-access-logo"
          />
        </Link>

        <div className="staff-access-heading">
          <span className="staff-access-label">
            STAFF PORTAL
          </span>

          <h1>Welcome Back</h1>

          <p>
            Sign in to access your staff portal and continue your work.
          </p>
        </div>

        <form onSubmit={handleSignIn} className="staff-access-form">
          <div className="staff-form-group">
            <label htmlFor="staffEmail">
              Username or Email Address
            </label>

            <input
              type="text"
              id="staffEmail"
              name="username"
              placeholder="Enter your username or work email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="username"
            />
          </div>

          <div className="staff-form-group">
            <label htmlFor="staffPassword">
              Password
            </label>

            <div className="staff-password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="staffPassword"
                name="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                autoComplete="current-password"
              />

              <button
                type="button"
                className="staff-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="staff-forgot-wrapper">
            <button
              type="button"
              className="staff-forgot-link"
              onClick={handleForgotPassword}
            >
              Forgot password?
            </button>
          </div>

          <button type="submit" className="staff-signin-button">
            Sign in
          </button>

          {message && (
            <p className="staff-access-message" role="alert">
              {message}
            </p>
          )}
        </form>

        <div className="staff-card-footer">
          <span className="staff-footer-line"></span>
          <span>STAFF ACCESS</span>
          <span className="staff-footer-line"></span>
        </div>
      </section>
    </main>
  );
}

export default StaffPortal;
