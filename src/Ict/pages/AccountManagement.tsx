
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  MoreHorizontal,
  X,
} from "lucide-react";

import IctPageHeader from "../components/IctPageHeader";
import "../styles/IctAccounts.scss";

type AccountRole = "Student" | "Teacher" | "Tutor" | "Administrator" | "ICT";
type AccountStatus = "Active" | "Suspended";

interface Account {
  id: number;
  name: string;
  email: string;
  role: AccountRole;
  status: AccountStatus;
}

const initialAccounts: Account[] = [
  {
    id: 1,
    name: "Demo Student",
    email: "student@example.com",
    role: "Student",
    status: "Active",
  },
  {
    id: 2,
    name: "Demo Teacher",
    email: "teacher@example.com",
    role: "Teacher",
    status: "Active",
  },
  {
    id: 3,
    name: "Demo Tutor",
    email: "tutor@example.com",
    role: "Tutor",
    status: "Active",
  },
  {
    id: 4,
    name: "Demo Administrator",
    email: "admin@example.com",
    role: "Administrator",
    status: "Suspended",
  },
];

export default function AccountManagement() {
  const [accounts, setAccounts] = useState<Account[]>(initialAccounts);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Student" as AccountRole,
  });

  const filteredAccounts = useMemo(() => {
    return accounts.filter((account) => {
      const matchesSearch =
        account.name.toLowerCase().includes(search.toLowerCase()) ||
        account.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "All" || account.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || account.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [accounts, search, roleFilter, statusFilter]);

  const activeCount = accounts.filter(
    (account) => account.status === "Active",
  ).length;

  const suspendedCount = accounts.filter(
    (account) => account.status === "Suspended",
  ).length;

  function handleCreateAccount(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const emailExists = accounts.some(
      (account) => account.email.toLowerCase() === form.email.toLowerCase(),
    );

    if (emailExists) {
      window.alert("An account with this email already exists.");
      return;
    }

    const newAccount: Account = {
      id: Date.now(),
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      status: "Active",
    };

    setAccounts((previous) => [newAccount, ...previous]);

    setForm({
      name: "",
      email: "",
      role: "Student",
    });

    setShowForm(false);
  }

  function toggleAccountStatus(id: number) {
    const account = accounts.find((item) => item.id === id);

    if (!account) return;

    const action =
      account.status === "Active" ? "suspend" : "reactivate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${account.name}'s account?`,
    );

    if (!confirmed) return;

    setAccounts((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "Active" ? "Suspended" : "Active",
            }
          : item,
      ),
    );
  }

  return (
    <section className="ict-accounts">
      <IctPageHeader
        eyebrow="IDENTITY & ACCESS"
        title="Account Management"
        description="Manage user accounts, monitor account status and control access to Gracia systems."
      />

      {/* SUMMARY */}

      <div className="ict-account-stats">
        <div className="ict-account-stat">
          <div className="ict-account-stat-icon green">
            <Users size={20} />
          </div>
          <div>
            <span>Total Accounts</span>
            <strong>{accounts.length}</strong>
          </div>
        </div>

        <div className="ict-account-stat">
          <div className="ict-account-stat-icon orange">
            <UserCheck size={20} />
          </div>
          <div>
            <span>Active Accounts</span>
            <strong>{activeCount}</strong>
          </div>
        </div>

        <div className="ict-account-stat">
          <div className="ict-account-stat-icon red">
            <UserX size={20} />
          </div>
          <div>
            <span>Suspended Accounts</span>
            <strong>{suspendedCount}</strong>
          </div>
        </div>

        <div className="ict-account-stat">
          <div className="ict-account-stat-icon green">
            <ShieldCheck size={20} />
          </div>
          <div>
            <span>Account Roles</span>
            <strong>5</strong>
          </div>
        </div>
      </div>

      {/* ACCOUNT TABLE */}

      <div className="ict-account-panel">
        <div className="ict-account-panel-heading">
          <div>
            <h2>User Accounts</h2>
            <p>View and manage registered system accounts.</p>
          </div>

          <button
            className="ict-add-account-button"
            onClick={() => setShowForm(true)}
            type="button"
          >
            <Plus size={17} />
            Add Account
          </button>
        </div>

        {/* SEARCH AND FILTERS */}

        <div className="ict-account-toolbar">
          <div className="ict-account-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search name or email..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
            aria-label="Filter by role"
          >
            <option value="All">All Roles</option>
            <option value="Student">Student</option>
            <option value="Teacher">Teacher</option>
            <option value="Tutor">Tutor</option>
            <option value="Administrator">Administrator</option>
            <option value="ICT">ICT</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by account status"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        {/* TABLE */}

        <div className="ict-account-table-wrapper">
          <table className="ict-account-table">
            <thead>
              <tr>
                <th>USER</th>
                <th>EMAIL ADDRESS</th>
                <th>ROLE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredAccounts.map((account) => (
                <tr key={account.id}>
                  <td>
                    <div className="ict-account-user">
                      <div className="ict-account-avatar">
                        {account.name.charAt(0).toUpperCase()}
                      </div>
                      <strong>{account.name}</strong>
                    </div>
                  </td>

                  <td>{account.email}</td>

                  <td>
                    <span className="ict-account-role">
                      {account.role}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`ict-account-status ${
                        account.status === "Active"
                          ? "active"
                          : "suspended"
                      }`}
                    >
                      {account.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className={`ict-account-action ${
                        account.status === "Active"
                          ? "suspend"
                          : "reactivate"
                      }`}
                      type="button"
                      onClick={() => toggleAccountStatus(account.id)}
                    >
                      <MoreHorizontal size={15} />
                      {account.status === "Active"
                        ? "Suspend"
                        : "Reactivate"}
                    </button>
                  </td>
                </tr>
              ))}

              {filteredAccounts.length === 0 && (
                <tr>
                  <td colSpan={5} className="ict-account-empty">
                    No accounts match your search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="ict-account-table-footer">
          Showing {filteredAccounts.length} of {accounts.length} accounts
          <span>Demonstration data</span>
        </div>
      </div>

      {/* CREATE ACCOUNT FORM */}

      {showForm && (
        <div className="ict-account-modal-overlay">
          <div
            className="ict-account-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ict-add-account-title"
          >
            <div className="ict-account-modal-heading">
              <div>
                <span>IDENTITY MANAGEMENT</span>
                <h2 id="ict-add-account-title">Create Account</h2>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleCreateAccount}>
              <label>
                Full Name
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Enter full name"
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  placeholder="Enter email address"
                />
              </label>

              <label>
                Account Role
                <select
                  value={form.role}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      role: event.target.value as AccountRole,
                    })
                  }
                >
                  <option value="Student">Student</option>
                  <option value="Teacher">Teacher</option>
                  <option value="Tutor">Tutor</option>
                  <option value="Administrator">Administrator</option>
                  <option value="ICT">ICT</option>
                </select>
              </label>

              <div className="ict-account-form-note">
                <ShieldCheck size={17} />
                <span>
                  This demonstration creates an active account record only.
                  Authentication and password setup will be handled by the
                  backend.
                </span>
              </div>

              <div className="ict-account-modal-actions">
                <button
                  type="button"
                  className="ict-account-cancel"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="ict-account-submit">
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
