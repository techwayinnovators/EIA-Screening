# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Environmental Parameters module

- Open **New EIA Project → Environmental Parameters** to access the 13 environmental sections.
- The Meteorological Environment section includes baseline guidance, seven downloadable Excel templates, Excel upload controls, monitoring remarks, and KML/KMZ attachment.
- Uploaded Excel/KML filenames and remarks are kept in browser local storage. The actual uploaded file bytes are held in the current browser session only; persistent multi-user file storage requires a backend upload endpoint and storage service.
- “Download Updated Excel” currently downloads the selected uploaded workbook with an `-updated` filename; no spreadsheet cell transformations are applied yet.

Run locally with `npm install` and `npm run dev`.

## Economic Parameters module

The New EIA Project sidebar now opens a dedicated Economic Parameters workspace. It includes the 11 economic assessment sections from the supplied `Economical Parameters.docx`, all 68 source tables (743 question rows), collapsible note panels, structured question controls based on the expected answer type, and the seven supplied Excel templates for download/upload.

Economic form answers and uploaded workbook filenames are stored in browser local storage. Uploaded workbook contents are held in browser memory for the current session; after a page refresh, select the workbook again before using the download-uploaded-workbook action. This frontend-only project does not send files or form data to a server.

Run locally with `npm install` followed by `npm run dev`.
