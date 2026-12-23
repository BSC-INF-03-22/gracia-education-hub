
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  UsersRound,
  ShieldCheck,
  ClipboardList,
  LockKeyhole,
  Server,
  UserCheck,
  Settings,
  ChevronLeft,
} from "lucide-react";

import graciaLogo from "../../assets/images/gracia.png";

import "../styles/IctLayout.scss";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      {
        label: "Overview",
        path: "/ict-portal",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "IDENTITY & ACCESS",
    items: [
      {
        label: "Account Management",
        path: "/ict-portal/accounts",
        icon: UsersRound,
      },
      {
        label: "Roles & Permissions",
        path: "/ict-portal/roles",
        icon: ShieldCheck,
      },
      {
        label: "Access Requests",
        path: "/ict-portal/access-requests",
        icon: UserCheck,
      },
    ],
  },
  {
    title: "SECURITY & COMPLIANCE",
    items: [
      {
        label: "Security Centre",
        path: "/ict-portal/security",
        icon: ShieldCheck,
      },
      {
        label: "Audit Logs",
        path: "/ict-portal/audit-logs",
        icon: ClipboardList,
      },
      {
        label: "Authentication",
        path: "/ict-portal/authentication",
        icon: LockKeyhole,
      },
    ],
  },
  {
    title: "TECHNOLOGY",
    items: [
      {
        label: "Systems & Infrastructure",
        path: "/ict-portal/systems",
        icon: Server,
      },
    ],
  },
];

export default function IctSidebar() {
  return (
    <aside className="ict-sidebar">
      <div className="ict-brand">
        <img
          src={graciaLogo}
          alt="Gracia Education Hub"
          className="ict-brand-logo"
        />

        <button
          className="ict-sidebar-collapse"
          type="button"
          aria-label="Sidebar"
        >
          <ChevronLeft size={17} />
        </button>
      </div>

      <div className="ict-sidebar-divider" />

      <div className="ict-navigation">
        {navigation.map((group) => (
          <div className="ict-nav-group" key={group.title}>
            <span className="ict-nav-heading">{group.title}</span>

            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/ict-portal"}
                  className={({ isActive }) =>
                    `ict-nav-link ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={19} strokeWidth={1.8} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        ))}
      </div>

      <div className="ict-sidebar-bottom">
        <NavLink to="/ict-portal/settings" className="ict-nav-link">
          <Settings size={19} strokeWidth={1.8} />
          <span>ICT Settings</span>
        </NavLink>

        <div className="ict-sidebar-role">
          <div className="ict-role-indicator" />
          <div>
            <strong>ICT Workspace</strong>
            <span>Technology & Security</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
