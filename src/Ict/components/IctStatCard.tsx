
import type { ReactNode } from "react";

interface IctStatCardProps {
  label: string;
  value: string | number;
  description: string;
  icon: ReactNode;
  tone?: "green" | "orange" | "red" | "blue";
}

export default function IctStatCard({
  label,
  value,
  description,
  icon,
  tone = "green",
}: IctStatCardProps) {
  return (
    <article className={`ict-stat-card ict-stat-${tone}`}>
      <div className="ict-stat-top">
        <span className="ict-stat-label">{label}</span>

        <div className="ict-stat-icon">
          {icon}
        </div>
      </div>

      <strong className="ict-stat-value">
        {value}
      </strong>

      <p className="ict-stat-description">
        {description}
      </p>
    </article>
  );
}