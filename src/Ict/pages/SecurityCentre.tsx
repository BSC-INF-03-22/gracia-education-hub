
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ShieldCheck,
  ShieldAlert,
  Search,
  Eye,
  Check,
  Clock,
  Activity,
  X,
} from "lucide-react";

import IctPageHeader from "../components/IctPageHeader";
import "../styles/IctSecurity.scss";

type Severity = "Critical" | "High" | "Medium" | "Low";
type IncidentStatus = "Open" | "Investigating" | "Resolved";

type SecurityIncident = {
  id: number;
  title: string;
  category: string;
  description: string;
  severity: Severity;
  date: string;
  source: string;
  status: IncidentStatus;
};

const initialIncidents: SecurityIncident[] = [
  {
    id: 1,
    title: "Multiple failed login attempts",
    category: "Authentication",
    description:
      "Several unsuccessful login attempts were recorded against a demonstration account.",
    severity: "High",
    date: "15 Dec 2026",
    source: "Student Portal",
    status: "Open",
  },
  {
    id: 2,
    title: "Suspicious account activity",
    category: "Account Security",
    description:
      "Unusual account activity requires verification by the ICT team.",
    severity: "Critical",
    date: "15 Dec 2026",
    source: "Staff Portal",
    status: "Investigating",
  },
  {
    id: 3,
    title: "Unusual access request",
    category: "Access Control",
    description:
      "An access request requires further review before permissions are granted.",
    severity: "Medium",
    date: "14 Dec 2026",
    source: "Access Management",
    status: "Open",
  },
  {
    id: 4,
    title: "Session security review",
    category: "Session Management",
    description:
      "A demonstration session was flagged for routine security review.",
    severity: "Low",
    date: "13 Dec 2026",
    source: "Staff Portal",
    status: "Resolved",
  },
];

export default function SecurityCentre() {
  const [incidents, setIncidents] = useState(initialIncidents);
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedIncident, setSelectedIncident] =
    useState<SecurityIncident | null>(null);

  const openCount = incidents.filter(
    (incident) => incident.status === "Open"
  ).length;

  const investigatingCount = incidents.filter(
    (incident) => incident.status === "Investigating"
  ).length;

  const criticalCount = incidents.filter(
    (incident) =>
      incident.severity === "Critical" &&
      incident.status !== "Resolved"
  ).length;

  const resolvedCount = incidents.filter(
    (incident) => incident.status === "Resolved"
  ).length;

  const filteredIncidents = useMemo(() => {
    return incidents.filter((incident) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        incident.title.toLowerCase().includes(searchText) ||
        incident.category.toLowerCase().includes(searchText) ||
        incident.source.toLowerCase().includes(searchText);

      const matchesSeverity =
        severityFilter === "All" ||
        incident.severity === severityFilter;

      const matchesStatus =
        statusFilter === "All" ||
        incident.status === statusFilter;

      return matchesSearch && matchesSeverity && matchesStatus;
    });
  }, [incidents, search, severityFilter, statusFilter]);

  const updateIncidentStatus = (
    id: number,
    status: IncidentStatus
  ) => {
    setIncidents((current) =>
      current.map((incident) =>
        incident.id === id ? { ...incident, status } : incident
      )
    );

    setSelectedIncident(null);
  };

  return (
    <div className="ict-security-centre">
      <IctPageHeader
        eyebrow="SECURITY & COMPLIANCE"
        title="Security Centre"
        description="Monitor security incidents, review suspicious activity and coordinate incident response."
      />

      <div className="ict-security-demo">
        <ShieldAlert size={19} />
        <div>
          <strong>Demonstration security environment</strong>
          <span>
            The incidents and security indicators below are sample data.
            They do not represent live system monitoring.
          </span>
        </div>
      </div>

      <section className="ict-security-summary">
        <div className="ict-security-summary-card">
          <div className="ict-security-summary-icon critical">
            <AlertTriangle size={19} />
          </div>
          <div>
            <span>Unresolved Critical Incidents</span>
            <strong>{criticalCount}</strong>
          </div>
        </div>

        <div className="ict-security-summary-card">
          <div className="ict-security-summary-icon orange">
            <Clock size={19} />
          </div>
          <div>
            <span>Open Incidents</span>
            <strong>{openCount}</strong>
          </div>
        </div>

        <div className="ict-security-summary-card">
          <div className="ict-security-summary-icon blue">
            <Activity size={19} />
          </div>
          <div>
            <span>Under Investigation</span>
            <strong>{investigatingCount}</strong>
          </div>
        </div>

        <div className="ict-security-summary-card">
          <div className="ict-security-summary-icon green">
            <ShieldCheck size={19} />
          </div>
          <div>
            <span>Resolved Incidents</span>
            <strong>{resolvedCount}</strong>
          </div>
        </div>
      </section>

      <section className="ict-security-panel">
        <div className="ict-security-panel-header">
          <div>
            <h3>Security Incident Register</h3>
            <p>Review, investigate and track reported security incidents.</p>
          </div>

          <span className="ict-security-record-count">
            {filteredIncidents.length} Records
          </span>
        </div>

        <div className="ict-security-filters">
          <div className="ict-security-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search incidents..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={severityFilter}
            onChange={(event) => setSeverityFilter(event.target.value)}
          >
            <option value="All">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="Investigating">Investigating</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        <div className="ict-security-table-wrap">
          <table className="ict-security-table">
            <thead>
              <tr>
                <th>Incident</th>
                <th>Category</th>
                <th>Severity</th>
                <th>Source</th>
                <th>Date Reported</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredIncidents.map((incident) => (
                <tr key={incident.id}>
                  <td>
                    <strong className="ict-security-incident-title">
                      {incident.title}
                    </strong>
                  </td>

                  <td>{incident.category}</td>

                  <td>
                    <span
                      className={`ict-severity ${incident.severity.toLowerCase()}`}
                    >
                      {incident.severity}
                    </span>
                  </td>

                  <td>{incident.source}</td>
                  <td>{incident.date}</td>

                  <td>
                    <span
                      className={`ict-incident-status ${incident.status.toLowerCase()}`}
                    >
                      {incident.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="ict-security-review"
                      onClick={() => setSelectedIncident(incident)}
                    >
                      <Eye size={15} />
                      Review
                    </button>
                  </td>
                </tr>
              ))}

              {filteredIncidents.length === 0 && (
                <tr>
                  <td colSpan={7} className="ict-security-empty">
                    No incidents match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedIncident && (
        <div className="ict-security-modal-overlay">
          <div className="ict-security-modal">
            <div className="ict-security-modal-header">
              <div>
                <span>INCIDENT INVESTIGATION</span>
                <h3>{selectedIncident.title}</h3>
              </div>

              <button
                onClick={() => setSelectedIncident(null)}
                aria-label="Close incident details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="ict-security-detail">
              <span>Incident category</span>
              <strong>{selectedIncident.category}</strong>
            </div>

            <div className="ict-security-detail">
              <span>Severity</span>
              <strong>{selectedIncident.severity}</strong>
            </div>

            <div className="ict-security-detail">
              <span>Reported from</span>
              <strong>{selectedIncident.source}</strong>
            </div>

            <div className="ict-security-detail">
              <span>Date reported</span>
              <strong>{selectedIncident.date}</strong>
            </div>

            <div className="ict-security-detail">
              <span>Description</span>
              <p>{selectedIncident.description}</p>
            </div>

            <div className="ict-security-detail">
              <span>Current status</span>
              <strong>{selectedIncident.status}</strong>
            </div>

            <div className="ict-security-modal-actions">
              {selectedIncident.status !== "Investigating" &&
                selectedIncident.status !== "Resolved" && (
                  <button
                    className="ict-security-investigate"
                    onClick={() =>
                      updateIncidentStatus(
                        selectedIncident.id,
                        "Investigating"
                      )
                    }
                  >
                    <Activity size={16} />
                    Investigate
                  </button>
                )}

              {selectedIncident.status !== "Resolved" && (
                <button
                  className="ict-security-resolve"
                  onClick={() =>
                    updateIncidentStatus(
                      selectedIncident.id,
                      "Resolved"
                    )
                  }
                >
                  <Check size={16} />
                  Mark as Resolved
                </button>
              )}

              <button
                className="ict-security-close"
                onClick={() => setSelectedIncident(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
