
import {
  BookOpen,
  ClipboardList,
  UsersRound,
  FileText,
  ArrowUpRight,
  Upload,
  Plus,
  Megaphone,
  CalendarDays,
} from "lucide-react";

import "../styles/educatorDashboard.scss";

const statistics = [
  {
    label: "My Teaching",
    value: "—",
    description: "Assigned subjects or courses",
    icon: BookOpen,
    color: "green",
  },
  {
    label: "My Learners",
    value: "—",
    description: "Learners under your responsibility",
    icon: UsersRound,
    color: "orange",
  },
  {
    label: "Assignments",
    value: "—",
    description: "Assignments currently available",
    icon: ClipboardList,
    color: "green",
  },
  {
    label: "Learning Materials",
    value: "—",
    description: "Resources you have shared",
    icon: FileText,
    color: "orange",
  },
];

export default function EducatorDashboard() {
  return (
    <div className="educator-dashboard">
      <div className="educator-page-header">
        <div>
          <span className="educator-page-eyebrow">
            EDUCATOR WORKSPACE
          </span>

          <h1>Overview</h1>

          <p>
            Welcome to your teaching workspace. Manage your academic
            activities and learning resources from one place.
          </p>
        </div>

        <div className="educator-dashboard-date">
          <CalendarDays size={17} />
          <span>Academic Workspace</span>
        </div>
      </div>

      <section className="educator-welcome-panel">
        <div>
          <span className="educator-welcome-eyebrow">
            GRACIA EDUCATION HUB
          </span>

          <h2>Welcome to your Educator Workspace</h2>

          <p>
            Everything you need to organise your teaching activities,
            support learners and share educational resources.
          </p>
        </div>

        <div className="educator-welcome-icon">
          <BookOpen size={54} strokeWidth={1.3} />
        </div>
      </section>

      <section className="educator-statistics">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <article className="educator-stat-card" key={item.label}>
              <div className={`educator-stat-icon ${item.color}`}>
                <Icon size={21} strokeWidth={1.8} />
              </div>

              <div className="educator-stat-information">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
                <p>{item.description}</p>
              </div>

              <ArrowUpRight
                className="educator-stat-arrow"
                size={17}
              />
            </article>
          );
        })}
      </section>

      <section className="educator-dashboard-grid">
        <div className="educator-dashboard-main">
          <div className="educator-section-heading">
            <div>
              <h2>Quick Actions</h2>
              <p>Access your frequently used teaching tools.</p>
            </div>
          </div>

          <div className="educator-quick-actions">
            <button type="button" className="educator-action-card">
              <div className="educator-action-icon green">
                <Upload size={21} />
              </div>
              <div>
                <strong>Upload Materials</strong>
                <span>Share notes, slides and resources.</span>
              </div>
              <ArrowUpRight size={17} />
            </button>

            <button type="button" className="educator-action-card">
              <div className="educator-action-icon orange">
                <Plus size={21} />
              </div>
              <div>
                <strong>Create Assignment</strong>
                <span>Prepare activities for your learners.</span>
              </div>
              <ArrowUpRight size={17} />
            </button>

            <button type="button" className="educator-action-card">
              <div className="educator-action-icon green">
                <BookOpen size={21} />
              </div>
              <div>
                <strong>My Teaching</strong>
                <span>View your academic responsibilities.</span>
              </div>
              <ArrowUpRight size={17} />
            </button>

            <button type="button" className="educator-action-card">
              <div className="educator-action-icon orange">
                <Megaphone size={21} />
              </div>
              <div>
                <strong>Announcements</strong>
                <span>View important academic updates.</span>
              </div>
              <ArrowUpRight size={17} />
            </button>
          </div>

          <div className="educator-dashboard-panel">
            <div className="educator-section-heading">
              <div>
                <h2>Recent Activities</h2>
                <p>Your latest teaching and learning activities.</p>
              </div>
            </div>

            <div className="educator-empty-state">
              <div className="educator-empty-icon">
                <FileText size={27} />
              </div>

              <strong>No activities to display yet</strong>

              <p>
                Your teaching activities will appear here as you begin
                using the workspace.
              </p>
            </div>
          </div>
        </div>

        <aside className="educator-dashboard-side">
          <div className="educator-dashboard-panel">
            <div className="educator-section-heading">
              <div>
                <h2>Academic Updates</h2>
                <p>Important information for educators.</p>
              </div>
            </div>

            <div className="educator-empty-state compact">
              <div className="educator-empty-icon">
                <Megaphone size={25} />
              </div>

              <strong>No announcements yet</strong>

              <p>
                New academic announcements will appear here.
              </p>
            </div>
          </div>

          <div className="educator-help-panel">
            <div className="educator-help-icon">
              <UsersRound size={22} />
            </div>

            <h3>Need assistance?</h3>

            <p>
              Contact the Gracia administration team if you need help
              using your educator workspace.
            </p>

            <span>Gracia Educator Support</span>
          </div>
        </aside>
      </section>
    </div>
  );
}
