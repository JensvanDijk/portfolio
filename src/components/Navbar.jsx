import { NavLink, Link } from "react-router-dom";
import "../css/nav.css";

export default function Navbar() {
    return (
        <nav className="site-nav">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <img src="/logo.svg" alt="Jens van Dijk" width="40" height="40" />
                </Link>
                <ul className="nav-links">
                    <li><NavLink to="/" end>Home</NavLink></li>
                    <li><NavLink to="/projects">Projecten</NavLink></li>
                </ul>
            </div>
        </nav>
    );
}