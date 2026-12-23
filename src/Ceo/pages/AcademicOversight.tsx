
import {
  BookOpen,
  GraduationCap,
  Users,
  TrendingUp,
  ClipboardCheck,
  Target,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
} from "lucide-react";

import "../styles/AcademicOversight.scss";

const educationLevels = [
  {
    name: "Primary Education",
    description: "Primary-level learning and student progress",
    icon: BookOpen,
  },
  {
    name: "Secondary Education",
    description: "Secondary-level academic development",
    icon: GraduationCap,
  },
  {
    name: "Tertiary Education",
    description: "Tertiary programmes and academic progress",
    icon: Users,
  },
  {
    name: "Practical Skills",
    description: "Skills training and practical development",
    icon: Target,
  },
];

const academicIndicators = [
  "Student enrolment",
  "Student attendance",
  "Academic progression",
  "Assessment performance",
  "Course completion",
];

export default function AcademicOversight() {
  return (
    <div className="academic-page">
      <div className="academic-heading">
        <div>
          <span className="academic-eyebrow">
            INSTITUTIONAL OVERSIGHT
          </span>

          <h1>Academic Performance</h1>

          <p>
            Monitor academic progress, learning outcomes and performance
            across Gracia Education Hub.
          </p>
        </div>

        <button className="academic-period-button">
          <CalendarDays size={17} />
          Reporting period
          <ChevronDown size={16} />
        </button>
      </div>

      <section className="academic-welcome">
        <div className="academic-welcome-content">
          <span>ACADEMIC EXCELLENCE</span>

          <h2>Understanding progress. Improving outcomes.</h2>

          <p>
            Review academic performance across all education levels
            and identify areas requiring strategic attention.
          </p>
        </div>

        <div className="academic-welcome-icon">
          <GraduationCap size={65} strokeWidth={1.3} />
        </div>
      </section>

      <section className="academic-stat-grid">
        <div className="academic-stat-card">
          <div className="academic-stat-icon green">
            <Users size={21} />
          </div>
          <span>Total Enrolment</span>
          <h3>—</h3>
          <small>Awaiting academic records</small>
        </div>

        <div className="academic-stat-card">
          <div className="academic-stat-icon orange">
            <ClipboardCheck size={21} />
          </div>
          <span>Attendance Rate</span>
          <h3>—</h3>
          <small>Awaiting attendance records</small>
        </div>

        <div className="academic-stat-card">
          <div className="academic-stat-icon blue">
            <TrendingUp size={21} />
          </div>
          <span>Academic Progress</span>
          <h3>—</h3>
          <small>Awaiting assessment records</small>
        </div>

        <div className="academic-stat-card">
          <div className="academic-stat-icon purple">
            <GraduationCap size={21} />
          </div>
          <span>Completion Rate</span>
          <h3>—</h3>
          <small>Awaiting completion records</small>
        </div>
      </section>

      <section className="academic-section">
        <div className="academic-section-heading">
          <div>
            <h2>Performance by education level</h2>
            <p>
              An institutional overview of Gracia's four learning categories.
            </p>
          </div>

          <span className="academic-data-label">DATA PENDING</span>
        </div>

        <div className="academic-level-grid">
          {educationLevels.map((level) => {
            const Icon = level.icon;

            return (
              <article className="academic-level-card" key={level.name}>
                <div className="academic-level-icon">
                  <Icon size={23} />
                </div>

                <h3>{level.name}</h3>

                <p>{level.description}</p>

                <div className="academic-level-footer">
                  <span>Performance data</span>
                  <strong>Not yet available</strong>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="academic-bottom-grid">
        <section className="academic-panel">
          <div className="academic-section-heading">
            <div>
              <h2>Academic indicators</h2>
              <p>Key areas of institutional academic monitoring.</p>
            </div>
          </div>

          <div className="academic-indicator-list">
            {academicIndicators.map((indicator) => (
              <div className="academic-indicator" key={indicator}>
                <div>
                  <span className="academic-indicator-dot" />
                  <span>{indicator}</span>
                </div>

                <span className="academic-pending">Pending data</span>
              </div>
            ))}
          </div>
        </section>

        <section className="academic-panel academic-priority-panel">
          <div className="academic-section-heading">
            <div>
              <h2>Executive attention</h2>
              <p>Areas that may require strategic review.</p>
            </div>

            <Target size={21} />
          </div>

          <div className="academic-empty-state">
            <div className="academic-empty-icon">
              <ArrowUpRight size={25} />
            </div>

            <h3>No reports available yet</h3>

            <p>
              Academic concerns, performance trends and improvement
              recommendations will appear here when institutional
              reporting is connected.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
