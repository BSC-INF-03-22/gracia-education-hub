interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
}

export default function PageHeader({
  eyebrow = "EXECUTIVE OVERVIEW",
  title,
  description,
}: PageHeaderProps) {
  return (
    <div className="ceo-page-heading">
      <span className="ceo-eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}