# Firebase hosting

This project is configured for Firebase Hosting static deployment.

## Deploy

1. Install the Firebase CLI if you haven't already:
   ```bash
   npm install -g firebase-tools
   ```

2. Log in to Firebase:
   ```bash
   firebase login
   ```

3. Set your project ID in `.firebaserc` (replace `YOUR_FIREBASE_PROJECT_ID`).

4. Build and deploy:
   ```bash
   bun run build
   firebase deploy
   ```

Or use the convenience script:
```bash
bun run firebase:deploy
```

## What was added

- `firebase.json` — Firebase Hosting configuration with SPA rewrite rules so TanStack Start client-side routing works.
- `.firebaserc` — Default Firebase project placeholder.
- `scripts/postbuild.mjs` — Generates a working `dist/client/index.html` after each build, referencing the current hashed asset filenames.
- `package.json` — New `postbuild` and `firebase:deploy` scripts.

## Notes

- The deployed version is a static SPA. Server functions and SSR will not run on Firebase Hosting alone; for those you need Firebase Cloud Functions or keep using Lovable's built-in deployment.
- The generated `index.html` is created automatically after `vite build`. Do not commit `dist/` to git.
