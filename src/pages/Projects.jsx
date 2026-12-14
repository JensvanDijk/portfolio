import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects.json";
import "../css/projects.css";

export default function Projects() {
    return (
        <div className="portfolio-page">
            <h1>Projecten</h1>
            <div className="projects">
                {projects.map((p) => (
                    <ProjectCard key={p.id} project={p} />
                ))}
            </div>
        </div>
    );
}