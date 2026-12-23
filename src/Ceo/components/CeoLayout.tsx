
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { ShieldAlert, LogOut, Clock } from "lucide-react";

import CeoSidebar from "./CeoSidebar";
import CeoTopbar from "./CeoTopbar";

import { clearMockSession } from "../../auth/mockAuth";

import "../styles/CeoLayout.scss";
import "../styles/CeoPages.scss";
import "../styles/CeoSecurity.scss";

const IDLE_LIMIT = 2 * 60 * 1000;
const WARNING_DURATION = 30;

export default function CeoLayout() {
  const navigate = useNavigate();

  const [showWarning, setShowWarning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(WARNING_DURATION);

  const lastActivityRef = useRef(Date.now());
  const warningDeadlineRef = useRef<number | null>(null);

  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scheduleIdleRef = useRef<() => void>(() => {});

  // Clear the session and return to the staff login page.
  const logout = useCallback(() => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
    }

    warningDeadlineRef.current = null;

    clearMockSession();

    setShowWarning(false);

    navigate("/staff-portal", { replace: true });
  }, [navigate]);

  // Trigger the security warning.
  const beginWarning = useCallback(() => {
    if (warningDeadlineRef.current !== null) return;

    const deadline = Date.now() + WARNING_DURATION * 1000;

    warningDeadlineRef.current = deadline;

    setSecondsLeft(WARNING_DURATION);
    setShowWarning(true);
  }, []);

  // Detect user activity and schedule the next idle check.
  useEffect(() => {
    const scheduleIdle = () => {
      if (warningDeadlineRef.current !== null) return;

      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }

      const elapsed = Date.now() - lastActivityRef.current;
      const remaining = Math.max(0, IDLE_LIMIT - elapsed);

      idleTimerRef.current = setTimeout(
        beginWarning,
        remaining
      );
    };

    scheduleIdleRef.current = scheduleIdle;

    const handleActivity = () => {
      // Once the warning appears, activity alone cannot dismiss it.
      // The CEO must explicitly select Stay signed in.
      if (warningDeadlineRef.current !== null) return;

      lastActivityRef.current = Date.now();
      scheduleIdle();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState !== "visible") return;

      const deadline = warningDeadlineRef.current;

      // Check the actual deadline when the CEO returns to the tab.
      if (deadline !== null) {
        if (Date.now() >= deadline) {
          logout();
        } else {
          setSecondsLeft(
            Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
          );
        }

        return;
      }

      const elapsed = Date.now() - lastActivityRef.current;

      if (elapsed >= IDLE_LIMIT) {
        beginWarning();
      } else {
        scheduleIdle();
      }
    };

    const activityEvents = [
      "pointerdown",
      "pointermove",
      "keydown",
      "scroll",
      "touchstart",
      "wheel",
    ];

    activityEvents.forEach((event) => {
      window.addEventListener(event, handleActivity, {
        passive: true,
      });
    });

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    scheduleIdle();

    return () => {
      activityEvents.forEach((event) => {
        window.removeEventListener(event, handleActivity);
      });

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
    };
  }, [beginWarning, logout]);

  // Run the 30-second security countdown.
  useEffect(() => {
    if (!showWarning) return;

    const countdown = setInterval(() => {
      const deadline = warningDeadlineRef.current;

      if (deadline === null) return;

      const remaining = Math.ceil(
        (deadline - Date.now()) / 1000
      );

      if (remaining <= 0) {
        clearInterval(countdown);
        logout();
        return;
      }

      setSecondsLeft(remaining);
    }, 250);

    return () => clearInterval(countdown);
  }, [showWarning, logout]);

  // CEO explicitly confirms that the session should remain active.
  const staySignedIn = () => {
    warningDeadlineRef.current = null;

    lastActivityRef.current = Date.now();

    setSecondsLeft(WARNING_DURATION);
    setShowWarning(false);

    // Start a fresh two-minute inactivity period.
    scheduleIdleRef.current();
  };

  return (
    <div className="ceo-system">
      <CeoSidebar />

      <div className="ceo-main">
        <CeoTopbar
          securityAlert={showWarning}
          onLogout={logout}
        />

        <main className="ceo-content">
          <Outlet />
        </main>
      </div>

      {/* Mandatory inactivity warning */}
      {showWarning && (
        <div
          className="ceo-security-overlay"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="ceo-security-title"
          aria-describedby="ceo-security-description"
        >
          <div className="ceo-security-modal">
            <div className="ceo-security-icon">
              <ShieldAlert size={32} />
            </div>

            <span className="ceo-security-label">
              SECURITY NOTIFICATION
            </span>

            <h2 id="ceo-security-title">
              Your session is about to expire
            </h2>

            <p id="ceo-security-description">
              Your CEO workspace has been inactive for two minutes.
              For security reasons, your session will automatically
              expire unless you confirm that you want to continue.
            </p>

            <div className="ceo-countdown">
              <Clock size={19} />

              <strong>
                {String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:
                {String(secondsLeft % 60).padStart(2, "0")}
              </strong>

              <span>remaining</span>
            </div>

            <div className="ceo-security-progress">
              <div
                style={{
                  width: `${(secondsLeft / WARNING_DURATION) * 100}%`,
                }}
              />
            </div>

            <div className="ceo-security-actions">
              <button
                type="button"
                className="ceo-stay-button"
                onClick={staySignedIn}
              >
                Stay signed in
              </button>

              <button
                type="button"
                className="ceo-exit-button"
                onClick={logout}
              >
                <LogOut size={17} />
                Log out now
              </button>
            </div>

            <small>
              This security measure helps protect confidential
              executive information from unauthorised access.
            </small>
          </div>
        </div>
      )}
    </div>
  );
}
