# ReelEscape

> A cinematic movie and series discovery interface built with React.

## Overview

ReelEscape is a React application in the style of modern streaming platforms. Visitors explore films and series, search the catalogue, open detailed pages and build a personal list.

The catalogue is stored in the project. ReelEscape is an interface demonstration and does not stream complete films.

## Project Objectives

- Create an immersive way to discover films and series.
- Make search and navigation quick.
- Help visitors save titles of interest.
- Demonstrate a rich, responsive React interface.

## Features

### Discovery

- Animated hero carousel
- Home, films, series, and new and popular pages
- Catalogue search and categories
- Movie details with YouTube trailer identifiers

### Personalisation

- My List saved between visits
- Notification page
- Gift page

### Interface

- Reusable movie cards and grids
- Feature dialogs
- Responsive navigation

## Technologies Used

| Technology | Usage |
|---|---|
| React 19 | User interface |
| React Router 6 | Client-side navigation |
| Bootstrap 5 and Bootstrap Icons | Layout and icons |
| Create React App 5 | Development, testing and build tooling |
| React Testing Library and Jest | Automated tests |
| SweetAlert2 (CDN) | Dialogs on the notification page |

## UI/UX Design

A near-black background `#0A0A0A` keeps attention on film artwork. Electric blue, turquoise and coral accents bring energy to the interface, while glow, carousel and card animations create a cinematic rhythm.

## Project Architecture

React Router maps each main experience to a page. `movies.js` supplies the catalogue and search functions, and `MyListContext` shares the personal list across the application. Cards, grids, dialogs and navigation are reusable components.

## Installation

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/dhiasaied/ReelEscape.git
cd ReelEscape
npm install
```

## Getting Started

```bash
npm start
```

Open `http://localhost:3000`. Other available commands are:

```bash
npm test
npm run build
```

## Project Structure

```text
ReelEscape/
├── public/                       # HTML template and application icons
├── src/components/               # Navigation, carousel, cards, grid and dialogs
├── src/context/MyListContext.js  # Saved personal list
├── src/data/movies.js            # Catalogue and search functions
├── src/pages/                    # Application pages
└── src/App.js                    # Routes and application shell
```

## Configuration

No API key or environment file is required. Titles and trailer identifiers are edited in `src/data/movies.js`. Trailers, remote artwork and notification dialogs require an internet connection.

## Screenshots & Preview

Screenshots have not been added to this repository yet. To preview the project, run it locally as described in [Getting Started](#getting-started).

## Video Presentation

No video presentation is currently available for this project.

## Performance & Optimization

- Supported images use native lazy loading.
- The catalogue is available locally without an API request.
- `npm run build` creates an optimised production version.

## Responsive Design

Media queries at 480, 576, 768, 992 and 1200 pixels adapt navigation, carousels and grids to phones, tablets and desktops. Reduced motion is considered in selected animations.

## Security

The application has no authentication and collects no personal account information. Only saved title identifiers are stored in `localStorage`. External trailers and scripts are subject to the policies of their providers.

## Future Improvements

- Connect the catalogue to a film information API.
- Add secure user accounts.
- Synchronise the personal list between devices.
- Expand automated test coverage.

## Author

**Dhia Eddine Saied** - Full Stack Developer and UI/UX Designer

- GitHub: [@dhiasaied](https://github.com/dhiasaied)
- LinkedIn: [saied-dhia](https://www.linkedin.com/in/saied-dhia/)
- TikTok: [@devdhia](https://www.tiktok.com/@devdhia)

## License

© Dhia Eddine Saied — All Rights Reserved.
