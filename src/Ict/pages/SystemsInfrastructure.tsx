
import { useState } from "react";
import {
  Activity,
  Globe,
  GraduationCap,
  Video,
  Database,
  Server,
  RefreshCw,
  CalendarDays,
  CheckCircle2,
  AlertTriangle,
  Wrench,
} from "lucide-react";

import IctPageHeader from "../components/IctPageHeader";
import "../styles/IctSystems.scss";

type ServiceStatus =
  | "Operational"
  | "Maintenance"
  | "Attention Required"
  | "Offline";

type Service = {
  id: number;
  name: string;
  category: string;
  purpose: string;
  environment: string;
  status: ServiceStatus;
  icon: React.ReactNode;
};

const initialServices: Service[] = [
  {
    id: 1,
    name: "Public Website",
    category: "Web Platform",
    purpose: "Public information and institutional communication.",
    environment: "Production",
    status: "Operational",
    icon: <Globe />,
  },
  {
    id: 2,
    name: "Student Portal",
    category: "User Platform",
    purpose: "Student access to academic information and services.",
    environment: "Production",
    status: "Operational",
    icon: <GraduationCap />,
  },
  {
    id: 3,
    name: "Staff Portal",
    category: "User Platform",
    purpose: "Staff access to institutional management workspaces.",
    environment: "Production",
    status: "Operational",
    icon: <Activity />,
  },
  {
    id: 4,
    name: "Moodle LMS",
    category: "Learning Management",
    purpose: "Online learning materials, activities and assessments.",
    environment: "External Integration",
    status: "Operational",
    icon: <GraduationCap />,
  },
  {
    id: 5,
    name: "BigBlueButton",
    category: "Live Learning",
    purpose: "Live online classes and virtual learning sessions.",
    environment: "External Integration",
    status: "Operational",
    icon: <Video />,
  },
  {
    id: 6,
    name: "Database & API",
    category: "Backend Services",
    purpose: "Application data storage and communication services.",
    environment: "Development",
    status: "Attention Required",
    icon: <Database />,
  },
  {
    id: 7,
    name: "Hosting Infrastructure",
    category: "Infrastructure",
    purpose: "Application hosting and deployment environment.",
    environment: "To Be Configured",
    status: "Maintenance",
    icon: <Server />,
  },
];

const maintenanceItems = [
  {
    id: 1,
    title: "Database configuration review",
    date: "To be scheduled",
    description: "Review database configuration and backup procedures.",
    status: "Pending",
  },
  {
    id: 2,
    title: "Website security review",
    date: "To be scheduled",
    description: "Review application security and deployment settings.",
    status: "Pending",
  },
];

export default function SystemsInfrastructure() {
  const [services, setServices] = useState(initialServices);
  const [filter, setFilter] = useState("All");

  const filteredServices =
    filter === "All"
      ? services
      : services.filter((service) => service.status === filter);

  const updateStatus = (id: number, status: ServiceStatus) => {
    setServices((current) =>
      current.map((service) =>
        service.id === id ? { ...service, status } : service
      )
    );
  };

  const operationalCount = services.filter(
    (service) => service.status === "Operational"
  ).length;

  const attentionCount = services.filter(
    (service) => service.status === "Attention Required"
  ).length;

  const maintenanceCount = services.filter(
    (service) => service.status === "Maintenance"
  ).length;

  return (
    <div className="ict-systems">
      <IctPageHeader
        eyebrow="TECHNOLOGY OPERATIONS"
        title="Systems & Infrastructure"
        description="Oversee the technology services, platforms and infrastructure supporting Gracia Education Hub."
      />

      <div className="ict-systems-notice">
        <AlertTriangle size={19} />
        <div>
          <strong>Demonstration environment</strong>
          <p>
            Service information and status changes are sample data.
            Live monitoring and infrastructure controls will require backend
            integrations.
          </p>
        </div>
      </div>

      <section className="ict-systems-stats">
        <div className="ict-system-stat">
          <span className="ict-system-stat-icon green">
            <CheckCircle2 size={20} />
          </span>
          <div>
            <span>Operational</span>
            <strong>{operationalCount}</strong>
          </div>
        </div>

        <div className="ict-system-stat">
          <span className="ict-system-stat-icon orange">
            <Wrench size={20} />
          </span>
          <div>
            <span>Under Maintenance</span>
            <strong>{maintenanceCount}</strong>
          </div>
        </div>

        <div className="ict-system-stat">
          <span className="ict-system-stat-icon red">
            <AlertTriangle size={20} />
          </span>
          <div>
            <span>Needs Attention</span>
            <strong>{attentionCount}</strong>
          </div>
        </div>
      </section>

      <section className="ict-systems-section">
        <div className="ict-systems-section-heading">
          <div>
            <span className="ict-systems-eyebrow">SERVICE REGISTER</span>
            <h2>Institutional Technology Services</h2>
            <p>Review the services and platforms used across the institution.</p>
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            aria-label="Filter services by status"
          >
            <option value="All">All services</option>
            <option value="Operational">Operational</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Attention Required">Attention Required</option>
            <option value="Offline">Offline</option>
          </select>
        </div>

        <div className="ict-service-list">
          {filteredServices.map((service) => (
            <article className="ict-service-row" key={service.id}>
              <div className="ict-service-icon">{service.icon}</div>

              <div className="ict-service-info">
                <h3>{service.name}</h3>
                <p>{service.purpose}</p>
                <div className="ict-service-meta">
                  <span>{service.category}</span>
                  <span>{service.environment}</span>
                </div>
              </div>

              <div className="ict-service-controls">
                <span
                  className={`ict-service-status ${service.status
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {service.status}
                </span>

                <select
                  value={service.status}
                  onChange={(event) =>
                    updateStatus(
                      service.id,
                      event.target.value as ServiceStatus
                    )
                  }
                  aria-label={`Update ${service.name} demonstration status`}
                >
                  <option value="Operational">Operational</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Attention Required">Attention Required</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>
            </article>
          ))}

          {filteredServices.length === 0 && (
            <div className="ict-systems-empty">
              No services match this status.
            </div>
          )}
        </div>
      </section>

      <section className="ict-systems-section ict-maintenance-section">
        <div className="ict-systems-section-heading">
          <div>
            <span className="ict-systems-eyebrow">MAINTENANCE PLANNING</span>
            <h2>Maintenance Register</h2>
            <p>Keep track of planned infrastructure reviews and maintenance work.</p>
          </div>
          <CalendarDays size={22} />
        </div>

        <div className="ict-maintenance-list">
          {maintenanceItems.map((item) => (
            <article className="ict-maintenance-row" key={item.id}>
              <div className="ict-maintenance-icon">
                <RefreshCw size={19} />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span>{item.date}</span>
              </div>
              <strong>{item.status}</strong>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
