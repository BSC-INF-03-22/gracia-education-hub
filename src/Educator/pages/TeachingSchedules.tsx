
import { useMemo, useState } from "react";

import {
  CalendarDays,
  Clock3,
  MapPin,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  BookOpen,
  Users,
} from "lucide-react";

import "../styles/teachingSchedules.scss";

type TeachingDay =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday";

type TeachingCategory = "Primary" | "Secondary" | "Tertiary" | "Practical Skills";

interface TeachingSession {
  id: number;
  subject: string;
  category: TeachingCategory;
  group: string;
  day: TeachingDay;
  startTime: string;
  endTime: string;
  room: string;
}

const days: TeachingDay[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const initialSessions: TeachingSession[] = [
  {
    id: 1,
    subject: "Mathematics",
    category: "Primary",
    group: "Standard 7",
    day: "Monday",
    startTime: "08:00",
    endTime: "09:30",
    room: "Classroom A",
  },
  {
    id: 2,
    subject: "English Language",
    category: "Secondary",
    group: "Form 2",
    day: "Monday",
    startTime: "10:00",
    endTime: "11:30",
    room: "Classroom B",
  },
  {
    id: 3,
    subject: "Computer Studies",
    category: "Secondary",
    group: "Form 3",
    day: "Tuesday",
    startTime: "09:00",
    endTime: "10:30",
    room: "Computer Lab",
  },
  {
    id: 4,
    subject: "Database Management",
    category: "Tertiary",
    group: "Year 2",
    day: "Wednesday",
    startTime: "08:00",
    endTime: "10:00",
    room: "ICT Lab",
  },
  {
    id: 5,
    subject: "Entrepreneurship",
    category: "Practical Skills",
    group: "Skills Group A",
    day: "Thursday",
    startTime: "10:00",
    endTime: "11:30",
    room: "Training Room",
  },
  {
    id: 6,
    subject: "Science",
    category: "Primary",
    group: "Standard 6",
    day: "Friday",
    startTime: "08:30",
    endTime: "10:00",
    room: "Classroom A",
  },
];

const emptyForm = {
  subject: "",
  category: "Secondary" as TeachingCategory,
  group: "",
  day: "Monday" as TeachingDay,
  startTime: "08:00",
  endTime: "09:00",
  room: "",
};

export default function TeachingSchedules() {
  const [sessions, setSessions] = useState<TeachingSession[]>(
    initialSessions
  );

  const [selectedDay, setSelectedDay] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredSessions = useMemo(() => {
    return sessions
      .filter((session) => {
        const matchesDay =
          selectedDay === "All" || session.day === selectedDay;

        const matchesCategory =
          selectedCategory === "All" ||
          session.category === selectedCategory;

        const searchText = searchTerm.toLowerCase();

        const matchesSearch =
          session.subject.toLowerCase().includes(searchText) ||
          session.group.toLowerCase().includes(searchText) ||
          session.room.toLowerCase().includes(searchText);

        return matchesDay && matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        const dayDifference =
          days.indexOf(a.day) - days.indexOf(b.day);

        return dayDifference !== 0
          ? dayDifference
          : a.startTime.localeCompare(b.startTime);
      });
  }, [sessions, selectedDay, selectedCategory, searchTerm]);

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (session: TeachingSession) => {
    setEditingId(session.id);

    setFormData({
      subject: session.subject,
      category: session.category,
      group: session.group,
      day: session.day,
      startTime: session.startTime,
      endTime: session.endTime,
      room: session.room,
    });

    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (formData.endTime <= formData.startTime) {
      window.alert("The end time must be later than the start time.");
      return;
    }

    if (editingId !== null) {
      setSessions((previous) =>
        previous.map((session) =>
          session.id === editingId
            ? { ...session, ...formData }
            : session
        )
      );
    } else {
      const newSession: TeachingSession = {
        id: Date.now(),
        ...formData,
      };

      setSessions((previous) => [...previous, newSession]);
    }

    closeForm();
  };

  const deleteSession = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this teaching session?"
    );

    if (!confirmed) return;

    setSessions((previous) =>
      previous.filter((session) => session.id !== id)
    );
  };

  const totalSessions = sessions.length;

  const uniqueTeachingDays = new Set(
    sessions.map((session) => session.day)
  ).size;

  const primarySessions = sessions.filter(
    (session) =>
      session.category === "Primary" ||
      session.category === "Secondary"
  ).length;

  const tertiarySessions = sessions.filter(
    (session) =>
      session.category === "Tertiary" ||
      session.category === "Practical Skills"
  ).length;

  return (
    <section className="teaching-schedules-page">
      <div className="schedules-page-header">
        <div>
          <span className="schedules-eyebrow">
            EDUCATOR WORKSPACE
          </span>

          <h1>Teaching Schedules</h1>

          <p>
            Organise your teaching timetable, monitor scheduled
            sessions and manage your assigned classes.
          </p>
        </div>

        <button
          type="button"
          className="schedule-primary-button"
          onClick={openAddForm}
        >
          <Plus size={18} />
          Add Teaching Session
        </button>
      </div>

      <div className="schedule-stat-grid">
        <div className="schedule-stat-card">
          <div className="schedule-stat-icon green">
            <CalendarDays size={21} />
          </div>

          <div>
            <span>Total Sessions</span>
            <strong>{totalSessions}</strong>
            <small>Scheduled teaching periods</small>
          </div>
        </div>

        <div className="schedule-stat-card">
          <div className="schedule-stat-icon orange">
            <Clock3 size={21} />
          </div>

          <div>
            <span>Teaching Days</span>
            <strong>{uniqueTeachingDays}</strong>
            <small>Days with scheduled classes</small>
          </div>
        </div>

        <div className="schedule-stat-card">
          <div className="schedule-stat-icon green">
            <BookOpen size={21} />
          </div>

          <div>
            <span>Primary & Secondary</span>
            <strong>{primarySessions}</strong>
            <small>School teaching sessions</small>
          </div>
        </div>

        <div className="schedule-stat-card">
          <div className="schedule-stat-icon orange">
            <Users size={21} />
          </div>

          <div>
            <span>Tertiary & Skills</span>
            <strong>{tertiarySessions}</strong>
            <small>Course training sessions</small>
          </div>
        </div>
      </div>

      <div className="schedule-toolbar">
        <div className="schedule-toolbar-heading">
          <div>
            <h2>Weekly Teaching Timetable</h2>
            <p>Review and manage your scheduled teaching sessions.</p>
          </div>
        </div>

        <div className="schedule-filters">
          <label className="schedule-search">
            <Search size={17} />

            <input
              type="search"
              placeholder="Search subject, class or room..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>

          <select
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
            aria-label="Filter by teaching category"
          >
            <option value="All">All Categories</option>
            <option value="Primary">Primary</option>
            <option value="Secondary">Secondary</option>
            <option value="Tertiary">Tertiary</option>
            <option value="Practical Skills">Practical Skills</option>
          </select>
        </div>
      </div>

      <div className="schedule-day-tabs">
        <button
          type="button"
          className={selectedDay === "All" ? "active" : ""}
          onClick={() => setSelectedDay("All")}
        >
          All Days
        </button>

        {days.map((day) => (
          <button
            type="button"
            key={day}
            className={selectedDay === day ? "active" : ""}
            onClick={() => setSelectedDay(day)}
          >
            {day}
          </button>
        ))}
      </div>

      <div className="schedule-session-list">
        <div className="schedule-list-heading">
          <h2>Scheduled Sessions</h2>
          <span>{filteredSessions.length} sessions found</span>
        </div>

        {filteredSessions.length > 0 ? (
          filteredSessions.map((session) => (
            <article
              className="schedule-session-card"
              key={session.id}
            >
              <div className="schedule-session-time">
                <strong>{session.startTime}</strong>
                <span>to {session.endTime}</span>
              </div>

              <div className="schedule-session-details">
                <div className="schedule-session-title">
                  <h3>{session.subject}</h3>

                  <span
                    className={`schedule-category-badge ${session.category
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    {session.category}
                  </span>
                </div>

                <div className="schedule-session-meta">
                  <span>
                    <Users size={15} />
                    {session.group}
                  </span>

                  <span>
                    <CalendarDays size={15} />
                    {session.day}
                  </span>

                  <span>
                    <MapPin size={15} />
                    {session.room}
                  </span>
                </div>
              </div>

              <div className="schedule-session-actions">
                <button
                  type="button"
                  aria-label={`Edit ${session.subject}`}
                  title="Edit session"
                  onClick={() => openEditForm(session)}
                >
                  <Pencil size={17} />
                </button>

                <button
                  type="button"
                  aria-label={`Delete ${session.subject}`}
                  title="Delete session"
                  className="schedule-delete-button"
                  onClick={() => deleteSession(session.id)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </article>
          ))
        ) : (
          <div className="schedule-empty-state">
            <CalendarDays size={36} />
            <h3>No teaching sessions found</h3>
            <p>
              Try changing your filters or add a new teaching session.
            </p>

            <button
              type="button"
              onClick={openAddForm}
            >
              <Plus size={17} />
              Add Teaching Session
            </button>
          </div>
        )}
      </div>

      {showForm && (
        <div className="schedule-modal-overlay">
          <div className="schedule-modal">
            <div className="schedule-modal-header">
              <div>
                <span>TEACHING TIMETABLE</span>

                <h2>
                  {editingId !== null
                    ? "Edit Teaching Session"
                    : "Add Teaching Session"}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeForm}
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="schedule-form-grid">
                <label>
                  Subject or Course
                  <input
                    type="text"
                    required
                    placeholder="Enter subject or course"
                    value={formData.subject}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        subject: event.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Teaching Category
                  <select
                    value={formData.category}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        category: event.target.value as TeachingCategory,
                      })
                    }
                  >
                    <option value="Primary">Primary</option>
                    <option value="Secondary">Secondary</option>
                    <option value="Tertiary">Tertiary</option>
                    <option value="Practical Skills">
                      Practical Skills
                    </option>
                  </select>
                </label>

                <label>
                  Class or Group
                  <input
                    type="text"
                    required
                    placeholder="e.g. Form 2 or Year 1"
                    value={formData.group}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        group: event.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Teaching Day
                  <select
                    value={formData.day}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        day: event.target.value as TeachingDay,
                      })
                    }
                  >
                    {days.map((day) => (
                      <option key={day} value={day}>
                        {day}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Start Time
                  <input
                    type="time"
                    required
                    value={formData.startTime}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        startTime: event.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  End Time
                  <input
                    type="time"
                    required
                    value={formData.endTime}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        endTime: event.target.value,
                      })
                    }
                  />
                </label>

                <label className="schedule-form-full">
                  Classroom or Venue
                  <input
                    type="text"
                    required
                    placeholder="e.g. Classroom A or Computer Lab"
                    value={formData.room}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        room: event.target.value,
                      })
                    }
                  />
                </label>
              </div>

              <div className="schedule-modal-actions">
                <button
                  type="button"
                  className="schedule-cancel-button"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="schedule-primary-button"
                >
                  {editingId !== null
                    ? "Save Changes"
                    : "Add Session"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
