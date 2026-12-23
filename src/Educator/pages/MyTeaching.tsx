
import { useMemo, useState } from "react";
import {
  BookOpen,
  Users,
  GraduationCap,
  Search,
  CalendarDays,
  Clock,
  FileText,
  ArrowUpRight,
  Filter,
} from "lucide-react";
import "../styles/myTeaching.scss";

type TeachingItem = {
  id: number;
  name: string;
  category: "Primary" | "Secondary" | "Tertiary" | "Practical Skills";
  learners: number;
  schedule: string;
  status: "Active" | "Pending";
  code: string;
};

const teachingItems: TeachingItem[] = [
  {
    id: 1,
    name: "Computer Studies",
    category: "Secondary",
    learners: 45,
    schedule: "Monday · 09:00 AM",
    status: "Active",
    code: "SEC-COM-01",
  },
  {
    id: 2,
    name: "Mathematics",
    category: "Secondary",
    learners: 52,
    schedule: "Tuesday · 10:30 AM",
    status: "Active",
    code: "SEC-MAT-02",
  },
  {
    id: 3,
    name: "Basic Computer Skills",
    category: "Practical Skills",
    learners: 28,
    schedule: "Wednesday · 02:00 PM",
    status: "Pending",
    code: "PS-BCS-01",
  },
  {
    id: 4,
    name: "Information Systems",
    category: "Tertiary",
    learners: 36,
    schedule: "Thursday · 08:30 AM",
    status: "Active",
    code: "TER-IS-01",
  },
  {
    id: 5,
    name: "English Language",
    category: "Primary",
    learners: 40,
    schedule: "Friday · 09:00 AM",
    status: "Active",
    code: "PRI-ENG-01",
  },
];

const filters = [
  "All",
  "Primary",
  "Secondary",
  "Tertiary",
  "Practical Skills",
];

export default function MyTeaching() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    return teachingItems.filter((item) => {
      const matchesCategory =
        activeFilter === "All" || item.category === activeFilter;

      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.code.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, search]);

  const totalLearners = teachingItems.reduce(
    (total, item) => total + item.learners,
    0
  );

  const activeItems = teachingItems.filter(
    (item) => item.status === "Active"
  ).length;

  return (
    <section className="educator-page my-teaching-page">
      <div className="educator-page-header">
        <div>
          <span className="educator-page-eyebrow">
            TEACHING & LEARNING
          </span>
          <h1>My Teaching</h1>
          <p>
            View your assigned subjects and courses, monitor learner
            enrolment and organise your teaching responsibilities.
          </p>
        </div>
      </div>

      <div className="teaching-welcome">
        <div className="teaching-welcome-icon">
          <GraduationCap size={30} />
        </div>
        <div>
          <span>YOUR TEACHING WORKSPACE</span>
          <h2>Manage your teaching responsibilities</h2>
          <p>
            Your assigned academic areas and teaching activities will
            appear here.
          </p>
        </div>
      </div>

      <div className="teaching-stat-grid">
        <div className="teaching-stat-card">
          <div className="teaching-stat-icon green">
            <BookOpen size={21} />
          </div>
          <div>
            <span>Assigned Subjects / Courses</span>
            <strong>{teachingItems.length}</strong>
            <small>Across all categories</small>
          </div>
        </div>

        <div className="teaching-stat-card">
          <div className="teaching-stat-icon orange">
            <Users size={21} />
          </div>
          <div>
            <span>Total Learners</span>
            <strong>{totalLearners}</strong>
            <small>Demo enrolment figures</small>
          </div>
        </div>

        <div className="teaching-stat-card">
          <div className="teaching-stat-icon green">
            <CalendarDays size={21} />
          </div>
          <div>
            <span>Active Assignments</span>
            <strong>{activeItems}</strong>
            <small>Currently active teaching areas</small>
          </div>
        </div>
      </div>

      <div className="teaching-section-heading">
        <div>
          <span className="educator-page-eyebrow">ACADEMIC RESPONSIBILITIES</span>
          <h2>Assigned Subjects & Courses</h2>
          <p>Review your teaching areas and their current status.</p>
        </div>
      </div>

      <div className="teaching-toolbar">
        <div className="teaching-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search subjects, courses or codes..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="teaching-filter-label">
          <Filter size={17} />
          <span>Filter:</span>
        </div>

        <div className="teaching-filter-list">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="teaching-list">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <article className="teaching-item" key={item.id}>
              <div className="teaching-item-icon">
                <BookOpen size={23} />
              </div>

              <div className="teaching-item-main">
                <div className="teaching-item-title">
                  <h3>{item.name}</h3>
                  <span className={`teaching-status ${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>
                </div>

                <span className="teaching-item-code">{item.code}</span>

                <div className="teaching-item-meta">
                  <span>
                    <GraduationCap size={15} />
                    {item.category}
                  </span>
                  <span>
                    <Users size={15} />
                    {item.learners} learners
                  </span>
                  <span>
                    <Clock size={15} />
                    {item.schedule}
                  </span>
                </div>
              </div>

              <div className="teaching-item-action">
                <button
                  type="button"
                  title={`View ${item.name}`}
                  onClick={() =>
                    window.alert(
                      `${item.name} details will be available when the academic backend is connected.`
                    )
                  }
                >
                  View Details
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </article>
          ))
        ) : (
          <div className="teaching-empty-state">
            <FileText size={30} />
            <h3>No teaching areas found</h3>
            <p>Try another search term or select a different category.</p>
          </div>
        )}
      </div>

      <div className="teaching-information">
        <div>
          <strong>About your teaching assignments</strong>
          <p>
            Your official subjects or courses will be assigned by the
            Gracia Education Hub administration. Contact the ICT or
            academic administration team if an assignment is missing.
          </p>
        </div>
      </div>

      <p className="teaching-demo-note">
        Demonstration data only. Live assignments and learner figures
        will be supplied by the backend.
      </p>
    </section>
  );
}
