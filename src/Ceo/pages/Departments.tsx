
import {
  BookOpen,
  BriefcaseBusiness,
  Wallet,
  Megaphone,
  ClipboardList,
  Users,
  ArrowUpRight,
  Building2,
  Target,
} from "lucide-react";

import "../styles/Departments.scss";

const departments = [
  {
    name: "Academic Department",
    description:
      "Provides institutional oversight of teaching, learning quality and academic standards.",
    responsibility: "Academic quality and learning outcomes",
    icon: BookOpen,
    tag: "Academic",
  },
  {
    name: "Administration",
    description:
      "Coordinates institutional administration, governance and organisational processes.",
    responsibility: "Institutional administration",
    icon: BriefcaseBusiness,
    tag: "Operations",
  },
  {
    name: "Finance & Investments",
    description:
      "Oversees financial planning, resource allocation and investment performance.",
    responsibility: "Financial sustainability",
    icon: Wallet,
    tag: "Finance",
  },
  {
    name: "Marketing & Communication",
    description:
      "Supports institutional visibility, public engagement and communication.",
    responsibility: "Brand visibility and engagement",
    icon: Megaphone,
    tag: "Communication",
  },
  {
    name: "Programmes & Operations",
    description:
      "Coordinates programme delivery, institutional activities and service development.",
    responsibility: "Programme delivery",
    icon: ClipboardList,
    tag: "Programmes",
  },
];

const strategicAreas = [
  "Institutional performance",
  "Departmental accountability",
  "Resource utilisation",
  "Programme development",
  "Strategic alignment",
];

export default function Departments() {
  return (
    <div className="departments-page">
      <header className="departments-heading">
        <div>
          <span className="departments-eyebrow">
            EXECUTIVE MANAGEMENT
          </span>
          <h1>Departments</h1>
          <p>
            Understand the institutional structure, departmental
            responsibilities and strategic performance of Gracia Education Hub.
          </p>
        </div>

        <div className="departments-heading-icon">
          <Building2 size={25} />
        </div>
      </header>

      <section className="departments-banner">
        <div className="departments-banner-content">
          <span>INSTITUTIONAL STRUCTURE</span>
          <h2>One institution. Shared responsibility. Collective impact.</h2>
          <p>
            Review how the institution's key functions contribute to its
            mission, strategic direction and organisational objectives.
          </p>
        </div>

        <div className="departments-banner-mark">
          <Building2 size={70} strokeWidth={1.2} />
        </div>
      </section>

      <section className="departments-summary">
        <div className="departments-summary-card">
          <span>Departments listed</span>
          <strong>{departments.length}</strong>
          <small>Institutional structure overview</small>
        </div>

        <div className="departments-summary-card">
          <span>Performance reports</span>
          <strong>—</strong>
          <small>Awaiting departmental submissions</small>
        </div>

        <div className="departments-summary-card">
          <span>Strategic reviews</span>
          <strong>—</strong>
          <small>Awaiting executive review records</small>
        </div>
      </section>

      <section className="departments-section">
        <div className="departments-section-heading">
          <div>
            <h2>Institutional departments</h2>
            <p>
              Key organisational functions and their institutional contributions.
            </p>
          </div>

          <span className="departments-status">STRUCTURE OVERVIEW</span>
        </div>

        <div className="departments-grid">
          {departments.map((department) => {
            const Icon = department.icon;

            return (
              <article
                className="department-card"
                key={department.name}
              >
                <div className="department-card-top">
                  <div className="department-icon">
                    <Icon size={23} />
                  </div>

                  <span className="department-tag">
                    {department.tag}
                  </span>
                </div>

                <h3>{department.name}</h3>

                <p>{department.description}</p>

                <div className="department-responsibility">
                  <span>Primary responsibility</span>
                  <strong>{department.responsibility}</strong>
                </div>

                <div className="department-card-footer">
                  <span>Executive reporting</span>
                  <span className="department-pending">
                    <i />
                    Pending data
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="departments-lower-grid">
        <section className="departments-panel">
          <div className="departments-section-heading">
            <div>
              <h2>Strategic oversight areas</h2>
              <p>
                Institutional matters requiring executive attention.
              </p>
            </div>
            <Target size={22} />
          </div>

          <div className="strategic-area-list">
            {strategicAreas.map((area, index) => (
              <div className="strategic-area" key={area}>
                <div className="strategic-area-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <span>{area}</span>

                <ArrowUpRight size={16} />
              </div>
            ))}
          </div>
        </section>

        <section className="departments-panel departments-report-panel">
          <div className="departments-section-heading">
            <div>
              <h2>Departmental reporting</h2>
              <p>
                A central executive view of departmental submissions.
              </p>
            </div>
            <Users size={21} />
          </div>

          <div className="departments-report-empty">
            <div className="departments-report-icon">
              <ClipboardList size={25} />
            </div>

            <h3>Reporting data not connected</h3>

            <p>
              Departmental performance summaries and submitted reports
              will appear here when the reporting system is available.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
