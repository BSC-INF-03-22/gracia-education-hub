
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Smartphone,
  Landmark,
  ArrowUpRight,
  ArrowDownRight,
  CalendarDays,
  ChartNoAxesCombined,
  Target,
  CircleDollarSign,
} from "lucide-react";

import "../styles/Finance.scss";

const financialAreas = [
  {
    name: "Student subscriptions",
    description: "Revenue generated through learning subscription plans.",
    icon: CreditCard,
  },
  {
    name: "Mobile money payments",
    description: "Payments received through Airtel Money and TNM Mpamba.",
    icon: Smartphone,
  },
  {
    name: "Bank payments",
    description: "Institutional payments received through supported banks.",
    icon: Landmark,
  },
];

const financialPriorities = [
  "Revenue growth and sustainability",
  "Expenditure oversight",
  "Financial accountability",
  "Investment opportunities",
  "Resource allocation",
];

export default function Finance() {
  return (
    <div className="ceo-finance-page">
      <header className="finance-heading">
        <div>
          <span className="finance-eyebrow">EXECUTIVE FINANCIAL OVERSIGHT</span>
          <h1>Finance & Investments</h1>
          <p>
            Monitor institutional financial performance, revenue streams,
            expenditure and long-term financial sustainability.
          </p>
        </div>

        <button className="finance-period-button">
          <CalendarDays size={17} />
          Reporting period
        </button>
      </header>

      <section className="finance-banner">
        <div>
          <span>FINANCIAL SUSTAINABILITY</span>
          <h2>Responsible financial management for lasting impact.</h2>
          <p>
            Review financial performance and investment priorities
            supporting Gracia Education Hub's institutional growth.
          </p>
        </div>

        <div className="finance-banner-icon">
          <CircleDollarSign size={69} strokeWidth={1.2} />
        </div>
      </section>

      <section className="finance-stat-grid">
        <article className="finance-stat-card">
          <div className="finance-stat-top">
            <div className="finance-stat-icon green">
              <TrendingUp size={21} />
            </div>
            <span>Revenue</span>
          </div>
          <h3>—</h3>
          <small>Awaiting financial records</small>
        </article>

        <article className="finance-stat-card">
          <div className="finance-stat-top">
            <div className="finance-stat-icon orange">
              <TrendingDown size={21} />
            </div>
            <span>Expenditure</span>
          </div>
          <h3>—</h3>
          <small>Awaiting expenditure records</small>
        </article>

        <article className="finance-stat-card">
          <div className="finance-stat-top">
            <div className="finance-stat-icon blue">
              <Wallet size={21} />
            </div>
            <span>Net Position</span>
          </div>
          <h3>—</h3>
          <small>Awaiting reconciled accounts</small>
        </article>

        <article className="finance-stat-card">
          <div className="finance-stat-top">
            <div className="finance-stat-icon purple">
              <ChartNoAxesCombined size={21} />
            </div>
            <span>Investment Performance</span>
          </div>
          <h3>—</h3>
          <small>Awaiting investment reports</small>
        </article>
      </section>

      <section className="finance-content-section">
        <div className="finance-section-heading">
          <div>
            <h2>Financial performance</h2>
            <p>
              Institutional revenue and expenditure reporting.
            </p>
          </div>
          <span className="finance-pending-label">DATA PENDING</span>
        </div>

        <div className="finance-chart-placeholder">
          <div className="finance-chart-icon">
            <ChartNoAxesCombined size={28} />
          </div>
          <h3>Financial performance chart</h3>
          <p>
            Revenue, expenditure and financial trends will be displayed
            here when verified financial data becomes available.
          </p>
          <div className="finance-chart-legend">
            <span><i className="revenue-dot" /> Revenue</span>
            <span><i className="expense-dot" /> Expenditure</span>
          </div>
        </div>
      </section>

      <section className="finance-content-section">
        <div className="finance-section-heading">
          <div>
            <h2>Institutional revenue streams</h2>
            <p>
              Key channels through which the institution may receive payments.
            </p>
          </div>
        </div>

        <div className="finance-stream-grid">
          {financialAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article className="finance-stream-card" key={area.name}>
                <div className="finance-stream-icon">
                  <Icon size={23} />
                </div>
                <h3>{area.name}</h3>
                <p>{area.description}</p>
                <div className="finance-stream-footer">
                  <span>Reported income</span>
                  <strong>—</strong>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="finance-lower-grid">
        <section className="finance-panel">
          <div className="finance-section-heading">
            <div>
              <h2>Financial priorities</h2>
              <p>Areas for executive financial review.</p>
            </div>
            <Target size={21} />
          </div>

          <div className="finance-priority-list">
            {financialPriorities.map((priority, index) => (
              <div className="finance-priority-item" key={priority}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{priority}</p>
                <ArrowUpRight size={16} />
              </div>
            ))}
          </div>
        </section>

        <section className="finance-panel">
          <div className="finance-section-heading">
            <div>
              <h2>Financial reporting</h2>
              <p>Executive financial reports and reviews.</p>
            </div>
            <Wallet size={21} />
          </div>

          <div className="finance-report-empty">
            <div>
              <ArrowDownRight size={25} />
            </div>
            <h3>No financial reports available</h3>
            <p>
              Verified financial statements, budget summaries and investment
              reports will appear here when connected.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
