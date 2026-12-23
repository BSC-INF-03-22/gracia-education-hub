
import { useMemo, useState, type FormEvent } from "react";

import {
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Download,
  Eye,
  FileEdit,
  Filter,
  History,
  Plus,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";

import "../styles/gradeManagement.scss";

type GradeCategory = "Primary" | "Secondary" | "Tertiary" | "Practical Skills";

interface StudentGrade {
  id: number;
  studentId: string;
  studentName: string;
  group: string;
  subject: string;
  category: GradeCategory;
  coursework: number | null;
  examination: number | null;
  published: boolean;
}

interface GradeHistoryEntry {
  id: number;
  studentName: string;
  action: string;
  details: string;
  date: string;
  reason: string;
}

const initialGrades: StudentGrade[] = [
  {
    id: 1,
    studentId: "GEH-2026-001",
    studentName: "Grace Banda",
    group: "Form 2",
    subject: "Mathematics",
    category: "Secondary",
    coursework: 32,
    examination: 48,
    published: true,
  },
  {
    id: 2,
    studentId: "GEH-2026-002",
    studentName: "Peter Phiri",
    group: "Form 2",
    subject: "Mathematics",
    category: "Secondary",
    coursework: 27,
    examination: 39,
    published: true,
  },
  {
    id: 3,
    studentId: "GEH-2026-003",
    studentName: "Mary Chirwa",
    group: "Form 2",
    subject: "Mathematics",
    category: "Secondary",
    coursework: 35,
    examination: 52,
    published: false,
  },
  {
    id: 4,
    studentId: "GEH-2026-004",
    studentName: "John Mbewe",
    group: "Form 2",
    subject: "Mathematics",
    category: "Secondary",
    coursework: 21,
    examination: null,
    published: false,
  },
  {
    id: 5,
    studentId: "GEH-2026-005",
    studentName: "Esther Zulu",
    group: "Form 2",
    subject: "Mathematics",
    category: "Secondary",
    coursework: 30,
    examination: 44,
    published: true,
  },
  {
    id: 6,
    studentId: "GEH-2026-006",
    studentName: "David Kamanga",
    group: "Form 2",
    subject: "Mathematics",
    category: "Secondary",
    coursework: null,
    examination: null,
    published: false,
  },
];

const emptyForm = {
  studentId: "",
  studentName: "",
  group: "",
  subject: "Mathematics",
  category: "Secondary" as GradeCategory,
  coursework: "",
  examination: "",
};

function calculateTotal(grade: StudentGrade): number | null {
  if (grade.coursework === null || grade.examination === null) {
    return null;
  }

  return grade.coursework + grade.examination;
}

function getGradeLabel(total: number | null): string {
  if (total === null) return "Pending";
  if (total >= 80) return "A";
  if (total >= 70) return "B";
  if (total >= 60) return "C";
  if (total >= 50) return "D";
  return "F";
}



export default function GradeManagement() {
  const [grades, setGrades] = useState<StudentGrade[]>(initialGrades);

  const [history, setHistory] = useState<GradeHistoryEntry[]>([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] = useState(emptyForm);

  const addHistory = (
    studentName: string,
    action: string,
    details: string,
    reason: string
  ) => {
    const entry: GradeHistoryEntry = {
      id: Date.now() + Math.random(),
      studentName,
      action,
      details,
      date: new Date().toLocaleString(),
      reason,
    };

    setHistory((previous) => [entry, ...previous]);
  };

  const filteredGrades = useMemo(() => {
    return grades.filter((grade) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        grade.studentName.toLowerCase().includes(search) ||
        grade.studentId.toLowerCase().includes(search) ||
        grade.subject.toLowerCase().includes(search) ||
        grade.group.toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory === "All" ||
        grade.category === selectedCategory;

      const matchesStatus =
        selectedStatus === "All" ||
        (selectedStatus === "Published" && grade.published) ||
        (selectedStatus === "Draft" && !grade.published) ||
        (selectedStatus === "Pending" &&
          calculateTotal(grade) === null);

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [grades, searchTerm, selectedCategory, selectedStatus]);

  const completedGrades = grades.filter(
    (grade) => calculateTotal(grade) !== null
  );

  const publishedGrades = grades.filter(
    (grade) => grade.published
  );

  const pendingGrades = grades.filter(
    (grade) => calculateTotal(grade) === null
  );

  const classAverage =
    completedGrades.length > 0
      ? completedGrades.reduce(
          (sum, grade) => sum + (calculateTotal(grade) ?? 0),
          0
        ) / completedGrades.length
      : 0;

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (grade: StudentGrade) => {
    setEditingId(grade.id);

    setFormData({
      studentId: grade.studentId,
      studentName: grade.studentName,
      group: grade.group,
      subject: grade.subject,
      category: grade.category,
      coursework: grade.coursework?.toString() ?? "",
      examination: grade.examination?.toString() ?? "",
    });

    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const coursework =
      formData.coursework.trim() === ""
        ? null
        : Number(formData.coursework);

    const examination =
      formData.examination.trim() === ""
        ? null
        : Number(formData.examination);

    if (
      (coursework !== null &&
        (!Number.isFinite(coursework) || coursework < 0 || coursework > 40)) ||
      (examination !== null &&
        (!Number.isFinite(examination) ||
          examination < 0 ||
          examination > 60))
    ) {
      window.alert(
        "Coursework must be between 0 and 40. Examination must be between 0 and 60."
      );
      return;
    }

    const updatedGrade: StudentGrade = {
      id: editingId ?? Date.now(),
      studentId: formData.studentId.trim(),
      studentName: formData.studentName.trim(),
      group: formData.group.trim(),
      subject: formData.subject.trim(),
      category: formData.category,
      coursework,
      examination,
      published: false,
    };

    if (editingId !== null) {
      const existing = grades.find((grade) => grade.id === editingId);

      if (!existing) return;

      const changed =
        existing.coursework !== coursework ||
        existing.examination !== examination ||
        existing.subject !== updatedGrade.subject ||
        existing.group !== updatedGrade.group;

      setGrades((previous) =>
        previous.map((grade) =>
          grade.id === editingId ? updatedGrade : grade
        )
      );

      if (changed) {
        addHistory(
          updatedGrade.studentName,
          "Grade updated",
          `Coursework: ${coursework ?? "Pending"}/40; Examination: ${examination ?? "Pending"}/60`,
          "Educator edited the learner's grade record."
        );
      }
    } else {
      const duplicate = grades.some(
        (grade) => grade.studentId === updatedGrade.studentId
      );

      if (duplicate) {
        window.alert("A grade record for this student ID already exists.");
        return;
      }

      setGrades((previous) => [...previous, updatedGrade]);

      addHistory(
        updatedGrade.studentName,
        "Grade record created",
        `A grade record was created for ${updatedGrade.subject}.`,
        "New learner grade record."
      );
    }

    closeForm();
  };

  const publishGrade = (grade: StudentGrade) => {
    if (calculateTotal(grade) === null) {
      window.alert(
        "Both coursework and examination marks must be entered before publishing."
      );
      return;
    }

    const confirmed = window.confirm(
      `Publish the final grade for ${grade.studentName}?`
    );

    if (!confirmed) return;

    setGrades((previous) =>
      previous.map((item) =>
        item.id === grade.id
          ? { ...item, published: true }
          : item
      )
    );

    addHistory(
      grade.studentName,
      "Grade published",
      `Final mark: ${calculateTotal(grade)}/100.`,
      "Educator published the learner's final result."
    );
  };

  const unpublishGrade = (grade: StudentGrade) => {
    const confirmed = window.confirm(
      `Return ${grade.studentName}'s grade to draft status?`
    );

    if (!confirmed) return;

    setGrades((previous) =>
      previous.map((item) =>
        item.id === grade.id
          ? { ...item, published: false }
          : item
      )
    );

    addHistory(
      grade.studentName,
      "Publication reversed",
      "The grade was returned to draft status.",
      "Educator withdrew the published result."
    );
  };

  const deleteGrade = (grade: StudentGrade) => {
    const confirmed = window.confirm(
      `Delete the grade record for ${grade.studentName}? This action cannot be undone in this demonstration.`
    );

    if (!confirmed) return;

    setGrades((previous) =>
      previous.filter((item) => item.id !== grade.id)
    );

    addHistory(
      grade.studentName,
      "Grade record deleted",
      `The ${grade.subject} grade record was deleted.`,
      "Educator deleted the grade record."
    );
  };

  const exportGrades = () => {
    const headings = [
      "Student ID",
      "Student Name",
      "Group",
      "Subject",
      "Coursework / 40",
      "Examination / 60",
      "Total / 100",
      "Grade",
      "Status",
    ];

    const rows = filteredGrades.map((grade) => [
      grade.studentId,
      grade.studentName,
      grade.group,
      grade.subject,
      grade.coursework ?? "",
      grade.examination ?? "",
      calculateTotal(grade) ?? "",
      getGradeLabel(calculateTotal(grade)),
      grade.published ? "Published" : "Draft",
    ]);

    const csv = [headings, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "gracia-grade-records.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <section className="grade-management-page">
      <div className="grade-page-header">
        <div>
          <span className="grade-eyebrow">
            EDUCATOR WORKSPACE / ACADEMIC RECORDS
          </span>

          <h1>Grade Management</h1>

          <p>
            Record, review, correct and publish academic results for
            your assigned learners.
          </p>
        </div>

        <div className="grade-header-actions">
          <button
            type="button"
            className="grade-secondary-button"
            onClick={() => setShowHistory(true)}
          >
            <History size={17} />
            Grade History
          </button>

          <button
            type="button"
            className="grade-primary-button"
            onClick={openAddForm}
          >
            <Plus size={18} />
            Add Grade Record
          </button>
        </div>
      </div>

      <div className="grade-notice">
        <div>
          <ClipboardList size={20} />
        </div>

        <p>
          <strong>Academic assessment records</strong>
          <span>
            Moodle manages assignments and submissions. Use this
            workspace to manage official assessment marks and final
            results.
          </span>
        </p>
      </div>

      <div className="grade-stat-grid">
        <article className="grade-stat-card">
          <div className="grade-stat-icon green">
            <Users size={21} />
          </div>

          <div>
            <span>Student Records</span>
            <strong>{grades.length}</strong>
            <small>Total learners in this gradebook</small>
          </div>
        </article>

        <article className="grade-stat-card">
          <div className="grade-stat-icon orange">
            <CheckCircle2 size={21} />
          </div>

          <div>
            <span>Published Results</span>
            <strong>{publishedGrades.length}</strong>
            <small>Officially published records</small>
          </div>
        </article>

        <article className="grade-stat-card">
          <div className="grade-stat-icon green">
            <Clock3 size={21} />
          </div>

          <div>
            <span>Pending Grades</span>
            <strong>{pendingGrades.length}</strong>
            <small>Awaiting complete assessment marks</small>
          </div>
        </article>

        <article className="grade-stat-card">
          <div className="grade-stat-icon orange">
            <Calculator size={21} />
          </div>

          <div>
            <span>Class Average</span>
            <strong>{classAverage.toFixed(1)}%</strong>
            <small>Based on completed grade records</small>
          </div>
        </article>
      </div>

      <div className="grade-assessment-panel">
        <div>
          <span className="grade-panel-eyebrow">
            ASSESSMENT STRUCTURE
          </span>

          <h2>Mark Allocation</h2>

          <p>
            This demonstration uses a 100-mark assessment structure.
            Change the allocation later to match Gracia's approved
            academic assessment policy.
          </p>
        </div>

        <div className="grade-allocation">
          <div>
            <span>Coursework</span>
            <strong>40 marks</strong>
          </div>

          <div className="grade-allocation-track">
            <span />
          </div>

          <div>
            <span>Final Examination</span>
            <strong>60 marks</strong>
          </div>

          <div className="grade-allocation-track orange-track">
            <span />
          </div>
        </div>
      </div>

      <div className="gradebook-panel">
        <div className="gradebook-heading">
          <div>
            <h2>Student Gradebook</h2>
            <p>
              Review student marks and manage final academic results.
            </p>
          </div>

          <button
            type="button"
            className="grade-export-button"
            onClick={exportGrades}
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>

        <div className="grade-filters">
          <label className="grade-search">
            <Search size={17} />

            <input
              type="search"
              placeholder="Search student, ID, subject or class..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>

          <label className="grade-select-filter">
            <Filter size={15} />

            <select
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(event.target.value)
              }
              aria-label="Filter by category"
            >
              <option value="All">All Categories</option>
              <option value="Primary">Primary</option>
              <option value="Secondary">Secondary</option>
              <option value="Tertiary">Tertiary</option>
              <option value="Practical Skills">Practical Skills</option>
            </select>
          </label>

          <select
            className="grade-status-filter"
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
            aria-label="Filter by grade status"
          >
            <option value="All">All Statuses</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Pending">Pending Marks</option>
          </select>
        </div>

        <div className="grade-table-wrapper">
          <table className="grade-table">
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>CLASS / GROUP</th>
                <th>COURSEWORK</th>
                <th>EXAMINATION</th>
                <th>TOTAL</th>
                <th>GRADE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredGrades.map((grade) => {
                const total = calculateTotal(grade);
                const gradeLabel = getGradeLabel(total);

                return (
                  <tr key={grade.id}>
                    <td>
                      <div className="grade-student-cell">
                        <div className="grade-student-avatar">
                          {grade.studentName
                            .split(" ")
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("")}
                        </div>

                        <div>
                          <strong>{grade.studentName}</strong>
                          <span>{grade.studentId}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="grade-group-cell">
                        <strong>{grade.group}</strong>
                        <span>{grade.subject}</span>
                      </div>
                    </td>

                    <td>
                      <span className="grade-mark">
                        {grade.coursework ?? "—"}
                        <small> / 40</small>
                      </span>
                    </td>

                    <td>
                      <span className="grade-mark">
                        {grade.examination ?? "—"}
                        <small> / 60</small>
                      </span>
                    </td>

                    <td>
                      <strong className="grade-total">
                        {total === null ? "—" : `${total}%`}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={`grade-letter grade-${gradeLabel.toLowerCase()}`}
                      >
                        {gradeLabel}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`grade-status ${
                          grade.published
                            ? "published"
                            : "draft"
                        }`}
                      >
                        {grade.published ? "Published" : "Draft"}
                      </span>
                    </td>

                    <td>
                      <div className="grade-row-actions">
                        <button
                          type="button"
                          title="Edit grade"
                          aria-label={`Edit grade for ${grade.studentName}`}
                          onClick={() => openEditForm(grade)}
                        >
                          <FileEdit size={16} />
                        </button>

                        {grade.published ? (
                          <button
                            type="button"
                            title="Return to draft"
                            aria-label={`Return ${grade.studentName}'s grade to draft`}
                            onClick={() => unpublishGrade(grade)}
                          >
                            <Eye size={16} />
                          </button>
                        ) : (
                          <button
                            type="button"
                            title="Publish grade"
                            aria-label={`Publish grade for ${grade.studentName}`}
                            disabled={total === null}
                            onClick={() => publishGrade(grade)}
                          >
                            <CheckCircle2 size={16} />
                          </button>
                        )}

                        <button
                          type="button"
                          className="grade-delete-action"
                          title="Delete grade record"
                          aria-label={`Delete grade record for ${grade.studentName}`}
                          onClick={() => deleteGrade(grade)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredGrades.length === 0 && (
            <div className="grade-empty-state">
              <ClipboardList size={35} />

              <h3>No grade records found</h3>

              <p>
                Try changing your filters or add a new student grade
                record.
              </p>

              <button
                type="button"
                onClick={openAddForm}
              >
                <Plus size={16} />
                Add Grade Record
              </button>
            </div>
          )}
        </div>

        <div className="grade-table-footer">
          <span>
            Showing {filteredGrades.length} of {grades.length} student
            records
          </span>

          <span>
            {completedGrades.length} completed assessments
          </span>
        </div>
      </div>

      <div className="grade-scale-panel">
        <div className="grade-scale-heading">
          <div>
            <Award size={20} />
            <h2>Grade Classification</h2>
          </div>

          <span>Demonstration grading scale</span>
        </div>

        <div className="grade-scale-grid">
          <div>
            <strong>A</strong>
            <span>80–100%</span>
            <small>Excellent</small>
          </div>

          <div>
            <strong>B</strong>
            <span>70–79%</span>
            <small>Very Good</small>
          </div>

          <div>
            <strong>C</strong>
            <span>60–69%</span>
            <small>Good</small>
          </div>

          <div>
            <strong>D</strong>
            <span>50–59%</span>
            <small>Satisfactory</small>
          </div>

          <div>
            <strong>F</strong>
            <span>0–49%</span>
            <small>Needs Improvement</small>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="grade-modal-overlay">
          <div className="grade-modal">
            <div className="grade-modal-header">
              <div>
                <span>ACADEMIC RECORDS</span>

                <h2>
                  {editingId !== null
                    ? "Edit Student Grade"
                    : "Add Student Grade"}
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close grade form"
                onClick={closeForm}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grade-form-grid">
                <label>
                  Student ID
                  <input
                    type="text"
                    required
                    value={formData.studentId}
                    placeholder="e.g. GEH-2026-007"
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        studentId: event.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Student Name
                  <input
                    type="text"
                    required
                    value={formData.studentName}
                    placeholder="Enter full name"
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        studentName: event.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Class or Group
                  <input
                    type="text"
                    required
                    value={formData.group}
                    placeholder="e.g. Form 2 or Year 1"
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        group: event.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Subject or Course
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    placeholder="Enter subject or course"
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        subject: event.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Academic Category
                  <select
                    value={formData.category}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        category: event.target.value as GradeCategory,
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
                  Coursework Mark (out of 40)
                  <input
                    type="number"
                    min="0"
                    max="40"
                    step="0.01"
                    placeholder="Enter coursework mark"
                    value={formData.coursework}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        coursework: event.target.value,
                      })
                    }
                  />
                </label>

                <label className="grade-form-full">
                  Final Examination Mark (out of 60)
                  <input
                    type="number"
                    min="0"
                    max="60"
                    step="0.01"
                    placeholder="Enter examination mark"
                    value={formData.examination}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        examination: event.target.value,
                      })
                    }
                  />
                </label>
              </div>

              <div className="grade-form-note">
                <Calculator size={17} />

                <p>
                  The system automatically calculates the final mark
                  when both assessment marks have been entered.
                  Saving changes returns the record to draft status.
                </p>
              </div>

              <div className="grade-modal-actions">
                <button
                  type="button"
                  className="grade-cancel-button"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="grade-primary-button"
                >
                  {editingId !== null
                    ? "Save Grade Changes"
                    : "Save Grade Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showHistory && (
        <div className="grade-modal-overlay">
          <div className="grade-modal grade-history-modal">
            <div className="grade-modal-header">
              <div>
                <span>ACADEMIC ACCOUNTABILITY</span>
                <h2>Grade Change History</h2>
              </div>

              <button
                type="button"
                aria-label="Close grade history"
                onClick={() => setShowHistory(false)}
              >
                <X size={21} />
              </button>
            </div>

            <div className="grade-history-content">
              {history.length > 0 ? (
                history.map((entry) => (
                  <article
                    className="grade-history-entry"
                    key={entry.id}
                  >
                    <div className="grade-history-icon">
                      <History size={17} />
                    </div>

                    <div>
                      <strong>{entry.action}</strong>
                      <span>{entry.studentName}</span>
                      <p>{entry.details}</p>
                      <small>{entry.reason}</small>
                      <time>{entry.date}</time>
                    </div>
                  </article>
                ))
              ) : (
                <div className="grade-empty-state">
                  <History size={35} />
                  <h3>No grade changes recorded</h3>
                  <p>
                    Changes made during this demonstration will appear
                    here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="grade-page-footer">
        <BookOpen size={16} />
        <span>
          Gracia Education Hub · Educator Academic Records
        </span>
      </div>
    </section>
  );
}
