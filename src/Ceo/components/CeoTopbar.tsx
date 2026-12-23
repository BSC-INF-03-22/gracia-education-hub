
import { useEffect, useState } from "react";
import {
  Bell,
  Search,
  ChevronDown,
  LogOut,
  ShieldAlert,
  X,
} from "lucide-react";
import { useLocation } from "react-router-dom";

interface CeoTopbarProps {
  securityAlert: boolean;
  onLogout: () => void;
}

const pageTitles: Record<string, string> = {
  "ceo-portal": "Executive Workspace",
  academics: "Academic Performance",
  departments: "Departments",
  finance: "Finance & Investments",
  people: "People & Workforce",
  approvals: "Approvals & Decisions",
  reports: "Reports & Strategy",
  settings: "Settings",
};

export default function CeoTopbar({
  securityAlert,
  onLogout,
}: CeoTopbarProps) {
  const location = useLocation();
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const currentPath = location.pathname
    .replace(/\/+$/, "")
    .split("/")
    .filter(Boolean)
    .pop() || "ceo-portal";

  const currentPage =
    pageTitles[currentPath] || "Executive Workspace";

  // Automatically display the security notification when triggered.
  useEffect(() => {
    if (securityAlert) {
      setNotificationsOpen(true);
    } else {
      setNotificationsOpen(false);
    }
  }, [securityAlert]);

  return (
    <header className="ceo-topbar">
      <div className="ceo-topbar-left">
        <div className="ceo-breadcrumb">
          <span>Gracia Education Hub</span>
          <span className="ceo-breadcrumb-separator">/</span>
          <strong>{currentPage}</strong>
        </div>
      </div>

      <div className="ceo-topbar-right">
        <div className="ceo-search">
          <Search size={17} />
          <input
            type="search"
            placeholder="Search your workspace..."
            aria-label="Search your workspace"
          />
          <span>⌘ K</span>
        </div>

        {/* Notification bell */}
        <div className="ceo-notification-wrap">
          <button
            type="button"
            className="ceo-icon-button"
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            title="Notifications"
            onClick={() => setNotificationsOpen((previous) => !previous)}
          >
            <Bell size={19} />

            {securityAlert && (
              <span className="ceo-notification-dot" />
            )}
          </button>

          {notificationsOpen && (
            <div className="ceo-notification-panel">
              <div className="ceo-notification-heading">
                <div>
                  <strong>Notifications</strong>
                  <span>
                    {securityAlert ? "1 unread alert" : "No new alerts"}
                  </span>
                </div>

                <button
                  type="button"
                  aria-label="Close notifications"
                  onClick={() => setNotificationsOpen(false)}
                >
                  <X size={17} />
                </button>
              </div>

              {securityAlert ? (
                <div className="ceo-security-notification">
                  <div className="ceo-security-notification-icon">
                    <ShieldAlert size={21} />
                  </div>

                  <div>
                    <strong>Session security alert</strong>

                    <p>
                      Your CEO workspace has been idle for 2 minutes.
                      Your session will expire in 30 seconds unless
                      you confirm that you want to stay signed in.
                    </p>

                    <span>Security notification · Just now</span>
                  </div>
                </div>
              ) : (
                <div className="ceo-empty-notifications">
                  <Bell size={23} />
                  <p>You have no new notifications.</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* CEO profile */}
        <div className="ceo-profile">
          <div className="ceo-profile-avatar">C</div>

          <div className="ceo-profile-info">
            <strong>Executive</strong>
            <span>Chief Executive Officer</span>
          </div>

          <ChevronDown size={16} />
        </div>

        {/* Manual logout */}
        <button
          type="button"
          className="ceo-logout-button"
          onClick={onLogout}
          title="Log out"
          aria-label="Log out"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}
