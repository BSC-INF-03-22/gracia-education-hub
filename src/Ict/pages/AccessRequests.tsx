
import { useMemo, useState } from "react";
import {
  Check,
  X,
  
  Search,
  ShieldCheck,
  
  Eye,
} from "lucide-react";

import IctPageHeader from "../components/IctPageHeader";
import "../styles/IctAccessRequests.scss";

type RequestStatus = "Pending" | "Approved" | "Rejected";

type AccessRequest = {
  id: number;
  name: string;
  email: string;
  requestType: string;
  requestedRole: string;
  reason: string;
  submitted: string;
  status: RequestStatus;
};

const initialRequests: AccessRequest[] = [
  {
    id: 1,
    name: "Demo Teacher",
    email: "teacher@example.com",
    requestType: "New Account",
    requestedRole: "Teacher",
    reason: "Requesting access to manage assigned subjects.",
    submitted: "Today",
    status: "Pending",
  },
  {
    id: 2,
    name: "Demo Programme Officer",
    email: "programme@example.com",
    requestType: "Role Change",
    requestedRole: "Programme & Operations Manager",
    reason: "Requires programme management permissions.",
    submitted: "Yesterday",
    status: "Pending",
  },
  {
    id: 3,
    name: "Demo Tutor",
    email: "tutor@example.com",
    requestType: "Additional Access",
    requestedRole: "Tutor",
    reason: "Requesting access to additional course management tools.",
    submitted: "12 Dec 2026",
    status: "Approved",
  },
];

export default function AccessRequests() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedRequest, setSelectedRequest] =
    useState<AccessRequest | null>(null);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesSearch =
        request.name.toLowerCase().includes(search.toLowerCase()) ||
        request.email.toLowerCase().includes(search.toLowerCase()) ||
        request.requestType.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || request.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [requests, search, filter]);

  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  const approvedCount = requests.filter(
    (request) => request.status === "Approved"
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "Rejected"
  ).length;

  const updateStatus = (
    id: number,
    status: "Approved" | "Rejected"
  ) => {
    setRequests((current) =>
      current.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    );

    setSelectedRequest(null);
  };

  return (
    <div className="ict-access-requests">
      <IctPageHeader
        eyebrow="IDENTITY & ACCESS"
        title="Access Requests"
        description="Review and manage requests for user accounts, role changes and additional system permissions."
      />

      <div className="ict-demo-notice">
        <ShieldCheck size={18} />
        <div>
          <strong>Demonstration mode</strong>
          <span>
            Request decisions are temporary and are not yet enforced
            by the server.
          </span>
        </div>
      </div>

      <div className="ict-request-stats">
        <div className="ict-request-stat">
          <span>Pending Requests</span>
          <strong>{pendingCount}</strong>
        </div>

        <div className="ict-request-stat">
          <span>Approved Requests</span>
          <strong>{approvedCount}</strong>
        </div>

        <div className="ict-request-stat">
          <span>Rejected Requests</span>
          <strong>{rejectedCount}</strong>
        </div>
      </div>

      <section className="ict-request-panel">
        <div className="ict-request-toolbar">
          <div>
            <h3>Request Register</h3>
            <p>Review submitted identity and access requests.</p>
          </div>

          <div className="ict-request-controls">
            <div className="ict-request-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search requests..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              <option value="All">All Requests</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="ict-request-table-wrap">
          <table className="ict-request-table">
            <thead>
              <tr>
                <th>Requester</th>
                <th>Request Type</th>
                <th>Requested Role</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.map((request) => (
                <tr key={request.id}>
                  <td>
                    <div className="ict-request-person">
                      <strong>{request.name}</strong>
                      <span>{request.email}</span>
                    </div>
                  </td>

                  <td>{request.requestType}</td>
                  <td>{request.requestedRole}</td>
                  <td>{request.submitted}</td>

                  <td>
                    <span
                      className={`ict-request-status ${request.status.toLowerCase()}`}
                    >
                      {request.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="ict-request-view"
                      onClick={() => setSelectedRequest(request)}
                    >
                      <Eye size={15} />
                      Review
                    </button>
                  </td>
                </tr>
              ))}

              {filteredRequests.length === 0 && (
                <tr>
                  <td colSpan={6} className="ict-request-empty">
                    No matching requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedRequest && (
        <div className="ict-request-modal-overlay">
          <div className="ict-request-modal">
            <div className="ict-request-modal-header">
              <div>
                <span>REQUEST REVIEW</span>
                <h3>Access Request Details</h3>
              </div>

              <button
                className="ict-request-close"
                onClick={() => setSelectedRequest(null)}
                aria-label="Close request details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="ict-request-detail">
              <span>Requester</span>
              <strong>{selectedRequest.name}</strong>
              <small>{selectedRequest.email}</small>
            </div>

            <div className="ict-request-detail">
              <span>Request Type</span>
              <strong>{selectedRequest.requestType}</strong>
            </div>

            <div className="ict-request-detail">
              <span>Requested Role</span>
              <strong>{selectedRequest.requestedRole}</strong>
            </div>

            <div className="ict-request-detail">
              <span>Reason for Request</span>
              <p>{selectedRequest.reason}</p>
            </div>

            <div className="ict-request-detail">
              <span>Current Status</span>
              <strong>{selectedRequest.status}</strong>
            </div>

            {selectedRequest.status === "Pending" ? (
              <div className="ict-request-modal-actions">
                <button
                  className="ict-request-reject"
                  onClick={() =>
                    updateStatus(selectedRequest.id, "Rejected")
                  }
                >
                  <X size={16} />
                  Reject Request
                </button>

                <button
                  className="ict-request-approve"
                  onClick={() =>
                    updateStatus(selectedRequest.id, "Approved")
                  }
                >
                  <Check size={16} />
                  Approve Request
                </button>
              </div>
            ) : (
              <button
                className="ict-request-done"
                onClick={() => setSelectedRequest(null)}
              >
                Close
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
