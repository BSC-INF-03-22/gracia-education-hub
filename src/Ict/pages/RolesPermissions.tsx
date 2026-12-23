
import { useState } from "react";
import type { ReactNode } from "react";
import {
  ShieldCheck,
  Users,
  GraduationCap,
  BookOpen,
  BriefcaseBusiness,
  Megaphone,
  ClipboardList,
  Wallet,
  Check,
  X,
  Lock,
} from "lucide-react";

import IctPageHeader from "../components/IctPageHeader";
import "../styles/IctPages.scss";
import "../styles/IctRoles.scss";

type Role = {
  name: string;
  description: string;
  icon: ReactNode;
  permissions: string[];
};

const permissionGroups = [
  {
    title: "Website & Communication",
    permissions: [
      "View website content and news",
      "Manage website content and news",
      "Send announcements",
      "Send staff and learner notifications",
      "Send system notifications",
    ],
  },
  {
    title: "Academic Management",
    permissions: [
      "View courses and subjects",
      "Manage courses and subjects",
      "Assign courses to tutors and teachers",
      "Manage own subjects",
      "Manage own courses",
      "View enrolments",
      "Access personal learning through Moodle",
    ],
  },
  {
    title: "Finance & Subscriptions",
    permissions: [
      "View subscription plans and pricing",
      "Manage subscription plans and pricing",
      "View payments and invoices",
      "Manage payments and invoices",
      "Process refunds",
      "Approve refunds",
    ],
  },
  {
    title: "Identity & Access",
    permissions: [
      "View student and staff accounts",
      "Manage student and staff accounts",
      "Approve role and access changes",
      "Manage roles and permissions",
    ],
  },
  {
    title: "Security & Technology",
    permissions: [
      "View audit logs",
      "Monitor system health",
      "Manage system updates",
      "Manage backups and integrations",
    ],
  },
  {
    title: "Reports & Oversight",
    permissions: [
      "View all institutional reports",
      "View marketing reports",
      "View programme reports",
      "View financial reports",
      "View system reports",
      "View own teaching reports",
    ],
  },
];



const initialRoles: Role[] = [
  {
    name: "Chief Executive Officer",
    description:
      "Provides institutional leadership, oversight and strategic approvals.",
    icon: <BriefcaseBusiness size={20} />,
    permissions: [
      "View website content and news",
      "View courses and subjects",
      "View enrolments",
      "View subscription plans and pricing",
      "View payments and invoices",
      "View student and staff accounts",
      "Approve role and access changes",
      "View audit logs",
      "Monitor system health",
      "View all institutional reports",
    ],
  },
  {
    name: "Marketing & Communication Officer",
    description:
      "Manages institutional communication, website content and announcements.",
    icon: <Megaphone size={20} />,
    permissions: [
      "View courses and subjects",
      "Manage website content and news",
      "Send announcements",
      "View marketing reports",
    ],
  },
  {
    name: "Programme & Operations Manager",
    description:
      "Coordinates academic programmes, courses and educator assignments.",
    icon: <ClipboardList size={20} />,
    permissions: [
      "View website content and news",
      "Manage courses and subjects",
      "Assign courses to tutors and teachers",
      "Send staff and learner notifications",
      "View subscription plans and pricing",
      "View enrolments",
      "View programme reports",
    ],
  },
  {
    name: "Finance & Investments Officer",
    description:
      "Oversees subscriptions, payments, invoices and refunds.",
    icon: <Wallet size={20} />,
    permissions: [
      "Manage subscription plans and pricing",
      "Manage payments and invoices",
      "Process refunds",
      "Send system notifications",
      "View financial reports",
    ],
  },
  {
    name: "ICT & Digital Skills Lead",
    description:
      "Manages user accounts, access control, security and technology.",
    icon: <ShieldCheck size={20} />,
    permissions: [
      "Send system notifications",
      "Manage student and staff accounts",
      "Manage roles and permissions",
      "View audit logs",
      "Monitor system health",
      "Manage system updates",
      "Manage backups and integrations",
      "View system reports",
    ],
  },
  {
    name: "Teacher",
    description:
      "Manages assigned subjects and teaching activities.",
    icon: <BookOpen size={20} />,
    permissions: [
      "View courses and subjects",
      "Manage own subjects",
      "Send staff and learner notifications",
      "View own teaching reports",
    ],
  },
  {
    name: "Tutor",
    description:
      "Manages assigned courses and practical learning activities.",
    icon: <Users size={20} />,
    permissions: [
      "View courses and subjects",
      "Manage own courses",
      "Send staff and learner notifications",
      "View own teaching reports",
    ],
  },
  {
    name: "Student",
    description:
      "Accesses personal learning activities through the Moodle portal.",
    icon: <GraduationCap size={20} />,
    permissions: [
      "Access personal learning through Moodle",
    ],
  },
];

export default function RolesPermissions() {
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [selectedRole, setSelectedRole] = useState(
    "Chief Executive Officer",
  );

  const activeRole =
    roles.find((role) => role.name === selectedRole) ?? roles[0];

  const togglePermission = (permission: string) => {
    setRoles((currentRoles) =>
      currentRoles.map((role) => {
        if (role.name !== selectedRole) return role;

        const assigned = role.permissions.includes(permission);

        return {
          ...role,
          permissions: assigned
            ? role.permissions.filter((item) => item !== permission)
            : [...role.permissions, permission],
        };
      }),
    );
  };

  const resetPermissions = () => {
    const originalRole = initialRoles.find(
      (role) => role.name === selectedRole,
    );

    if (!originalRole) return;

    setRoles((currentRoles) =>
      currentRoles.map((role) =>
        role.name === selectedRole
          ? { ...originalRole }
          : role,
      ),
    );
  };

  return (
    <section className="ict-page ict-roles-page">
      <IctPageHeader
        eyebrow="IDENTITY & ACCESS"
        title="Roles & Permissions"
        description="Manage access according to Gracia Education Hub's organisational responsibilities."
      />

      <div className="ict-demo-notice">
        <Lock size={17} />
        <span>
          Demonstration mode: these permission changes are temporary.
          Backend enforcement will be implemented separately.
        </span>
      </div>

      <div className="ict-role-layout">
        <aside className="ict-role-list-panel">
          <div className="ict-role-panel-heading">
            <h2>Organisational Roles</h2>
            <p>{roles.length} roles configured</p>
          </div>

          <div className="ict-role-list">
            {roles.map((role) => (
              <button
                type="button"
                key={role.name}
                className={`ict-role-option ${
                  selectedRole === role.name ? "active" : ""
                }`}
                onClick={() => setSelectedRole(role.name)}
              >
                <span className="ict-role-option-icon">
                  {role.icon}
                </span>

                <span className="ict-role-option-text">
                  <strong>{role.name}</strong>
                  <small>
                    {role.permissions.length} permissions
                  </small>
                </span>

                {selectedRole === role.name && (
                  <span className="ict-role-selected">
                    <Check size={16} />
                  </span>
                )}
              </button>
            ))}
          </div>
        </aside>

        <div className="ict-permission-panel">
          <div className="ict-permission-heading">
            <div>
              <span className="ict-panel-eyebrow">
                ROLE CONFIGURATION
              </span>

              <h2>{activeRole.name}</h2>
              <p>{activeRole.description}</p>
            </div>

            <div className="ict-permission-count">
              <strong>{activeRole.permissions.length}</strong>
              <span>Assigned permissions</span>
            </div>
          </div>

          <div className="ict-permission-list-heading">
            <div>
              <h3>Permissions & Access Rights</h3>
              <p>
                Review the areas this role can access.
              </p>
            </div>
          </div>

          {permissionGroups.map((group) => (
            <div className="ict-permission-group" key={group.title}>
              <h4>{group.title}</h4>

              <div className="ict-permission-list">
                {group.permissions.map((permission) => {
                  const assigned =
                    activeRole.permissions.includes(permission);

                  return (
                    <label
                      className="ict-permission-row"
                      key={permission}
                    >
                      <span className="ict-permission-info">
                        <span className="ict-permission-check">
                          {assigned ? (
                            <Check size={15} />
                          ) : (
                            <X size={15} />
                          )}
                        </span>

                        <span>{permission}</span>
                      </span>

                      <input
                        type="checkbox"
                        checked={assigned}
                        onChange={() =>
                          togglePermission(permission)
                        }
                      />
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="ict-permission-footer">
            <span>
              Changes are temporary and reset when the page is refreshed.
            </span>

            <button
              type="button"
              className="ict-permission-reset"
              onClick={resetPermissions}
            >
              Reset selected role
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
