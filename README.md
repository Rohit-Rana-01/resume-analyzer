resume-analyzer/
│
├── backend/
│   │
│   ├── src/
│   │   │
│   │   ├── config/
│   │   │
│   │   ├── controllers/
│   │   │   └── resumeController.js
│   │   │
│   │   ├── routes/
│   │   │   └── resumeRoutes.js
│   │   │
│   │   ├── services/
│   │   │   ├── pdfExtractor.js
│   │   │   ├── textCleaner.js
│   │   │   ├── skillExtractor.js
│   │   │   ├── skillComparator.js
│   │   │   └── scoreCalculator.js
│   │   │
│   │   ├── data/
│   │   │   └── roleProfiles.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── uploadMiddleware.js
│   │   │   └── errorHandler.js
│   │   │
│   │   └── app.js
│   │
│   ├── uploads/
│   │
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── sample/
│   └── RohitRana_InternshalaResume (1).pdf
│
├── src/                         # React frontend
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Description.jsx
│   │   ├── AnalyzerCard.jsx
│   │   ├── ResumeUpload.jsx
│   │   ├── JobSelector.jsx
│   │   └── Result.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── public/
│
├── index.html
├── package.json                 # Frontend dependencies
├── vite.config.js
└── .gitignore