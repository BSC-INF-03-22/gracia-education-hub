
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  GraduationCap,
  Building2,
  Wallet,
  UsersRound,
  ClipboardCheck,
  ChartNoAxesCombined,
  Settings,
  ChevronLeft,
} from "lucide-react";

import graciaLogo from "../../assets/images/gracia.png";

import "./../styles/CeoLayout.scss";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      { label: "Overview", path: "/ceo-portal", icon: LayoutDashboard },
      {
        label: "Academic Performance",
        path: "/ceo-portal/academics",
        icon: GraduationCap,
      },
      {
        label: "Departments",
        path: "/ceo-portal/departments",
        icon: Building2,
      },
      { label: "Finance", path: "/ceo-portal/finance", icon: Wallet },
      { label: "People", path: "/ceo-portal/people", icon: UsersRound },
      {
        label: "Approvals",
        path: "/ceo-portal/approvals",
        icon: ClipboardCheck,
      },
      {
        label: "Reports & Strategy",
        path: "/ceo-portal/reports",
        icon: ChartNoAxesCombined,
      },
    ],
  },
];

export default function CeoSidebar() {
  return (
    <aside className="ceo-sidebar">
      <div className="ceo-brand">
        <img
          src={graciaLogo}
          alt="Gracia Education Hub"
          className="ceo-brand-logo"
        />

        <button
          className="ceo-sidebar-collapse"
          type="button"
          aria-label="Sidebar"
        >
          <ChevronLeft size={17} />
        </button>
      </div>

      <div className="ceo-sidebar-divider" />

      <div className="ceo-navigation">
        {navigation.map((group) => (
          <div className="ceo-nav-group" key={group.title}>
            <span className="ceo-nav-heading">{group.title}</span>

            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/ceo-portal"}
                  className={({ isActive }) =>
                    `ceo-nav-link ${isActive ? "active" : ""}`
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

      <div className="ceo-sidebar-bottom">
        <NavLink to="/ceo-portal/settings" className="ceo-nav-link">
          <Settings size={19} strokeWidth={1.8} />
          <span>Settings</span>
        </NavLink>

        <div className="ceo-sidebar-role">
          <div className="ceo-role-indicator" />
          <div>
            <strong>Executive Portal</strong>
            <span>Leadership workspace</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
