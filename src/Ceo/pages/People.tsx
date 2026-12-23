
import {
  Users,
  UserRoundCheck,
  BriefcaseBusiness,
  GraduationCap,
  Building2,
  ArrowUpRight,
  Target,
  UsersRound,
  ClipboardList,
} from "lucide-react";

import "../styles/People.scss";

const workforceAreas = [
  {
    name: "Academic Staff",
    description: "Teachers, tutors and academic personnel.",
    icon: GraduationCap,
  },
  {
    name: "Administration",
    description: "Personnel supporting institutional administration.",
    icon: BriefcaseBusiness,
  },
  {
    name: "Management",
    description: "Institutional leadership and departmental management.",
    icon: Building2,
  },
];

const workforcePriorities = [
  "Staff capacity and institutional needs",
  "Workforce development",
  "Leadership and succession planning",
  "Staff performance and accountability",
  "Professional development",
];

export default function People() {
  return (
    <div className="ceo-people-page">
      <header className="people-heading">
        <div>
          <span className="people-eyebrow">EXECUTIVE WORKFORCE OVERSIGHT</span>
          <h1>People & Workforce</h1>
          <p>
            Review institutional staffing, workforce capacity,
            professional development and organisational leadership.
          </p>
        </div>

        <div className="people-heading-icon">
          <UsersRound size={25} />
        </div>
      </header>

      <section className="people-banner">
        <div className="people-banner-content">
          <span>OUR PEOPLE. OUR INSTITUTION.</span>
          <h2>Building a capable team for meaningful impact.</h2>
          <p>
            Gain an executive perspective on workforce capacity,
            institutional leadership and the development of people
            across Gracia Education Hub.
          </p>
        </div>

        <div className="people-banner-icon">
          <Users size={70} strokeWidth={1.2} />
        </div>
      </section>

      <section className="people-stat-grid">
        <article className="people-stat-card">
          <div className="people-stat-icon green">
            <Users size={21} />
          </div>
          <span>Total Workforce</span>
          <h3>—</h3>
          <small>Awaiting staff records</small>
        </article>

        <article className="people-stat-card">
          <div className="people-stat-icon orange">
            <UserRoundCheck size={21} />
          </div>
          <span>Active Staff</span>
          <h3>—</h3>
          <small>Awaiting workforce records</small>
        </article>

        <article className="people-stat-card">
          <div className="people-stat-icon blue">
            <GraduationCap size={21} />
          </div>
          <span>Academic Personnel</span>
          <h3>—</h3>
          <small>Awaiting academic staff records</small>
        </article>

        <article className="people-stat-card">
          <div className="people-stat-icon purple">
            <BriefcaseBusiness size={21} />
          </div>
          <span>Management Personnel</span>
          <h3>—</h3>
          <small>Awaiting management records</small>
        </article>
      </section>

      <section className="people-section">
        <div className="people-section-heading">
          <div>
            <h2>Workforce composition</h2>
            <p>
              Institutional staffing categories and their contributions.
            </p>
          </div>

          <span className="people-status-label">DATA PENDING</span>
        </div>

        <div className="people-workforce-grid">
          {workforceAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article className="people-workforce-card" key={area.name}>
                <div className="people-workforce-icon">
                  <Icon size={23} />
                </div>

                <h3>{area.name}</h3>
                <p>{area.description}</p>

                <div className="people-workforce-footer">
                  <span>Workforce count</span>
                  <strong>—</strong>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="people-lower-grid">
        <section className="people-panel">
          <div className="people-section-heading">
            <div>
              <h2>Strategic workforce priorities</h2>
              <p>
                Key areas for executive workforce review.
              </p>
            </div>
            <Target size={21} />
          </div>

          <div className="people-priority-list">
            {workforcePriorities.map((priority, index) => (
              <div className="people-priority-item" key={priority}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{priority}</p>
                <ArrowUpRight size={16} />
              </div>
            ))}
          </div>
        </section>

        <section className="people-panel">
          <div className="people-section-heading">
            <div>
              <h2>Workforce reports</h2>
              <p>
                Institutional workforce summaries and reviews.
              </p>
            </div>
            <ClipboardList size={21} />
          </div>

          <div className="people-empty-state">
            <div className="people-empty-icon">
              <UsersRound size={25} />
            </div>

            <h3>No workforce reports available</h3>

            <p>
              Verified staffing summaries, workforce development
              reports and institutional capacity reviews will
              appear here when connected.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
