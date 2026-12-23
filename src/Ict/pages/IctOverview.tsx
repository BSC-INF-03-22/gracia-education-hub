
import {
  Users,
  UserCheck,
  UserX,
  ShieldAlert,
  ArrowRight,
  LockKeyhole,
  FileClock,
  MonitorCheck,
} from "lucide-react";

import { Link } from "react-router-dom";

import IctPageHeader from "../components/IctPageHeader";
import IctStatCard from "../components/IctStatCard";
import "../styles/IctOverview.scss";

export default function IctOverview() {
  return (
    <div className="ict-overview">
      <IctPageHeader
        eyebrow="TECHNOLOGY & SECURITY OPERATIONS"
        title="ICT Overview"
        description="Manage user accounts, control system access and oversee the security of Gracia's digital environment."
      />

      {/* Account statistics */}
      <section className="ict-stat-grid">
        <IctStatCard
          label="Total Accounts"
          value="—"
          description="Account records"
          icon={<Users size={20} />}
          tone="green"
        />

        <IctStatCard
          label="Active Accounts"
          value="—"
          description="Active user accounts"
          icon={<UserCheck size={20} />}
          tone="green"
        />

        <IctStatCard
          label="Suspended Accounts"
          value="—"
          description="Restricted accounts"
          icon={<UserX size={20} />}
          tone="orange"
        />

        <IctStatCard
          label="Security Alerts"
          value="—"
          description="Recorded security alerts"
          icon={<ShieldAlert size={20} />}
          tone="red"
        />
      </section>

      {/* Administrative shortcuts */}
      <section className="ict-quick-actions">
        <div className="ict-quick-heading">
          <div>
            <span className="ict-panel-eyebrow">
              ICT OPERATIONS
            </span>

            <h2>Administrative Tools</h2>

            <p>
              Access the main tools for managing Gracia's
              technology environment.
            </p>
          </div>
        </div>

        <div className="ict-quick-grid">
          <Link
            to="/ict-portal/accounts"
            className="ict-quick-card"
          >
            <div className="ict-quick-icon green">
              <Users size={21} />
            </div>

            <strong>Manage Accounts</strong>

            <span>
              Create, review and manage user accounts.
            </span>

            <ArrowRight size={16} />
          </Link>

          <Link
            to="/ict-portal/roles"
            className="ict-quick-card"
          >
            <div className="ict-quick-icon orange">
              <LockKeyhole size={21} />
            </div>

            <strong>Manage Permissions</strong>

            <span>
              Assign roles and manage access privileges.
            </span>

            <ArrowRight size={16} />
          </Link>

          <Link
            to="/ict-portal/audit-logs"
            className="ict-quick-card"
          >
            <div className="ict-quick-icon green">
              <FileClock size={21} />
            </div>

            <strong>Review Audit Logs</strong>

            <span>
              Review recorded administrative activities.
            </span>

            <ArrowRight size={16} />
          </Link>

          <Link
            to="/ict-portal/systems"
            className="ict-quick-card"
          >
            <div className="ict-quick-icon orange">
              <MonitorCheck size={21} />
            </div>

            <strong>System Monitoring</strong>

            <span>
              Manage and monitor system infrastructure.
            </span>

            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
