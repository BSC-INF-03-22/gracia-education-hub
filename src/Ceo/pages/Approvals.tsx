
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  FileCheck2,
  FileText,
  Handshake,
  Landmark,
  Lightbulb,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import "../styles/Approvals.scss";

const approvalAreas = [
  {
    title: "Budget & Financial Requests",
    description:
      "Review major institutional budgets, expenditure proposals and strategic financial commitments.",
    icon: Wallet,
  },
  {
    title: "Strategic Initiatives",
    description:
      "Consider institutional development projects, expansion plans and major strategic proposals.",
    icon: Lightbulb,
  },
  {
    title: "Policies & Governance",
    description:
      "Review proposed institutional policies, governance frameworks and significant policy changes.",
    icon: ShieldCheck,
  },
  {
    title: "Institutional Partnerships",
    description:
      "Evaluate proposed partnerships, collaborations and external institutional agreements.",
    icon: Handshake,
  },
  {
    title: "Programme Proposals",
    description:
      "Review proposals for new academic programmes, training initiatives and major programme changes.",
    icon: FileText,
  },
  {
    title: "Leadership Appointments",
    description:
      "Consider senior leadership and strategic workforce appointment recommendations where authorized.",
    icon: Users,
  },
];

export default function Approvals() {
  return (
    <div className="ceo-approvals-page">
      <PageHeader
        eyebrow="EXECUTIVE GOVERNANCE"
        title="Approvals & Decisions"
        description="Review significant institutional proposals, evaluate strategic requests and oversee executive-level decisions."
      />

      <section className="approvals-stats">
        <StatCard
          title="Pending Decisions"
          value="—"
          icon={Clock3}
          description="Awaiting executive review"
        />

        <StatCard
          title="Approved Requests"
          value="—"
          icon={CheckCircle2}
          description="Approved institutional proposals"
        />

        <StatCard
          title="Under Review"
          value="—"
          icon={FileCheck2}
          description="Currently being evaluated"
        />

        <StatCard
          title="Total Submissions"
          value="—"
          icon={Landmark}
          description="Recorded executive submissions"
        />
      </section>

      <section className="approval-workspace">
        <div className="approval-section-heading">
          <div>
            <span className="section-eyebrow">DECISION FRAMEWORK</span>
            <h2>Executive Review Areas</h2>
            <p>
              Institutional matters that may require review or approval at
              executive level.
            </p>
          </div>
        </div>

        <div className="approval-area-grid">
          {approvalAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article className="approval-area-card" key={area.title}>
                <div className="approval-area-icon">
                  <Icon size={21} />
                </div>

                <div className="approval-area-content">
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>

                <ArrowUpRight
                  className="approval-area-arrow"
                  size={19}
                />
              </article>
            );
          })}
        </div>
      </section>

      <section className="approval-queue">
        <div className="approval-section-heading">
          <div>
            <span className="section-eyebrow">EXECUTIVE WORKFLOW</span>
            <h2>Decision Queue</h2>
            <p>
              A central view of submissions requiring executive attention.
            </p>
          </div>
        </div>

        <div className="approval-empty-state">
          <div className="approval-empty-icon">
            <FileCheck2 size={30} />
          </div>

          <h3>No approval requests available</h3>

          <p>
            Executive submissions will appear here when they are received
            through the institutional approval workflow.
          </p>

          <span className="approval-pending-label">
            <Clock3 size={14} />
            Awaiting backend integration
          </span>
        </div>
      </section>

      <section className="approval-guidance">
        <div className="guidance-icon">
          <ShieldCheck size={23} />
        </div>

        <div>
          <h3>Executive decision-making</h3>
          <p>
            Decisions should follow established institutional policies,
            delegated authority, supporting documentation and appropriate
            departmental recommendations. Approval actions will be enabled
            when the authorized workflow and backend are implemented.
          </p>
        </div>
      </section>
    </div>
  );
}
