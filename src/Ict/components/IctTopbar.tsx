
import { useState } from "react";
import {
  Bell,
  Search,
  ChevronDown,
  LogOut,
  ShieldCheck,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";
import { clearMockSession } from "../../auth/mockAuth";

const pageTitles: Record<string, string> = {
  "ict-portal": "ICT Overview",
  accounts: "Account Management",
  roles: "Roles & Permissions",
  "access-requests": "Access Requests",
  security: "Security Centre",
  "audit-logs": "Audit Logs",
  authentication: "Authentication & Password Security",
  systems: "Systems & Infrastructure",
  settings: "ICT Settings",
};

export default function IctTopbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const currentPath =
    location.pathname.replace(/\/+$/, "").split("/").pop() ||
    "ict-portal";

  const currentPage =
    pageTitles[currentPath] || "ICT Workspace";

  const handleLogout = () => {
    clearMockSession();
    navigate("/staff-portal", { replace: true });
  };

  return (
    <header className="ict-topbar">
      <div className="ict-topbar-heading">
        <div className="ict-breadcrumb">
          <span>Gracia Education Hub</span>
          <span>/</span>
          <strong>{currentPage}</strong>
        </div>

        <span className="ict-topbar-subtitle">
          Technology Administration & Security Operations
        </span>
      </div>

      <div className="ict-topbar-actions">
        <label className="ict-search">
          <Search size={17} />
          <input
            type="search"
            placeholder="Search workspace..."
            aria-label="Search ICT workspace"
          />
        </label>

        <div className="ict-topbar-dropdown">
          <button
            type="button"
            className="ict-topbar-icon"
            aria-label="Notifications"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={19} />
          </button>

          {showNotifications && (
            <div className="ict-dropdown-panel">
              <strong>Notifications</strong>
              <p>No new security notifications.</p>
              <span>Demonstration environment</span>
            </div>
          )}
        </div>

        <div className="ict-profile-dropdown">
          <button
            type="button"
            className="ict-profile-button"
            onClick={() => setShowProfile(!showProfile)}
            aria-expanded={showProfile}
          >
            <div className="ict-profile-avatar">
              <ShieldCheck size={19} />
            </div>

            <div className="ict-profile-details">
              <strong>ICT Administrator</strong>
              <span>Technology Operations</span>
            </div>

            <ChevronDown size={16} />
          </button>

          {showProfile && (
            <div className="ict-dropdown-panel ict-profile-menu">
              <strong>ICT Administrator</strong>

              <button type="button" onClick={handleLogout}>
                <LogOut size={16} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
