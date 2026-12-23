
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  ClipboardList,
  ShieldCheck,
  User,
  Clock,
  Eye,
  X,
} from "lucide-react";

import IctPageHeader from "../components/IctPageHeader";
import "../styles/IctAuditLogs.scss";

type AuditLog = {
  id: number;
  actor: string;
  email: string;
  action: string;
  category: string;
  target: string;
  date: string;
  status: "Successful" | "Failed";
  details: string;
};

const initialLogs: AuditLog[] = [
  {
    id: 1,
    actor: "ICT Administrator",
    email: "ict@example.com",
    action: "Account Created",
    category: "Identity & Access",
    target: "Demo Teacher",
    date: "15 Dec 2026, 09:15",
    status: "Successful",
    details: "A new demonstration teacher account was created.",
  },
  {
    id: 2,
    actor: "ICT Administrator",
    email: "ict@example.com",
    action: "Role Permission Reviewed",
    category: "Access Control",
    target: "Teacher Role",
    date: "15 Dec 2026, 08:45",
    status: "Successful",
    details: "Permissions for the teacher role were reviewed.",
  },
  {
    id: 3,
    actor: "Demo Student",
    email: "student@example.com",
    action: "Login Attempt",
    category: "Authentication",
    target: "Student Portal",
    date: "15 Dec 2026, 08:30",
    status: "Failed",
    details: "A demonstration login attempt was unsuccessful.",
  },
  {
    id: 4,
    actor: "ICT Administrator",
    email: "ict@example.com",
    action: "Account Suspended",
    category: "Identity & Access",
    target: "Demo Administrator",
    date: "14 Dec 2026, 16:20",
    status: "Successful",
    details: "A demonstration account was suspended.",
  },
  {
    id: 5,
    actor: "Finance Officer",
    email: "finance@example.com",
    action: "Financial Report Viewed",
    category: "Finance",
    target: "Monthly Financial Report",
    date: "14 Dec 2026, 14:10",
    status: "Successful",
    details: "A financial report was accessed for review.",
  },
  {
    id: 6,
    actor: "Programme Manager",
    email: "programme@example.com",
    action: "Course Updated",
    category: "Academic Management",
    target: "Computer Studies",
    date: "13 Dec 2026, 11:35",
    status: "Successful",
    details: "Course information was updated.",
  },
];

export default function AuditLogs() {
  const [logs] = useState(initialLogs);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  const successfulCount = logs.filter(
    (log) => log.status === "Successful"
  ).length;

  const failedCount = logs.filter(
    (log) => log.status === "Failed"
  ).length;

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const term = search.toLowerCase();

      const matchesSearch =
        log.actor.toLowerCase().includes(term) ||
        log.action.toLowerCase().includes(term) ||
        log.target.toLowerCase().includes(term) ||
        log.email.toLowerCase().includes(term);

      const matchesCategory =
        categoryFilter === "All" || log.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All" || log.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [logs, search, categoryFilter, statusFilter]);

  const exportCsv = () => {
    const headers = [
      "Actor",
      "Email",
      "Action",
      "Category",
      "Target",
      "Date",
      "Status",
    ];

    const rows = filteredLogs.map((log) => [
      log.actor,
      log.email,
      log.action,
      log.category,
      log.target,
      log.date,
      log.status,
    ]);

    const escapeCsv = (value: string) =>
      `"${value.replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCsv).join(","),
      ...rows.map((row) => row.map(escapeCsv).join(",")),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "gracia-audit-logs.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="ict-audit-logs">
      <IctPageHeader
        eyebrow="SECURITY & COMPLIANCE"
        title="Audit Logs"
        description="Review a chronological record of account activity, access changes and important system operations."
      />

      <div className="ict-audit-notice">
        <ShieldCheck size={19} />
        <div>
          <strong>Audit integrity</strong>
          <span>
            Audit records are read-only. They should never be edited or
            deleted by dashboard users.
          </span>
        </div>
      </div>

      <section className="ict-audit-overview">
        <div className="ict-audit-overview-card">
          <div className="ict-audit-overview-icon">
            <ClipboardList size={20} />
          </div>
          <div>
            <span>Total Recorded Activities</span>
            <strong>{logs.length}</strong>
          </div>
        </div>

        <div className="ict-audit-overview-card">
          <div className="ict-audit-overview-icon success">
            <ShieldCheck size={20} />
          </div>
          <div>
            <span>Successful Activities</span>
            <strong>{successfulCount}</strong>
          </div>
        </div>

        <div className="ict-audit-overview-card">
          <div className="ict-audit-overview-icon failed">
            <Clock size={20} />
          </div>
          <div>
            <span>Failed Activities</span>
            <strong>{failedCount}</strong>
          </div>
        </div>
      </section>

      <section className="ict-audit-panel">
        <div className="ict-audit-panel-header">
          <div>
            <h3>Activity Register</h3>
            <p>System activity history and accountability records.</p>
          </div>

          <button className="ict-audit-export" onClick={exportCsv}>
            <Download size={16} />
            Export CSV
          </button>
        </div>

        <div className="ict-audit-filters">
          <div className="ict-audit-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search activity, user or target..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Identity & Access">Identity & Access</option>
            <option value="Access Control">Access Control</option>
            <option value="Authentication">Authentication</option>
            <option value="Finance">Finance</option>
            <option value="Academic Management">Academic Management</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Results</option>
            <option value="Successful">Successful</option>
            <option value="Failed">Failed</option>
          </select>
        </div>

        <div className="ict-audit-table-wrap">
          <table className="ict-audit-table">
            <thead>
              <tr>
                <th>Activity</th>
                <th>User</th>
                <th>Category</th>
                <th>Target</th>
                <th>Date & Time</th>
                <th>Result</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td>
                    <strong>{log.action}</strong>
                  </td>

                  <td>
                    <div className="ict-audit-user">
                      <User size={15} />
                      <div>
                        <strong>{log.actor}</strong>
                        <span>{log.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>{log.category}</td>
                  <td>{log.target}</td>
                  <td>{log.date}</td>

                  <td>
                    <span
                      className={`ict-audit-result ${log.status.toLowerCase()}`}
                    >
                      {log.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="ict-audit-view"
                      onClick={() => setSelectedLog(log)}
                      aria-label={`View details for ${log.action}`}
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={7} className="ict-audit-empty">
                    No matching activity records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="ict-audit-table-footer">
          Showing {filteredLogs.length} of {logs.length} records
        </div>
      </section>

      {selectedLog && (
        <div className="ict-audit-modal-overlay">
          <div className="ict-audit-modal">
            <div className="ict-audit-modal-header">
              <div>
                <span>ACTIVITY DETAILS</span>
                <h3>{selectedLog.action}</h3>
              </div>

              <button
                onClick={() => setSelectedLog(null)}
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="ict-audit-detail">
              <span>Performed by</span>
              <strong>{selectedLog.actor}</strong>
              <small>{selectedLog.email}</small>
            </div>

            <div className="ict-audit-detail">
              <span>Activity category</span>
              <strong>{selectedLog.category}</strong>
            </div>

            <div className="ict-audit-detail">
              <span>Target</span>
              <strong>{selectedLog.target}</strong>
            </div>

            <div className="ict-audit-detail">
              <span>Date and time</span>
              <strong>{selectedLog.date}</strong>
            </div>

            <div className="ict-audit-detail">
              <span>Result</span>
              <strong>{selectedLog.status}</strong>
            </div>

            <div className="ict-audit-detail">
              <span>Description</span>
              <p>{selectedLog.details}</p>
            </div>

            <button
              className="ict-audit-close"
              onClick={() => setSelectedLog(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
