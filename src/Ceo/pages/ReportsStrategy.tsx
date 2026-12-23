
import {
  ArrowUpRight,
  BarChart3,
  BookOpenCheck,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardList,
  FileBarChart,
  FileText,
  Goal,
  Lightbulb,
  Target,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import "../styles/ReportsStrategy.scss";

const strategicPillars = [
  {
    number: "01",
    title: "Academic Excellence",
    description:
      "Strengthen the quality of education, teaching standards, learning outcomes and academic performance.",
    icon: BookOpenCheck,
  },
  {
    number: "02",
    title: "Institutional Growth",
    description:
      "Support sustainable institutional development, programme expansion and wider educational opportunities.",
    icon: ChartNoAxesCombined,
  },
  {
    number: "03",
    title: "Financial Sustainability",
    description:
      "Promote responsible financial management, resource allocation and long-term institutional sustainability.",
    icon: BarChart3,
  },
  {
    number: "04",
    title: "People & Development",
    description:
      "Encourage workforce development, professional growth and effective institutional leadership.",
    icon: Lightbulb,
  },
];

const reportingAreas = [
  {
    title: "Academic Performance Reports",
    description:
      "Institutional academic indicators, programme performance and learning outcomes.",
    icon: BookOpenCheck,
  },
  {
    title: "Financial Performance Reports",
    description:
      "High-level financial summaries, revenue, expenditure and financial sustainability.",
    icon: BarChart3,
  },
  {
    title: "Departmental Performance Reports",
    description:
      "Consolidated departmental progress against institutional objectives.",
    icon: ClipboardList,
  },
  {
    title: "Institutional Development Reports",
    description:
      "Progress on strategic initiatives, institutional growth and development priorities.",
    icon: FileBarChart,
  },
];

export default function ReportsStrategy() {
  return (
    <div className="ceo-reports-page">
      <PageHeader
        eyebrow="INSTITUTIONAL INTELLIGENCE"
        title="Reports & Strategy"
        description="Monitor institutional progress, review executive reports and guide Gracia Education Hub's long-term strategic direction."
      />

      <section className="reports-stats">
        <StatCard
          title="Available Reports"
          value="—"
          icon={FileText}
          description="Verified institutional reports"
        />

        <StatCard
          title="Strategic Objectives"
          value="—"
          icon={Target}
          description="Approved institutional objectives"
        />

        <StatCard
          title="Review Meetings"
          value="—"
          icon={CalendarDays}
          description="Recorded executive reviews"
        />

        <StatCard
          title="Performance Reviews"
          value="—"
          icon={ChartNoAxesCombined}
          description="Completed institutional reviews"
        />
      </section>

      <section className="strategy-section">
        <div className="reports-section-heading">
          <div>
            <span className="reports-eyebrow">LONG-TERM DIRECTION</span>
            <h2>Strategic Development Pillars</h2>
            <p>
              Key areas that guide institutional planning and executive
              decision-making.
            </p>
          </div>
        </div>

        <div className="strategy-grid">
          {strategicPillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <article className="strategy-card" key={pillar.number}>
                <div className="strategy-card-top">
                  <span className="strategy-number">
                    {pillar.number}
                  </span>

                  <div className="strategy-icon">
                    <Icon size={22} />
                  </div>
                </div>

                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>

                <div className="strategy-card-footer">
                  <span>Strategic priority</span>
                  <ArrowUpRight size={17} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="reporting-section">
        <div className="reports-section-heading">
          <div>
            <span className="reports-eyebrow">EXECUTIVE REPORTING</span>
            <h2>Institutional Reporting Areas</h2>
            <p>
              Consolidated information supporting executive oversight and
              strategic decisions.
            </p>
          </div>
        </div>

        <div className="reporting-grid">
          {reportingAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article className="reporting-card" key={area.title}>
                <div className="reporting-icon">
                  <Icon size={21} />
                </div>

                <div className="reporting-content">
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>

                <ArrowUpRight
                  className="reporting-arrow"
                  size={18}
                />
              </article>
            );
          })}
        </div>
      </section>

      <section className="reports-library">
        <div className="reports-section-heading">
          <div>
            <span className="reports-eyebrow">INSTITUTIONAL RECORDS</span>
            <h2>Executive Reports Library</h2>
            <p>
              A central location for approved reports and institutional
              performance documents.
            </p>
          </div>
        </div>

        <div className="reports-empty-state">
          <div className="reports-empty-icon">
            <FileText size={30} />
          </div>

          <h3>No institutional reports available</h3>

          <p>
            Verified reports will appear here when the reporting system is
            connected and institutional documents become available.
          </p>

          <span className="reports-status">
            <CalendarDays size={14} />
            Awaiting reporting integration
          </span>
        </div>
      </section>

      <section className="strategy-guidance">
        <div className="strategy-guidance-icon">
          <Goal size={24} />
        </div>

        <div>
          <h3>Strategic leadership & institutional progress</h3>
          <p>
            Executive strategy should be guided by verified institutional
            information, measurable objectives, departmental recommendations
            and periodic performance reviews. Strategic targets and progress
            indicators will be populated from approved institutional plans.
          </p>
        </div>
      </section>
    </div>
  );
}
