import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  active?: boolean;
  link?: string;
}

export default function ProjectCard({
  number,
  title,
  description,
  icon,
  active = false,
  link = "#",
}: ProjectCardProps) {

  const cardContent = (
    <>
      <div className="card-top">
        <span className="card-number">{number}</span>

        <div className="card-icon">
          {icon}
        </div>
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="card-footer">
        <span>{active ? "Get Started" : "Coming Soon"}</span>

        <ArrowRight size={19} />
      </div>
    </>
  );

  if (active) {
    return (
      <Link to={link} className="project-card active-card">
        {cardContent}
      </Link>
    );
  }

  return (
    <div className="project-card disabled-card">
      {cardContent}
    </div>
  );
}