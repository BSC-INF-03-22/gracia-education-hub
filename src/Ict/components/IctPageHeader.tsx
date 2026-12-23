
import type { ReactNode } from "react";

interface IctPageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
}

export default function IctPageHeader({
  eyebrow = "ICT ADMINISTRATION",
  title,
  description,
  action,
}: IctPageHeaderProps) {
  return (
    <div className="ict-page-header">
      <div>
        <span className="ict-page-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      {action && (
        <div className="ict-page-header-action">
          {action}
        </div>
      )}
    </div>
  );
}
