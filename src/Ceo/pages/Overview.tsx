import {
  UsersRound,
  GraduationCap,
  Wallet,
  BookOpen,
  ArrowUpRight,
  CalendarDays,
  ClipboardList,
  Target,
} from "lucide-react";

import StatCard from "../components/StatCard";
import PageHeader from "../components/PageHeader";

export default function Overview() {
  return (
    <div className="ceo-page">
      <PageHeader
        eyebrow="EXECUTIVE DASHBOARD"
        title="Institutional Overview"
        description="Welcome to your executive workspace. Review the institution's progress and important activities."
      />

      <section className="ceo-welcome-panel">
        <div>
          <span className="ceo-welcome-label">GRACIA EDUCATION HUB</span>
          <h2>Leadership starts with a clear view.</h2>
          <p>
            Monitor institutional performance, review important decisions and
            keep track of Gracia's strategic priorities.
          </p>
        </div>

        <div className="ceo-welcome-icon">
          <Target size={48} strokeWidth={1.3} />
        </div>
      </section>

      <section className="ceo-section">
        <div className="ceo-section-heading">
          <div>
            <h2>Institutional Snapshot</h2>
            <p>A summary of the institution's key performance areas.</p>
          </div>
          <span className="ceo-data-status">Awaiting live data</span>
        </div>

        <div className="ceo-stats-grid">
          <StatCard
            title="Total Students"
            value="—"
            description="Student enrolment summary"
            icon={UsersRound}
            accent="green"
          />

          <StatCard
            title="Staff Members"
            value="—"
            description="Institutional workforce summary"
            icon={GraduationCap}
            accent="orange"
          />

          <StatCard
            title="Financial Performance"
            value="—"
            description="Financial reporting summary"
            icon={Wallet}
            accent="blue"
          />

          <StatCard
            title="Active Programmes"
            value="—"
            description="Programmes across learning levels"
            icon={BookOpen}
            accent="purple"
          />
        </div>
      </section>

      <section className="ceo-dashboard-grid">
        <div className="ceo-panel">
          <div className="ceo-panel-heading">
            <div>
              <h2>Institutional Priorities</h2>
              <p>Areas requiring executive attention.</p>
            </div>
            <Target size={20} />
          </div>

          <div className="ceo-empty-state">
            <div className="ceo-empty-icon">
              <ClipboardList size={25} />
            </div>
            <strong>No priorities have been added yet</strong>
            <p>
              Approved institutional priorities will appear here when they
              are configured.
            </p>
          </div>
        </div>

        <div className="ceo-panel">
          <div className="ceo-panel-heading">
            <div>
              <h2>Executive Activity</h2>
              <p>Important institutional updates.</p>
            </div>
            <CalendarDays size={20} />
          </div>

          <div className="ceo-empty-state">
            <div className="ceo-empty-icon">
              <ArrowUpRight size={25} />
            </div>
            <strong>No recent activities</strong>
            <p>
              Relevant executive updates and decisions will appear here.
            </p>
          </div>
        </div>
      </section>

      <div className="ceo-footer-note">
        <span>
          <span className="ceo-footer-dot" />
          Executive workspace
        </span>
        <span>Institutional information will appear when connected to the system.</span>
      </div>
    </div>
  );
}