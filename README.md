

resume-insights/
│
├── frontend/                  # React application
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ResumeUpload.jsx
│   │   │   ├── JobSelector.jsx
│   │   │   └── Result.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   └── About.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/                   # Flask application
│   │
│   ├── app.py                 # Main Flask application
│   ├── config.py              # Configuration
│   ├── requirements.txt       # Python dependencies
│   │
│   ├── routes/
│   │   └── resume_routes.py   # API endpoints
│   │
│   ├── services/
│   │   ├── pdf_extractor.py   # Extract PDF text
│   │   └── analyzer.py        # Coordinate analysis
│   │
│   ├── ml/
│   │   ├── preprocessing.py   # Clean resume text
│   │   ├── skill_extractor.py # Extract skills
│   │   ├── matcher.py         # Match resume to role
│   │   └── classifier.py     # ML classification
│   │
│   ├── data/
│   │   └── job_profiles.json # Required skills by role
│   │
│   └── models/
│       └── role_classifier.pkl
│
└── README.md











# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
