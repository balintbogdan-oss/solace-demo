# solace-demo

A minimal [Vite](https://vite.dev) + React + TypeScript app.

## Requirements

- Node.js 20.19+ (developed against Node 22)

## Getting started

```bash
npm install
npm run dev
```

The dev server listens on http://localhost:5173. It binds to all interfaces, so it is
also reachable on the machine's network address.

## Scripts

| Script              | Description                                       |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Start the dev server with hot module replacement. |
| `npm run typecheck` | Type-check the project without emitting output.   |
| `npm run build`     | Type-check, then build to `dist/`.                |
| `npm run preview`   | Serve the built output from `dist/` locally.       |
