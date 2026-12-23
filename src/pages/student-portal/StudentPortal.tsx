
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

import graciaLogo from "../../assets/images/gracia.png";

import "./StudentPortal.scss";

function StudentPortal() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSignIn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setMessage(
      "Student sign-in will be available once the portal is connected to the Gracia backend."
    );
  };

  const handleForgotPassword = () => {
    setMessage(
      "Password recovery will be available once the student portal is connected to the Gracia backend."
    );
  };

  return (
    <main className="student-access-page">
      <section className="student-access-card">

        <Link to="/" className="student-access-logo-link" aria-label="Gracia home">
          <img
            src={graciaLogo}
            alt="Gracia Education Hub"
            className="student-access-logo"
          />
        </Link>

        <div className="student-access-heading">
          <span className="student-access-label">
            STUDENT PORTAL
          </span>

          <h1>Welcome Back</h1>

          <p>
            Sign in to access your student portal and continue your learning journey.
          </p>
        </div>

        <form
          onSubmit={handleSignIn}
          className="student-access-form"
        >
          <div className="student-form-group">
            <label htmlFor="studentEmail">
              Email Address
            </label>

            <input
              type="email"
              id="studentEmail"
              name="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="username"
            />
          </div>

          <div className="student-form-group">
            <label htmlFor="studentPassword">
              Password
            </label>

            <div className="student-password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="studentPassword"
                name="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                autoComplete="current-password"
              />

              <button
                type="button"
                className="student-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="student-forgot-wrapper">
            <button
              type="button"
              className="student-forgot-link"
              onClick={handleForgotPassword}
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className="student-signin-button"
          >
            Sign in
          </button>

          {message && (
            <p className="student-access-message" role="status">
              {message}
            </p>
          )}
        </form>

        <div className="student-card-footer">
          <span className="student-footer-line"></span>
          <span>STUDENT ACCESS</span>
          <span className="student-footer-line"></span>
        </div>

      </section>
    </main>
  );
}

export default StudentPortal;
