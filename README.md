# Proof Slice Inspector

Educational React app for exploring production-hardening controls, runnable evidence, and reviewer-focused observability signals.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy on Vercel

1. Push this project to a Git repository (GitHub, GitLab, or Bitbucket).
2. In [Vercel](https://vercel.com), click **Add New Project** and import the repository.
3. Keep the defaults: Framework Preset **Vite**, Build Command `npm run build`, Output Directory `dist`.
4. Click **Deploy**.

Or from the CLI:

```bash
npm i -g vercel
vercel
```

This app is a static Vite build with no server headers that block iframe embedding, so it can be embedded in a learning platform via an iframe.
