
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  BookOpen,
  FolderOpen,
  GraduationCap,
  UserRound,
  ClipboardCheck,
  CalendarDays,
} from "lucide-react";

import graciaLogo from "../../assets/images/gracia.png";

import "../styles/educatorSidebar.scss";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      {
        label: "Overview",
        path: "/educator-portal",
        icon: LayoutDashboard,
        end: true,
      },
    ],
  },
  {
    title: "TEACHING & LEARNING",
    items: [
      {
        label: "My Teaching",
        path: "/educator-portal/teaching",
        icon: BookOpen,
      },
      {
        label: "Learning Materials",
        path: "/educator-portal/materials",
        icon: FolderOpen,
      },
      {
        label: "Grade Management",
        path: "/educator-portal/grades",
        icon: ClipboardCheck,
      },
      {
        label: "Teaching Schedules",
        path: "/educator-portal/schedules",
        icon: CalendarDays,
      },
    ],
  },
];

export default function EducatorSidebar() {
  return (
    <aside className="educator-sidebar">
      <div className="educator-brand">
        <img
          src={graciaLogo}
          alt="Gracia Education Hub"
          className="educator-brand-logo"
        />
      </div>

      <div className="educator-sidebar-divider" />

      <div className="educator-workspace-label">
        <GraduationCap size={16} />
        <span>EDUCATOR WORKSPACE</span>
      </div>

      <nav className="educator-navigation">
        {navigation.map((group) => (
          <div className="educator-nav-group" key={group.title}>
            <span className="educator-nav-heading">
              {group.title}
            </span>

            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={"end" in item ? item.end : false}
                  className={({ isActive }) =>
                    `educator-nav-link ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={19} strokeWidth={1.8} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="educator-sidebar-bottom">
        <NavLink
          to="/educator-portal/profile"
          className={({ isActive }) =>
            `educator-nav-link ${isActive ? "active" : ""}`
          }
        >
          <UserRound size={19} strokeWidth={1.8} />
          <span>My Profile</span>
        </NavLink>

        <div className="educator-sidebar-role">
          <div className="educator-role-indicator" />

          <div>
            <strong>Educator Workspace</strong>
            <span>Teaching & Learning</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
