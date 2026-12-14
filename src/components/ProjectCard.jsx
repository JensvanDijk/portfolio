export default function ProjectCard({ project }) {
    return (
        <article className="project-card">
            <div className="project-info">
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                {project.projectUrl && (
                    <a href={project.projectUrl} className="project-link" target="_blank" rel="noreferrer">
                        Bekijk op GitHub <span aria-hidden="true">→</span>
                    </a>
                )}
            </div>
            <div className="project-tech">
                <h3>Technologieën</h3>
                <div className="tech-badges">
                    {(project.tech ?? []).map((t) => (
                        <span key={t} className="tech-badge">{t}</span>
                    ))}
                </div>
            </div>
            <div className="project-image">
                {project.image ? (
                    <img src={project.image} alt={project.title} />
                ) : (
                    <div className="no-image">Geen afbeelding</div>
                )}
            </div>
        </article>
    );
}