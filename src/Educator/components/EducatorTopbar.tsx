
import { useState } from "react";

import {
  Bell,
  Search,
  ChevronDown,
  LogOut,
  GraduationCap,
  UserRound,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

import { clearMockSession } from "../../auth/mockAuth";

import "../styles/educatorTopbar.scss";

const pageTitles: Record<string, string> = {
  "educator-portal": "Educator Overview",
  teaching: "My Teaching",
  materials: "Learning Materials",
  grades: "Grade Management",
  schedules: "Teaching Schedules",
  profile: "My Profile",
};

export default function EducatorTopbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const currentPath =
    location.pathname.replace(/\/+$/, "").split("/").pop() ||
    "educator-portal";

  const currentPage =
    pageTitles[currentPath] || "Educator Workspace";

  const handleLogout = () => {
    clearMockSession();
    navigate("/staff-portal", { replace: true });
  };

  return (
    <header className="educator-topbar">
      <div className="educator-topbar-heading">
        <div className="educator-breadcrumb">
          <span>Gracia Education Hub</span>
          <span>/</span>
          <strong>{currentPage}</strong>
        </div>

        <span className="educator-topbar-subtitle">
          Teaching, Learning & Academic Support
        </span>
      </div>

      <div className="educator-topbar-actions">
        <label className="educator-search">
          <Search size={17} />

          <input
            type="search"
            placeholder="Search workspace..."
            aria-label="Search educator workspace"
          />
        </label>

        <div className="educator-topbar-dropdown">
          <button
            type="button"
            className="educator-topbar-icon"
            aria-label="Notifications"
            aria-expanded={showNotifications}
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
          >
            <Bell size={19} />
            <span className="educator-notification-dot" />
          </button>

          {showNotifications && (
            <div className="educator-dropdown-panel">
              <strong>Notifications</strong>
              <p>You have no new notifications.</p>
              <span>Educator workspace</span>
            </div>
          )}
        </div>

        <div className="educator-profile-dropdown">
          <button
            type="button"
            className="educator-profile-button"
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            aria-expanded={showProfile}
          >
            <div className="educator-profile-avatar">
              <GraduationCap size={19} />
            </div>

            <div className="educator-profile-details">
              <strong>Educator Account</strong>
              <span>Teaching & Learning</span>
            </div>

            <ChevronDown size={16} />
          </button>

          {showProfile && (
            <div className="educator-dropdown-panel educator-profile-menu">
              <strong>Educator Account</strong>

              <button
                type="button"
                onClick={() => navigate("/educator-portal/profile")}
              >
                <UserRound size={16} />
                My Profile
              </button>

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
