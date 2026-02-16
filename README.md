# CRUD React App (schema-driven)

This project is a simple React CRUD app that uses a schema-driven form to make adding new fields easy.

## Setup

Install dependencies:

```bash
npm install
```

Run the mock API (json-server):

```bash
npm run mock:api
```

Start the dev server:

```bash
npm start
```

The app expects the mock API at `http://localhost:4000`. To change this, set `VITE_API_BASE` in your environment.

## How to add new fields

All form fields are driven by the schema at `src/schema/userSchema.js`.

- Add a new object to the exported array with properties: `name`, `label`, `type`, and optional `required`, `pattern`, `placeholder`.
- The UI and validation will automatically include the new field; backend must accept the new property as well.

Example:

```js
{ name: 'dob', label: 'Date of Birth', type: 'date', required: false }
```

## Notes / Assumptions

- Uses `json-server` for local API testing. Replace with a real API by setting `VITE_API_BASE`.
- Minimal styling uses Bootstrap.
- The schema-driven approach keeps UI changes limited to the schema file.

## Deployment

Build for production with:

```bash
npm run build
```

Then deploy the `dist` folder to Netlify, Vercel, or GitHub Pages.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

