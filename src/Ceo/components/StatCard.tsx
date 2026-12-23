import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  accent?: string;
}

export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  accent = "green",
}: StatCardProps) {
  return (
    <article className={`ceo-stat-card ${accent}`}>
      <div className="ceo-stat-top">
        <span>{title}</span>
        <div className="ceo-stat-icon">
          <Icon size={20} />
        </div>
      </div>

      <strong className="ceo-stat-value">{value}</strong>
      <p>{description}</p>
    </article>
  );
}