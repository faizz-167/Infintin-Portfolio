# Infintin

Website for Infintin Mobility Solutions. What it does and why: [projectBuild.md](projectBuild.md).

```bash
npm install
cp .env.example .env.local   # add the contact form key
npm run dev                  # http://localhost:3000
```

Before any merge: `npm run build`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run claims:check` (needs the build).

Work happens on `dev`; Vercel deploys `main` only.
