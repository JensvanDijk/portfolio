import "../css/home.css";
import { Link } from "react-router-dom";
import projects from "../data/projects.json";
import "../css/projects.css";


const featured = projects.find((p) => p.id === "leanbatch");

const infoCards = [
    {
        title: "Vaardigheden",
        text: "Ik bouw webapplicaties met Laravel, PHP en JavaScript. Daarnaast heb ik ervaring met MySQL, REST API's, Git en Java.",
    },
    {
        title: "Ervaring",
        text: "Praktijkervaring opgedaan tijdens stages bij Innovend Vending Solutions, 3BM IT-Solutions en DataByte. In het teamproject LeanBatch werkte ik onder meer aan receptbeheer en een Random Forest-model.",
    },
    {
        title: "Opleiding",
        text: "Associate degree Informatica aan Avans Hogeschool in Roosendaal. Daarvoor rondde ik bij Curio de opleiding Software Developer (niveau 4) af.",
    },
];

export default function Home() {
    return (
        <>
            <section className="hero">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1>
                            Hallo, mijn naam is <span className="highlight">Jens van Dijk</span>.
                            <br />
                            Welkom op mijn portfolio!
                        </h1>
                        <p className="hero-intro">
                            Ik studeer Associate degree Informatica aan Avans en bouw
                            webapplicaties met Laravel, PHP en JavaScript. Tijdens mijn stage wil
                            ik meedraaien in een professioneel team en mijn kennis van backend en
                            frontend verder ontwikkelen.
                        </p>
                        <a href="#contact" className="btn-primary">Neem contact op</a>
                    </div>
                    <img className="hero-image" src="/img/Jens.png" alt="Profielfoto Jens van Dijk" />
                </div>
            </section>

            <section className="featured">
                <span className="featured-label">Uitgelicht project</span>

                <div className="featured-grid">
                    <article className="project-card">
                        <div className="project-info">
                            <h2>{featured.title}</h2>
                            <p>{featured.description}</p>
                            <div className="tech-badges">
                                {featured.tech.map((t) => (
                                    <span key={t} className="tech-badge">{t}</span>
                                ))}
                            </div>
                            <Link to="/projects" className="featured-link">
                                Bekijk alle projecten <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                        <div className="project-image">
                            <img src={featured.image} alt={`Logo van ${featured.title}`} />
                        </div>
                    </article>
                </div>
            </section>

            <section className="info-cards">
                {infoCards.map((card) => (
                    <div className="info-card" key={card.title}>
                        <h3>{card.title}</h3>
                        <p>{card.text}</p>
                    </div>
                ))}
            </section>
        </>
    );
}