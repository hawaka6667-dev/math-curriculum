# Interactive Artifacts

Create each demo as a self-contained subdirectory:

```text
artifacts/
└── demo-name/
    ├── README.md
    ├── index.html
    ├── styles.css
    └── app.js
```

Use the simplest tool that serves the mathematical idea. No framework is required by default. Add a dedicated dependency manifest only when a demo actually needs one.

## Versioning Policy

Every artifact uses **Semantic Versioning (`vMAJOR.MINOR.PATCH`)**:

- Display the current version badge visibly in the artifact header (`index.html`).
- Maintain a matching `## Version` section and concise changelog in the artifact's `README.md`.
- Bump `MAJOR` for breaking schema/layout redesigns, `MINOR` for new features or controls, and `PATCH` for bug fixes or styling tweaks.
