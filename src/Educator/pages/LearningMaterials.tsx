
import { useMemo, useState, type FormEvent } from "react";
import {
  BookOpen,
  FileText,
  Video,
  Presentation,
  Plus,
  Search,
  FolderOpen,
  ExternalLink,
  X,
  Library,
} from "lucide-react";
import "../styles/learningMaterials.scss";

type MaterialType = "Notes" | "PDF" | "Video" | "Presentation";

type LearningMaterial = {
  id: number;
  title: string;
  subject: string;
  type: MaterialType;
  audience: string;
  date: string;
  link: string;
};

const initialMaterials: LearningMaterial[] = [
  {
    id: 1,
    title: "Introduction to Computer Systems",
    subject: "Computer Studies",
    type: "Notes",
    audience: "Secondary",
    date: "16 Dec 2026",
    link: "",
  },
  {
    id: 2,
    title: "Database Management Fundamentals",
    subject: "Information Systems",
    type: "PDF",
    audience: "Tertiary",
    date: "15 Dec 2026",
    link: "",
  },
  {
    id: 3,
    title: "Understanding Basic Mathematics",
    subject: "Mathematics",
    type: "Video",
    audience: "Secondary",
    date: "12 Dec 2026",
    link: "",
  },
  {
    id: 4,
    title: "Entrepreneurship and Business Planning",
    subject: "Entrepreneurship",
    type: "Presentation",
    audience: "Practical Skills",
    date: "10 Dec 2026",
    link: "",
  },
];

const materialTypes = ["All", "Notes", "PDF", "Video", "Presentation"];

function MaterialIcon({ type }: { type: MaterialType }) {
  switch (type) {
    case "PDF":
      return <FileText size={22} />;
    case "Video":
      return <Video size={22} />;
    case "Presentation":
      return <Presentation size={22} />;
    default:
      return <BookOpen size={22} />;
  }
}

export default function LearningMaterials() {
  const [materials, setMaterials] = useState(initialMaterials);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState("");

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [type, setType] = useState<MaterialType>("Notes");
  const [audience, setAudience] = useState("Secondary");
  const [link, setLink] = useState("");

  const filteredMaterials = useMemo(() => {
    return materials.filter((material) => {
      const matchesFilter =
        activeFilter === "All" || material.type === activeFilter;

      const query = search.toLowerCase();

      const matchesSearch =
        material.title.toLowerCase().includes(query) ||
        material.subject.toLowerCase().includes(query) ||
        material.audience.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [materials, activeFilter, search]);

  const handleAddMaterial = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newMaterial: LearningMaterial = {
      id: Date.now(),
      title: title.trim(),
      subject: subject.trim(),
      type,
      audience,
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      link: link.trim(),
    };

    setMaterials((current) => [newMaterial, ...current]);
    setTitle("");
    setSubject("");
    setType("Notes");
    setAudience("Secondary");
    setLink("");
    setShowForm(false);
    setNotice("Learning resource added to this demonstration library.");
  };

  const typeCount = (materialType: string) =>
    materialType === "All"
      ? materials.length
      : materials.filter((item) => item.type === materialType).length;

  return (
    <section className="educator-page learning-materials-page">
      <div className="educator-page-header">
        <div>
          <span className="educator-page-eyebrow">
            TEACHING RESOURCES
          </span>
          <h1>Learning Materials</h1>
          <p>
            Organise educational resources and make them easier for
            learners to find and access.
          </p>
        </div>

        <button
          className="materials-primary-button"
          type="button"
          onClick={() => {
            setShowForm((current) => !current);
            setNotice("");
          }}
        >
          {showForm ? <X size={17} /> : <Plus size={17} />}
          {showForm ? "Close Form" : "Add Resource"}
        </button>
      </div>

      {notice && (
        <div className="materials-notice" role="status">
          {notice}
          <button type="button" onClick={() => setNotice("")} aria-label="Dismiss message">
            <X size={16} />
          </button>
        </div>
      )}

      <div className="materials-intro">
        <div className="materials-intro-icon">
          <Library size={29} />
        </div>
        <div>
          <span>RESOURCE LIBRARY</span>
          <h2>Teaching and learning resources</h2>
          <p>
            Keep notes, videos, presentations and documents organised
            by subject and learner category.
          </p>
        </div>
      </div>

      {showForm && (
        <form className="materials-form" onSubmit={handleAddMaterial}>
          <div className="materials-form-heading">
            <div>
              <span className="educator-page-eyebrow">NEW RESOURCE</span>
              <h2>Add learning material</h2>
              <p>Enter the resource details below.</p>
            </div>
            <button
              type="button"
              className="materials-close-button"
              onClick={() => setShowForm(false)}
              aria-label="Close form"
            >
              <X size={19} />
            </button>
          </div>

          <div className="materials-form-grid">
            <label>
              Resource title *
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. Introduction to Programming"
                required
              />
            </label>

            <label>
              Subject or course *
              <input
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="e.g. Computer Studies"
                required
              />
            </label>

            <label>
              Resource type
              <select
                value={type}
                onChange={(event) =>
                  setType(event.target.value as MaterialType)
                }
              >
                <option value="Notes">Notes</option>
                <option value="PDF">PDF document</option>
                <option value="Video">Video</option>
                <option value="Presentation">Presentation</option>
              </select>
            </label>

            <label>
              Learner category
              <select
                value={audience}
                onChange={(event) => setAudience(event.target.value)}
              >
                <option>Primary</option>
                <option>Secondary</option>
                <option>Tertiary</option>
                <option>Practical Skills</option>
              </select>
            </label>

            <label className="materials-link-field">
              Resource URL
              <input
                type="url"
                value={link}
                onChange={(event) => setLink(event.target.value)}
                placeholder="https://..."
              />
              <small>
                Optional. Add a link to a resource hosted on an approved
                platform.
              </small>
            </label>
          </div>

          <div className="materials-form-actions">
            <button
              type="button"
              className="materials-cancel-button"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
            <button type="submit" className="materials-primary-button">
              <Plus size={16} />
              Add to Library
            </button>
          </div>
        </form>
      )}

      <div className="materials-summary-grid">
        <div className="materials-summary-card">
          <span>Total Resources</span>
          <strong>{materials.length}</strong>
          <small>In this demonstration library</small>
        </div>
        <div className="materials-summary-card">
          <span>Notes and PDFs</span>
          <strong>
            {materials.filter((item) => item.type === "Notes" || item.type === "PDF").length}
          </strong>
          <small>Written learning resources</small>
        </div>
        <div className="materials-summary-card">
          <span>Videos and Presentations</span>
          <strong>
            {materials.filter((item) => item.type === "Video" || item.type === "Presentation").length}
          </strong>
          <small>Multimedia resources</small>
        </div>
      </div>

      <div className="materials-library-heading">
        <div>
          <h2>Resource Collection</h2>
          <p>Browse and search the available learning materials.</p>
        </div>
      </div>

      <div className="materials-toolbar">
        <div className="materials-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search by title, subject or category..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="materials-filter-list">
          {materialTypes.map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
              <span>{typeCount(filter)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="materials-list">
        {filteredMaterials.length > 0 ? (
          filteredMaterials.map((material) => (
            <article className="materials-item" key={material.id}>
              <div className={`materials-item-icon ${material.type.toLowerCase()}`}>
                <MaterialIcon type={material.type} />
              </div>

              <div className="materials-item-details">
                <span className="materials-item-type">{material.type}</span>
                <h3>{material.title}</h3>
                <p>{material.subject}</p>
                <div className="materials-item-meta">
                  <span>{material.audience}</span>
                  <span>Added {material.date}</span>
                </div>
              </div>

              <div className="materials-item-action">
                {material.link ? (
                  <a
                    href={material.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Resource <ExternalLink size={15} />
                  </a>
                ) : (
                  <span className="materials-no-link">No resource link</span>
                )}
              </div>
            </article>
          ))
        ) : (
          <div className="materials-empty">
            <FolderOpen size={32} />
            <h3>No resources found</h3>
            <p>Try another search or select a different resource type.</p>
          </div>
        )}
      </div>

      <div className="materials-guidance">
        <strong>Resource management guidance</strong>
        <p>
          Only share materials relevant to your assigned subjects or
          courses. In the connected system, resource permissions and
          learner access will be managed through the academic platform.
        </p>
      </div>

      <p className="materials-demo-note">
        Demonstration mode: newly added resources remain in the current
        browser session and are not saved to the Gracia database.
      </p>
    </section>
  );
}
