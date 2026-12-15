# Portfolio Jens van Dijk

Mijn persoonlijke portfolio, gebouwd met React en Vite. Hier vind je een overzicht van mijn projecten, vaardigheden, ervaring en opleiding.

**Live:** [www.dijkvanjens.nl](https://www.dijkvanjens.nl)

## Over de site

- **Home:** korte introductie, uitgelicht project en een overzicht van vaardigheden, ervaring en opleiding.
- **Projecten:** alle projecten met beschrijving, gebruikte technologieën, afbeelding en een link naar GitHub.
- **Contact:** e-mail, GitHub en LinkedIn in de footer.
- Responsive ontwerp, werkt op mobiel, tablet en desktop.

## Technologieën

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- CSS (zonder framework)

## Starten

```
npm install
npm run dev
```

De site draait dan op `http://localhost:5173`.

## Bouwen

```
npm run build
npm run preview
```

## Projectstructuur

```
public/           Statische bestanden (logo, afbeeldingen)
src/
├── components/   Herbruikbare componenten (Navbar, Footer, ProjectCard, ScrollToTop)
├── pages/        Pagina's (Home, Projects)
├── css/          Stylesheets per onderdeel
├── data/         projects.json met de projectgegevens
├── App.jsx       Routes en layout
└── main.jsx      Entry point
```